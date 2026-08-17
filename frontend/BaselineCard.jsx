export default function BaselineCard({ label, baselineValue, recentValue, delta, baselinePercent, recentPercent }) {
  return (
    <article className="card baseline-metric">
      <p className="signal-label">{label}</p>
      <p className="baseline-big">{baselineValue}</p>
      <p className="baseline-recent">
        Recent avg: <strong>{recentValue}</strong> <span className="signal-delta delta-down">{delta}</span>
      </p>
      <div className="dual-bar">
        <div className="dual-bar-baseline" style={{ width: `${baselinePercent}%` }}></div>
        <div className="dual-bar-recent" style={{ width: `${recentPercent}%` }}></div>
      </div>
    </article>
  );
}
