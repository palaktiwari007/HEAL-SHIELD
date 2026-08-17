import { useState } from "react";
import api from "../services/api.js";
import { MOCK_USER } from "../data/mockData.js";

const TOGGLES = [
  { id: "routineAnalysis", label: "Routine analysis", desc: "Sleep, activity, meal and mood pattern tracking" },
  { id: "emergencySharing", label: "Emergency sharing", desc: "Location + contact sharing during an SOS event" },
  { id: "aiExplanations", label: "AI explanations", desc: "Show reasoning behind every Attention Score" },
];

export default function PrivacyControls({ userId }) {
  const [state, setState] = useState({ routineAnalysis: true, emergencySharing: true, aiExplanations: true });
  const [log, setLog] = useState([{ label: "Routine analysis", on: true, time: currentTime() }]);

  function currentTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  async function toggle(id, label) {
    const nextValue = !state[id];
    const nextState = { ...state, [id]: nextValue };
    setState(nextState);
    await api.updateConsent(userId || MOCK_USER.id, nextState);
    setLog((prev) => [{ label, on: nextValue, time: currentTime() }, ...prev]);
  }

  return (
    <>
      <div className="card toggle-card">
        {TOGGLES.map((t) => (
          <div className="toggle-row" key={t.id}>
            <div>
              <p className="toggle-title">{t.label}</p>
              <p className="toggle-desc">{t.desc}</p>
            </div>
            <label className="switch">
              <input type="checkbox" checked={state[t.id]} onChange={() => toggle(t.id, t.label)} />
              <span className="switch-track"></span>
            </label>
          </div>
        ))}
      </div>

      <div className="card consent-log-card">
        <p className="eyebrow">Consent records</p>
        <ul className="consent-log">
          {log.map((entry, i) => (
            <li key={i}>
              <span>
                {entry.label} turned {entry.on ? "ON" : "OFF"}
              </span>
              <span>{entry.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
