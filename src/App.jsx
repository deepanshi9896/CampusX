import { lazy, Suspense, useEffect, useState } from "react";
import {
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AuthModal from "./components/AuthModal";
import { useAppContext } from "./context/AppContext";

const Events = lazy(() => import("./pages/Events"));
const CreateClub = lazy(() => import("./pages/CreateClub"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, login, logout: contextLogout } = useAppContext();

  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    if (location.state?.scrollTo) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.state]);

  function handleLogin(account) {
    login(account);
    setAuthOpen(false);

    navigate(account.role === "admin" ? "/admin" : "/");
  }

  function logout() {
    contextLogout();
    navigate("/");
  }

  return (
    <>
      <Navbar onLogin={() => setAuthOpen(true)} />

      <main style={{ flex: 1 }}>
        <Suspense fallback={<div className="container" style={{ padding: "48px 0" }}>Loading page…</div>}>
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  user={user}
                  onLogin={() => setAuthOpen(true)}
                />
              }
            />

            <Route path="/events" element={<Events />} />

            <Route
              path="/dashboard"
              element={
                user?.role === "user" ?
                  <StudentDashboard user={user} /> :
                  <Home user={user} onLogin={() => setAuthOpen(true)} />
              }
            />

            <Route
              path="/create-club"
              element={
                user?.role === "user" ? (
                  <CreateClub />
                ) : (
                  <Home user={user} onLogin={() => setAuthOpen(true)} />
                )
              }
            />

            <Route
              path="/admin"
              element={
                user?.role === "admin" ? (
                  <AdminDashboard />
                ) : (
                  <Home user={user} onLogin={() => setAuthOpen(true)} />
                )
              }
            />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onLogin={handleLogin}
      />
    </>
  );
}

export default App;