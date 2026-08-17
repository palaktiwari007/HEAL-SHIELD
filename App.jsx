import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CheckIn from "./pages/CheckIn.jsx";
import Baseline from "./pages/Baseline.jsx";
import Emergency from "./pages/Emergency.jsx";
import Privacy from "./pages/Privacy.jsx";
import Profile from "./pages/Profile.jsx";
import { authApi } from "./services/api.js";

// Lightweight state-based router — no react-router dependency needed for
// this handful of screens. See README for how this maps to real routes
// if the project grows.

const PUBLIC_PAGES = { landing: Landing, login: Login, signup: Signup, "forgot-password": ForgotPassword };
const PROTECTED_PAGES = {
  dashboard: Dashboard,
  checkin: CheckIn,
  baseline: Baseline,
  emergency: Emergency,
  privacy: Privacy,
  profile: Profile,
};
const AUTH_ONLY_PAGES = new Set(["landing", "login", "signup", "forgot-password"]);

export default function App() {
  const [page, setPage] = useState("landing");
  const [session, setSession] = useState(null);

  useEffect(() => {
    const existing = authApi.getSession();
    if (existing) setSession(existing);
  }, []);

  function navigate(nextPage) {
    if (PROTECTED_PAGES[nextPage] && !session) {
      setPage("login");
      return;
    }
    setPage(nextPage);
  }

  function handleAuthSuccess(newSession) {
    setSession(newSession);
    setPage("dashboard");
  }

  function handleLogout() {
    authApi.logout();
    setSession(null);
    setPage("landing");
  }

  const ActivePage = PUBLIC_PAGES[page] || PROTECTED_PAGES[page] || Landing;
  const showNavbar = !AUTH_ONLY_PAGES.has(page);

  return (
    <>
      {showNavbar && <Navbar current={page} onNavigate={navigate} session={session} onLogout={handleLogout} />}
      <main>
        <ActivePage onNavigate={navigate} onAuthSuccess={handleAuthSuccess} session={session} />
      </main>
      <footer className="app-footer">
        <p>HEAL-SHIELD is a hackathon prototype. It does not provide medical diagnosis or emergency dispatch.</p>
      </footer>
    </>
  );
}
