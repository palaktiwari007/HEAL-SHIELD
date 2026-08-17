import { useState } from "react";
import api from "../services/api.js";
import { MOCK_USER, MOCK_EMERGENCY_CONTACT } from "../data/mockData.js";

export default function EmergencySupport({ userId }) {
  const [stage, setStage] = useState("idle");
  const [event, setEvent] = useState(null);

  async function confirmSos() {
    const created = await api.createEmergencyEvent(userId || MOCK_USER.id);
    setEvent(created);
    setStage("active");
  }

  return (
    <>
      {stage === "idle" && (
        <div className="sos-stage">
          <button className="sos-button" onClick={() => setStage("confirm")}>
            <span>SOS</span>
          </button>
          <p className="sos-hint">Press and hold-style demo — tap to start</p>
        </div>
      )}

      {stage === "confirm" && (
        <div className="sos-stage">
          <div className="card sos-confirm-card">
            <h3 className="card-title">Start emergency alert?</h3>
            <p className="score-note">
              This will notify your trusted contact and share your current location (simulated).
            </p>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={confirmSos}>
                Confirm SOS
              </button>
              <button className="btn btn-ghost" onClick={() => setStage("idle")}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {stage === "active" && event && (
        <div className="sos-stage">
          <div className="card sos-active-card">
            <p className="eyebrow">Emergency event created</p>
            <div className="sos-row">
              <span className="sos-row-label">Current location</span>
              <span className="sos-row-value">{event.location}</span>
            </div>
            <div className="sos-row">
              <span className="sos-row-label">Trusted contact</span>
              <span className="sos-row-value">
                {event.contact.name} &middot; {event.contact.phone}
              </span>
            </div>
            <div className="sos-row">
              <span className="sos-row-label">Status</span>
              <span className="sos-row-value sos-status-live">Location sharing active (simulated)</span>
            </div>
            <p className="score-note">
              Event ID: <span className="mono">{event.eventId || event.eventCode}</span>
            </p>
            <button className="btn btn-ghost" onClick={() => setStage("idle")}>
              End emergency event
            </button>
          </div>
        </div>
      )}

      <div className="card contact-card">
        <p className="eyebrow">Trusted emergency contact</p>
        <div className="sos-row">
          <span className="sos-row-label">Name</span>
          <span className="sos-row-value">{MOCK_EMERGENCY_CONTACT.name}</span>
        </div>
        <div className="sos-row">
          <span className="sos-row-label">Relation</span>
          <span className="sos-row-value">{MOCK_EMERGENCY_CONTACT.relation}</span>
        </div>
        <div className="sos-row">
          <span className="sos-row-label">Phone</span>
          <span className="sos-row-value">{MOCK_EMERGENCY_CONTACT.phone}</span>
        </div>
      </div>
    </>
  );
}
