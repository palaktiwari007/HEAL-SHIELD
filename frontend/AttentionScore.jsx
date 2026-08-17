export default function AttentionScore({ score }) {
  const color = score.value > 80 ? "var(--red)" : score.value > 60 ? "var(--amber)" : "var(--mint)";
  const ringStyle = {
    background: `conic-gradient(${color} 0% ${score.value}%, var(--border) ${score.value}% 100%)`,
  };

  return (
    <article className="card score-card">
      <div className="score-ring-wrap">
        <div className="score-ring" style={ringStyle}>
          <div className="score-ring-inner">
            <span className="score-value">{score.value}</span>
            <span className="score-outof">/ 100</span>
          </div>
        </div>
      </div>
      <div className="score-meta">
        <p className="eyebrow">AI Attention Score</p>
        <p className={`score-status ${score.statusClass}`}>{score.status}</p>
        <p className="score-note">This is a well-being attention score, not a medical risk score.</p>
      </div>
    </article>
  );
}
