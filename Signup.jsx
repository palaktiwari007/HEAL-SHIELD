import { useState } from "react";
import { authApi } from "../services/api.js";

function passwordStrength(pw) {
  if (!pw) return { label: "", level: 0 };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = ["Weak", "Fair", "Good", "Strong"];
  return { label: levels[Math.min(score, 3)], level: Math.min(score, 3) };
}

export default function Signup({ onNavigate, onAuthSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = passwordStrength(password);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!agreed) {
      setError("Please agree to the Terms and Privacy Notice to continue.");
      return;
    }

    setLoading(true);
    try {
      const session = await authApi.signup({ name, email, password });
      onAuthSuccess(session, true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleSocialClick(provider) {
    setError(`${provider} sign-up isn't wired up in this prototype yet — use email + password instead.`);
  }

  return (
    <div className="auth-wrap">
      <div className="glow-blob glow-blob-b" aria-hidden="true"></div>
      <div className="grid-overlay" aria-hidden="true"></div>

      <div className="card auth-card">
        <button className="auth-logo" onClick={() => onNavigate("landing")}>
          <span className="logo-pulse"></span> HEAL-SHIELD
        </button>

        <p className="eyebrow">Get started</p>
        <h2 className="view-title">Create your account</h2>

        <div className="social-row">
          <button type="button" className="social-btn" onClick={() => handleSocialClick("Google")}>
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 3.4 14.7 2.4 12 2.4 6.9 2.4 2.7 6.6 2.7 11.7S6.9 21 12 21c6.9 0 9.1-5.1 9.1-8.7 0-.6-.1-1-.1-1.4H12z"/></svg>
            Google
          </button>
          <button type="button" className="social-btn" onClick={() => handleSocialClick("Apple")}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.365 1.43c0 1.14-.463 2.11-1.15 2.87-.75.83-1.98 1.47-3.02 1.39-.14-1.1.4-2.24 1.09-2.97.76-.82 2.08-1.44 3.08-1.29zM20.6 17.15c-.44 1.02-.65 1.48-1.22 2.38-.79 1.26-1.9 2.83-3.28 2.84-1.22.02-1.54-.79-3.2-.78-1.66.01-2.01.8-3.23.78-1.38-.02-2.43-1.43-3.22-2.69-2.21-3.52-2.44-7.65-1.08-9.85.97-1.56 2.5-2.47 3.94-2.47 1.47 0 2.4.81 3.62.81 1.18 0 1.9-.81 3.62-.81 1.28 0 2.64.7 3.6 1.91-3.17 1.74-2.66 6.26.65 7.88z"/></svg>
            Apple
          </button>
        </div>

        <div className="divider-row"><span>or continue with email</span></div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label className="form-field">
            <span>Full name</span>
            <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Riya Sharma" />
          </label>

          <label className="form-field">
            <span>Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </label>

          <label className="form-field">
            <span>Password</span>
            <div className="password-input-wrap">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((s) => !s)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {password && (
              <div className="strength-meter">
                <div className={`strength-bar strength-${strength.level}`}></div>
                <span className="strength-label">{strength.label}</span>
              </div>
            )}
          </label>

          <label className="checkbox-field">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span>I agree to the Terms of Service and Privacy Notice</span>
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="btn btn-primary auth-submit" type="submit" disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{" "}
          <button className="link-btn" onClick={() => onNavigate("login")}>
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}
