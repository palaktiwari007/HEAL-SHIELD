export default function SignalCard({ label, value, delta, deltaType = "down", barPercent, baselineLabel }) {
  return (
    <article className="card signal-card">
      <p className="signal-label">{label}</p>
      <p className="signal-value">
        {value} <span className={`signal-delta delta-${deltaType}`}>{delta}</span>
      </p>
      <div className="signal-bar">
        <div
          className={`signal-bar-fill ${deltaType === "flat" ? "signal-fill-amber" : ""}`}
          style={{ width: `${barPercent}%` }}
        ></div>
      </div>
      <p className="signal-baseline">Baseline: {baselineLabel}</p>
    </article>
  );
}
