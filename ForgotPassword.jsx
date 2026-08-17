import { useState } from "react";
import { authApi } from "../services/api.js";

export default function ForgotPassword({ onNavigate }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    await authApi.requestPasswordReset({ email });
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="auth-wrap">
      <div className="glow-blob glow-blob-a" aria-hidden="true"></div>
      <div className="grid-overlay" aria-hidden="true"></div>

      <div className="card auth-card">
        <button className="auth-logo" onClick={() => onNavigate("landing")}>
          <span className="logo-pulse"></span> HEAL-SHIELD
        </button>

        {!sent ? (
          <>
            <p className="eyebrow">Reset password</p>
            <h2 className="view-title">Forgot your password?</h2>
            <p className="view-desc auth-desc">Enter your account email and we'll send a reset link (simulated for this prototype).</p>

            <form onSubmit={handleSubmit} className="auth-form">
              <label className="form-field">
                <span>Email</span>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>

              <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>
                {loading ? "Sending…" : "Send reset link"}
              </button>
            </form>
          </>
        ) : (
          <div className="reset-sent">
            <div className="reset-sent-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 12h4l2-7 4 14 2-7h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <p className="eyebrow">Check your inbox</p>
            <h2 className="view-title">Reset link sent</h2>
            <p className="view-desc auth-desc">
              If an account exists for <strong>{email}</strong>, a password reset link is on its way. (No real email
              is sent in this prototype.)
            </p>
          </div>
        )}

        <p className="auth-switch">
          <button className="link-btn" onClick={() => onNavigate("login")}>
            &larr; Back to log in
          </button>
        </p>
      </div>
    </div>
  );
}
