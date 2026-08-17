export default function Landing({ onNavigate }) {
  return (
    <>
      <section className="view-landing">
        <div className="glow-blob glow-blob-a" aria-hidden="true"></div>
        <div className="glow-blob glow-blob-b" aria-hidden="true"></div>
        <div className="grid-overlay" aria-hidden="true"></div>

        <div className="pulse-backdrop" aria-hidden="true">
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none">
            <path d="M0,100 L280,100 L310,40 L340,160 L370,100 L1200,100" />
          </svg>
        </div>

        <div className="landing-inner">
          <div className="brand-row">
            <span className="logo-pulse"></span>
            <span className="brand-word">HEAL-SHIELD</span>
          </div>

          <h1 className="hero-title">
            Don't wait for a crisis.
            <br />
            <span className="hero-title-accent">Detect the change early.</span>
          </h1>

          <p className="hero-sub">
            HEAL-SHIELD learns your personal routine — sleep, activity, meals, mood — and quietly notices when
            something shifts. No diagnoses. No guesswork. Just an early, explainable nudge to check in with yourself.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => onNavigate("dashboard")}>
              Open Dashboard
            </button>
            <button className="btn btn-ghost" onClick={() => onNavigate("checkin")}>
              Start AI Check-in
            </button>
          </div>

          <div className="hero-auth-row">
            <button className="link-btn-light" onClick={() => onNavigate("login")}>
              Log in
            </button>
            <span className="hero-auth-divider">&middot;</span>
            <button className="link-btn-light" onClick={() => onNavigate("signup")}>
              Create a free account
            </button>
          </div>

          <div className="trust-row">
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
              Privacy-first
            </div>
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M4 12h4l2-7 4 14 2-7h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Explainable AI
            </div>
            <div className="trust-item">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.6" />
                <path d="M5 20c1.6-3.6 4.4-5.4 7-5.4S17.4 16.4 19 20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              User controlled
            </div>
          </div>
        </div>

        <div className="landing-flow" aria-hidden="true">
          <span>Your data</span>
          <i>&rarr;</i>
          <span>Personal baseline</span>
          <i>&rarr;</i>
          <span>Pattern analysis</span>
          <i>&rarr;</i>
          <span>Attention Score</span>
          <i>&rarr;</i>
          <span>Explainable reasons</span>
          <i>&rarr;</i>
          <span>Smart check-in</span>
        </div>
      </section>

      <section className="features-section">
        <div className="features-inner">
          <p className="eyebrow features-eyebrow">Why HEAL-SHIELD</p>
          <h2 className="features-title">Built to notice change, not to diagnose.</h2>

          <div className="features-grid">
            <article className="feature-card">
              <div className="feature-icon feature-icon-mint">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 12h4l2-7 4 14 2-7h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3 className="feature-title">Explainable, always</h3>
              <p className="feature-desc">Every score comes with plain-language reasons — never a bare number you have to trust blindly.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon feature-icon-amber">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" /><path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </div>
              <h3 className="feature-title">Your own baseline</h3>
              <p className="feature-desc">Compared only against your own history — never against anyone else's "normal."</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon feature-icon-red">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
              </div>
              <h3 className="feature-title">Emergency-ready</h3>
              <p className="feature-desc">One-tap simulated SOS flow with a trusted contact and location preview, always in your control.</p>
            </article>

            <article className="feature-card">
              <div className="feature-icon feature-icon-mint">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" /><path d="M5 20c1.6-3.6 4.4-5.4 7-5.4S17.4 16.4 19 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </div>
              <h3 className="feature-title">You hold the switch</h3>
              <p className="feature-desc">Turn routine analysis, emergency sharing, or AI explanations off individually, any time.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-inner">
          <h2 className="cta-title">Start noticing the small shifts before they become big ones.</h2>
          <button className="btn btn-primary" onClick={() => onNavigate("signup")}>
            Create your free account
          </button>
        </div>
      </section>
    </>
  );
}
