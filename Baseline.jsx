import { useEffect, useState } from "react";
import api from "../services/api.js";
import { MOCK_USER } from "../data/mockData.js";
import BaselineCard from "../components/BaselineCard.jsx";

export default function Baseline({ session }) {
  const [data, setData] = useState(null);
  const userId = session?.user?.id || MOCK_USER.id;

  useEffect(() => {
    api.getBaseline(userId).then(setData);
  }, [userId]);

  if (!data) return <div className="view-inner">Loading baseline…</div>;

  const { baseline, recent } = data;

  return (
    <div className="view-inner">
      <p className="eyebrow">Personal baseline</p>
      <h2 className="view-title">Your normal, learned over time.</h2>
      <p className="view-desc">
        HEAL-SHIELD builds a personal baseline from your last 30 days and compares recent activity against it —
        never against anyone else's.
      </p>

      <div className="baseline-grid">
        <BaselineCard label="Average sleep" baselineValue={`${baseline.sleepHours ?? baseline.avgSleepHours}h`} recentValue={`${recent.sleepHours}h`} delta="-25.7%" baselinePercent={100} recentPercent={74} />
        <BaselineCard label="Average steps" baselineValue={(baseline.steps ?? baseline.avgSteps).toLocaleString()} recentValue={recent.steps.toLocaleString()} delta="-46.2%" baselinePercent={100} recentPercent={54} />
        <BaselineCard label="Meal frequency" baselineValue={`${baseline.mealsPerDay} / day`} recentValue={`${recent.mealsPerDay} / day`} delta="-30%" baselinePercent={100} recentPercent={70} />
        <BaselineCard label="Mood / energy" baselineValue={baseline.moodTrend} recentValue={recent.moodTrend} delta="2 low days" baselinePercent={100} recentPercent={45} />
        <BaselineCard label="Routine consistency" baselineValue={`${baseline.routineConsistency}%`} recentValue={`${recent.routineConsistency}%`} delta="-23 pts" baselinePercent={100} recentPercent={68} />
      </div>

      <div className="dual-legend">
        <span><i className="legend-dot legend-baseline"></i>Your baseline (last 30 days)</span>
        <span><i className="legend-dot legend-recent"></i>Last 7 days</span>
      </div>
    </div>
  );
}
