import { useEffect, useState } from "react";
import api from "../services/api.js";
import { MOCK_USER } from "../data/mockData.js";
import AttentionScore from "../components/AttentionScore.jsx";
import ExplanationCard from "../components/ExplanationCard.jsx";
import SignalCard from "../components/SignalCard.jsx";

export default function Dashboard({ onNavigate, session }) {
  const [data, setData] = useState(null);
  const userId = session?.user?.id || MOCK_USER.id;

  useEffect(() => {
    api.getDashboard(userId).then(setData);
  }, [userId]);

  if (!data) return <div className="view-inner">Loading dashboard…</div>;

  const { user, score, recentChanges, offline } = data;

  const apiBaseline = data.baseline || {};

  const baseline = {
    sleepHours: apiBaseline.avgSleepHours ?? 0,
    steps: apiBaseline.avgSteps ?? 0,
    mealsPerDay: apiBaseline.mealsPerDay ?? 0,
    moodTrend: apiBaseline.moodTrend ?? "Steady",
  };

  const recent = data.recent || {
    sleepHours: baseline.sleepHours,
    steps: baseline.steps,
    mealsPerDay: baseline.mealsPerDay,
    moodTrend: baseline.moodTrend,
  };
  const displayName = session?.user?.name ? session.user.name.split(" ")[0] : user.name.split(" ")[0];

  return (
    <div className="view-inner">
      {offline && (
        <div className="offline-banner">
          <span className="offline-dot"></span>
          Showing demo data — backend not reachable at localhost:8080
        </div>
      )}

      <div className="greeting-row">
        <div>
          <p className="eyebrow">Well-being overview</p>
          <h2 className="view-title">Hi {displayName} — here's how things look today.</h2>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => onNavigate("checkin")}>
          Start check-in
        </button>
      </div>

      <div className="dash-grid">
        <AttentionScore score={score} />
        <ExplanationCard reasons={score.reasons} onSeeBaseline={() => onNavigate("baseline")} />

        <SignalCard
          label="Sleep"
          value={`${recent.sleepHours}h`}
          delta={`-${Math.round(score.sleepDev || 0)}%`}
          barPercent={(recent.sleepHours / baseline.sleepHours) * 100}
          baselineLabel={`${baseline.sleepHours}h`}
        />
        <SignalCard
          label="Activity"
          value={`${(recent.steps ?? 0).toLocaleString()} steps`}
          delta={`-${Math.round(score.activityDev || 0)}%`}
          barPercent={(recent.steps / baseline.steps) * 100}
          baselineLabel={`${baseline.steps.toLocaleString()} steps`}
        />
        <SignalCard
          label="Meals"
          value={`${recent.mealsPerDay} windows`}
          delta={`-${Math.round(score.mealsDev || 0)}%`}
          barPercent={(recent.mealsPerDay / baseline.mealsPerDay) * 100}
          baselineLabel={`${baseline.mealsPerDay} windows/day`}
        />
        <SignalCard
          label="Mood / Energy"
          value={recent.moodTrend}
          delta="~"
          deltaType="flat"
          barPercent={45}
          baselineLabel={baseline.moodTrend}
        />

        <article className="card changes-card">
          <p className="eyebrow">Recent routine changes</p>
          <ul className="changes-list">
            {(recentChanges || []).map((c, i) => (
              <li key={i}>
                <span className="change-time">{c.time}</span> {c.text}
              </li>
            ))}
          </ul>
        </article>

        <article className="card baseline-preview-card">
          <p className="eyebrow">Personal baseline comparison</p>
          <div className="mini-compare">
            <div className="mini-row">
              <span>Sleep</span>
              <span className="mini-bar"><i style={{ width: "74%" }}></i></span>
              <span className="mini-bar mini-bar-recent"><i style={{ width: "52%" }}></i></span>
            </div>
            <div className="mini-row">
              <span>Activity</span>
              <span className="mini-bar"><i style={{ width: "80%" }}></i></span>
              <span className="mini-bar mini-bar-recent"><i style={{ width: "38%" }}></i></span>
            </div>
            <div className="mini-row">
              <span>Meals</span>
              <span className="mini-bar"><i style={{ width: "90%" }}></i></span>
              <span className="mini-bar mini-bar-recent"><i style={{ width: "60%" }}></i></span>
            </div>
          </div>
          <div className="mini-legend">
            <span><i className="legend-dot legend-baseline"></i>Baseline</span>
            <span><i className="legend-dot legend-recent"></i>Recent</span>
          </div>
        </article>
      </div>
    </div>
  );
}
