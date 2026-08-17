// ============================================================================
// mockData.js — fallback data used ONLY when the Spring Boot backend is
// unreachable. See services/api.js: every function tries the real backend
// first, and falls back to this file so the UI never breaks during a demo.
// ============================================================================

export const MOCK_USER = {
  id: 1,
  name: "Riya Sharma",
  age: 24,
  memberSince: "Jan 2025",
};

export const MOCK_BASELINE = {
  sleepHours: 7.0,
  steps: 5800,
  mealsPerDay: 3,
  moodTrend: "Steady",
  routineConsistency: 91,
};

export const MOCK_RECENT = {
  sleepHours: 5.2,
  steps: 3120,
  mealsPerDay: 2.1,
  moodTrend: "Low",
  routineConsistency: 68,
};

export const SCORE_WEIGHTS = {
  sleep: 0.3,
  activity: 0.3,
  meals: 0.2,
  mood: 0.2,
};

export const MOCK_EMERGENCY_CONTACT = {
  name: "Aarav Sharma",
  relation: "Brother",
  phone: "+91 90000 00000",
};

export const MOCK_RECENT_CHANGES = [
  { time: "Today", text: "Woke up 2h later than usual" },
  { time: "Yesterday", text: "Skipped evening walk" },
  { time: "2 days ago", text: "Missed lunch window" },
];

export const CHECKIN_QUESTIONS = [
  { id: "energy", text: "How is your energy level today?", options: ["High", "Normal", "Low", "Very low"] },
  { id: "sleep", text: "How was your sleep last night?", options: ["Great", "Okay", "Poor", "Barely slept"] },
  { id: "routine", text: "Have you noticed any unusual change in your daily routine?", options: ["No changes", "A few small changes", "Quite a few changes"] },
  { id: "feeling", text: "How are you feeling today, overall?", options: ["Good", "A bit off", "Not great", "Struggling"] },
];
