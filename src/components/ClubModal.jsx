import { useEffect, useState } from "react";
import { readList, writeList } from "../utils/storage";

// Popup modal shown on top of the current page when a club card is clicked.
// Closing it (X button, backdrop click, or Escape key) just clears the
// selected club - there is no route change involved.
function ClubModal({ club, user, onLogin, onClose }) {
  const [membershipState, setMembershipState] = useState("idle");
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    if (!club || !user?.username) { setMembershipState("idle"); return; }
    const existing = readList("campusxMembershipRequests").find((item) => item.clubId === club.id && item.username === user.username);
    setMembershipState(existing ? existing.status : "idle");
  }, [club, user]);

  function requestToJoin() {
    if (!user) { onLogin?.(); return; }
    if (user.role !== "user") return;
    const requests = readList("campusxMembershipRequests");
    const existing = requests.find((item) => item.clubId === club.id && item.username === user.username);
    if (existing) { setMembershipState(existing.status); return; }
    const request = { id: `MEM-${Date.now()}`, clubId: club.id, clubName: club.name, username: user.username, studentName: user.name, status: "Pending", submittedAt: new Date().toLocaleDateString() };
    writeList("campusxMembershipRequests", [...requests, request]);
    setMembershipState("Pending");
  }

  if (!club) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-media">
          <img src={club.image} alt={club.name} />
          <button className="modal-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-category">{club.category}</div>
          <h2 className="modal-title">{club.name}</h2>

          <p className="modal-desc-label">DESCRIPTION</p>
          <p className="modal-desc">{club.description}</p>

          <div className="modal-tags">
            {club.tags.map((tag) => (
              <span className="club-card-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="membership-action">
            <button className="primary-button" onClick={requestToJoin} disabled={membershipState !== "idle"}>
              {!user ? "Log in to request membership" : membershipState === "idle" ? "Request to join club" : membershipState === "Approved" ? "Membership approved" : membershipState === "Rejected" ? "Request declined" : "Request sent · Pending admin approval"}
            </button>
            <p className="field-note">Your request goes to the admin. You become a member only after approval.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClubModal;
