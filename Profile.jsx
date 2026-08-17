import { useEffect, useState } from "react";
import api from "../services/api.js";
import { MOCK_USER } from "../data/mockData.js";

export default function Profile({ onNavigate, session }) {
  const [data, setData] = useState(null);
  const userId = session?.user?.id || MOCK_USER.id;

  useEffect(() => {
    api.getProfile(userId).then(setData);
  }, [userId]);

  if (!data) return <div className="view-inner">Loading profile…</div>;

  const { baseline, contact } = data;
  const displayUser = session?.user || data.user;
  const initials = displayUser.name.split(" ").map((p) => p[0]).join("");

  return (
    <div className="view-inner narrow">
      <p className="eyebrow">Profile</p>
      <h2 className="view-title">Your account</h2>

      <div className="card profile-card">
        <div className="profile-head">
          <div className="profile-avatar">{initials}</div>
          <div>
            <p className="card-title">{displayUser.name}</p>
            <p className="score-note">{displayUser.email || `Age ${MOCK_USER.age} · Member since ${MOCK_USER.memberSince}`}</p>
          </div>
        </div>
        <div className="profile-grid">
          <div>
            <p className="signal-label">Baseline sleep</p>
            <p className="profile-val">{baseline.sleepHours}h</p>
          </div>
          <div>
            <p className="signal-label">Baseline steps</p>
            <p className="profile-val">{baseline.steps.toLocaleString()}</p>
          </div>
          <div>
            <p className="signal-label">Emergency contact</p>
            <p className="profile-val">{contact.name}</p>
          </div>
          <div>
            <p className="signal-label">Privacy mode</p>
            <p className="profile-val">Custom</p>
          </div>
        </div>
        <button className="btn btn-ghost" onClick={() => onNavigate("privacy")}>
          Manage privacy settings
        </button>
      </div>
    </div>
  );
}
