export default function ExplanationCard({ reasons, onSeeBaseline }) {
  return (
    <article className="card explain-card">
      <p className="eyebrow">Why this score?</p>
      <h3 className="card-title">Your score increased because:</h3>
      <ul className="explain-list">
        {reasons.map((reason, i) => (
          <li key={i}>
            <span className="dot dot-down"></span> {reason}
          </li>
        ))}
      </ul>
      <button className="link-btn" onClick={onSeeBaseline}>
        See full baseline comparison &rarr;
      </button>
    </article>
  );
}
