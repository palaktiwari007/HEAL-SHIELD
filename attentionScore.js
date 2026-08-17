// Rule-based scoring engine — mirrors AttentionScoreService.java exactly,
// so offline/fallback scores are calculated the same way the backend
// would calculate them.

import { SCORE_WEIGHTS } from "../data/mockData.js";

export function percentDeviation(baselineVal, recentVal) {
  if (!baselineVal) return 0;
  return ((baselineVal - recentVal) / baselineVal) * 100;
}

export function computeAttentionScore(baseline, recent) {
  const sleepDev = percentDeviation(baseline.sleepHours, recent.sleepHours);
  const activityDev = percentDeviation(baseline.steps, recent.steps);
  const mealsDev = percentDeviation(baseline.mealsPerDay, recent.mealsPerDay);
  const moodPenalty = recent.moodTrend === "Low" || recent.moodTrend === "Very low" ? 60 : 10;

  const weighted =
    Math.max(sleepDev, 0) * SCORE_WEIGHTS.sleep +
    Math.max(activityDev, 0) * SCORE_WEIGHTS.activity +
    Math.max(mealsDev, 0) * SCORE_WEIGHTS.meals +
    moodPenalty * SCORE_WEIGHTS.mood;

  const value = Math.min(100, Math.round(weighted * 1.4));

  let status = "Normal";
  let statusClass = "status-normal";
  if (value > 80) { status = "High attention"; statusClass = "status-high"; }
  else if (value > 60) { status = "Moderate change detected"; statusClass = "status-moderate"; }
  else if (value > 30) { status = "Mild change"; statusClass = "status-mild"; }

  return { value, status, statusClass, sleepDev, activityDev, mealsDev, reasons: buildReasons(sleepDev, activityDev, mealsDev, recent) };
}

function buildReasons(sleepDev, activityDev, mealsDev, recent) {
  const reasons = [];
  if (sleepDev > 10) reasons.push(`Sleep decreased by ${Math.round(sleepDev)}%`);
  if (activityDev > 10) reasons.push(`Activity decreased by ${Math.round(activityDev)}%`);
  if (mealsDev > 10) reasons.push(`Meal routine deviated by ${Math.round(mealsDev)}%`);
  if (recent.moodTrend === "Low" || recent.moodTrend === "Very low") {
    reasons.push(`Mood/energy trend was reported as ${recent.moodTrend.toLowerCase()}`);
  }
  if (reasons.length === 0) reasons.push("Your routine is close to your personal baseline");
  return reasons;
}

export function adjustRecentFromAnswers(baseline, recent, answers) {
  const adjusted = { ...recent };
  if (answers.sleep === "Great") adjusted.sleepHours = baseline.sleepHours;
  if (answers.sleep === "Barely slept") adjusted.sleepHours = 3.5;
  if (answers.energy === "High") adjusted.moodTrend = "Steady";
  if (answers.energy === "Very low") adjusted.moodTrend = "Very low";
  if (answers.routine === "No changes") adjusted.routineConsistency = baseline.routineConsistency;
  return adjusted;
}
