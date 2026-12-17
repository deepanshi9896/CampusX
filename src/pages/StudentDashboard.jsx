import { useMemo } from "react";
import { Link } from "react-router-dom";
import events from "../data/events";
import { readList } from "../utils/storage";
import { useAppContext } from "../context/AppContext";

const REGISTRATIONS_KEY = "campusxRegistrations";
const MEMBERSHIPS_KEY = "campusxMembershipRequests";

function StudentDashboard() {
  const { user } = useAppContext();

  const registrations = readList(REGISTRATIONS_KEY).filter(
    (item) => item.username === user?.username
  );

  const memberships = readList(MEMBERSHIPS_KEY).filter(
    (item) => item.username === user?.username
  );

  const joinedCount = memberships.filter(
    (item) => item.status === "Approved"
  ).length;

  const upcoming = useMemo(() => events.slice(0, 3), []);

  const announcements = [
    {
      title: "Club applications are open",
      detail:
        "Explore campus communities and send a membership request to your preferred club.",
      date: "Campus update",
    },
    {
      title: "Upcoming events announced",
      detail:
        "Check the events page for registrations, venues and ticket details.",
      date: "Events desk",
    },
    {
      title: "Track your membership request",
      detail:
        "Your request will appear here and in the admin panel until it is reviewed.",
      date: "Student affairs",
    },
  ];

  const ticketEvents = registrations
    .map((reg) => ({
      ...reg,
      event: events.find((e) => e.id === reg.eventId),
    }))
    .filter((x) => x.event);

  return (
    <div className="student-dashboard container">
      <div className="student-dashboard-head">
        <div>
          <p className="eyebrow">STUDENT SPACE</p>
          <h1>
            Hello, {user?.name?.split(" ")[0] || "Student"}
          </h1>
          <p>Your reminders, tickets and club updates in one place.</p>
        </div>

        <div className="student-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "S"}
        </div>
      </div>

      <section className="overview-grid" aria-label="Student overview">
        <article className="overview-card">
          <span>Clubs joined</span>
          <strong>{joinedCount}</strong>
          <small>Approved memberships</small>
        </article>

        <article className="overview-card">
          <span>Upcoming events</span>
          <strong>{ticketEvents.length}</strong>
          <small>
            {ticketEvents.length
              ? "You are registered"
              : "Discover campus events"}
          </small>
        </article>

        <article className="overview-card">
          <span>Events attended</span>
          <strong>0</strong>
          <small>Keep collecting memories</small>
        </article>
      </section>

      <section className="dashboard-panel">
        <div className="dashboard-section-title">
          <h2>🔔 Event reminders</h2>
          <Link to="/events">View all events →</Link>
        </div>

        {upcoming.length ? (
          upcoming.slice(0, 2).map((event) => (
            <div className="dashboard-row" key={event.id}>
              <div>
                <b>{event.title}</b>
                <p>
                  {event.day} {event.month} ·{" "}
                  {event.internal?.startTime || "Time to be announced"} ·{" "}
                  {event.location}
                </p>
              </div>

              <span className="dashboard-pill">Upcoming</span>
            </div>
          ))
        ) : (
          <p className="dashboard-muted">
            No upcoming events right now.
          </p>
        )}
      </section>

      <section className="dashboard-panel">
        <div className="dashboard-section-title">
          <h2>My upcoming tickets</h2>
          <Link to="/events">Browse events →</Link>
        </div>

        {ticketEvents.length ? (
          ticketEvents.map((item) => (
            <div className="dashboard-row" key={item.ticketId}>
              <div>
                <b>{item.event.title}</b>
                <p>Ticket {item.ticketId}</p>
              </div>

              <span>
                {item.event.day} {item.event.month}
              </span>
            </div>
          ))
        ) : (
          <p className="dashboard-muted">
            You have no event tickets yet. Register for an event to see it here.
          </p>
        )}
      </section>

      <section className="dashboard-panel">
        <div className="dashboard-section-title">
          <h2>Announcements from campus</h2>
          <span className="announcement-count">
            {announcements.length} updates
          </span>
        </div>

        {announcements.map((item) => (
          <article className="announcement-row" key={item.title}>
            <div className="announcement-dot">•</div>

            <div>
              <b>{item.title}</b>
              <p>{item.detail}</p>
              <small>{item.date}</small>
            </div>
          </article>
        ))}
      </section>

      <section className="dashboard-panel">
        <div className="dashboard-section-title">
          <h2>My club requests</h2>
          <Link to="/#explore-clubs">Explore clubs →</Link>
        </div>

        {memberships.length ? (
          memberships.map((item) => (
            <div className="dashboard-row" key={item.id}>
              <div>
                <b>{item.clubName}</b>
                <p>Requested {item.submittedAt}</p>
              </div>

              <span
                className={`status ${
                  item.status === "Approved"
                    ? "status-approved"
                    : item.status === "Rejected"
                    ? "status-rejected"
                    : "status-pending"
                }`}
              >
                {item.status}
              </span>
            </div>
          ))
        ) : (
          <p className="dashboard-muted">
            No membership requests yet. Open a club and choose Request to join.
          </p>
        )}
      </section>
    </div>
  );
}

export default StudentDashboard;