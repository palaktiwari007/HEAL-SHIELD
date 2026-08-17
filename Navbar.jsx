const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard" },
  { key: "checkin", label: "Check-in" },
  { key: "baseline", label: "Baseline" },
  { key: "emergency", label: "Emergency" },
  { key: "privacy", label: "Privacy" },
  { key: "profile", label: "Profile" },
];

export default function Navbar({ current, onNavigate, session, onLogout }) {
  return (
    <header className="app-nav">
      <div className="nav-inner">
        <button className="logo-mark" onClick={() => onNavigate("landing")}>
          <span className="logo-pulse"></span> HEAL-SHIELD
        </button>

        <nav className="nav-links">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`nav-link ${current === item.key ? "active" : ""}`}
              onClick={() => onNavigate(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-right">
          {session && <span className="nav-user">Hi, {session.user.name.split(" ")[0]}</span>}
          <button className="sos-pill" onClick={() => onNavigate("emergency")}>
            SOS
          </button>
          {session && (
            <button className="nav-logout" onClick={onLogout}>
              Log out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
