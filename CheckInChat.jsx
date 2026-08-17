import { useEffect, useRef, useState } from "react";
import { CHECKIN_QUESTIONS } from "../data/mockData.js";
import api from "../services/api.js";
import { MOCK_USER } from "../data/mockData.js";

function recommendationFor(score) {
  if (score > 80) return "Consider reaching out to someone you trust today, and prioritize rest tonight.";
  if (score > 60) return "Try an earlier wind-down tonight and a short walk tomorrow morning.";
  if (score > 30) return "Keep an eye on your sleep and meals over the next couple of days.";
  return "Everything looks close to your normal routine — keep it up.";
}

export default function CheckInChat({ onDone, userId }) {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setMessages([{ who: "ai", text: "Hi! I noticed a few changes in your routine. Let's do a quick check-in." }]);
    const t = setTimeout(() => {
      setMessages((m) => [...m, { who: "ai", text: CHECKIN_QUESTIONS[0].text }]);
    }, 400);
    return () => clearTimeout(t);
  }, []);

  async function handleAnswer(questionId, answer) {
    const nextAnswers = { ...answers, [questionId]: answer };
    setAnswers(nextAnswers);
    setMessages((m) => [...m, { who: "user", text: answer }]);

    const nextStep = step + 1;
    setStep(nextStep);

    if (nextStep < CHECKIN_QUESTIONS.length) {
      setTimeout(() => {
        setMessages((m) => [...m, { who: "ai", text: CHECKIN_QUESTIONS[nextStep].text }]);
      }, 350);
    } else {
      const res = await api.submitCheckin(userId || MOCK_USER.id, nextAnswers);
      setResult(res);
    }
  }

  function restart() {
    startedRef.current = false;
    setStep(0);
    setAnswers({});
    setResult(null);
    setMessages([]);
  }

  const currentQuestion = !result && step < CHECKIN_QUESTIONS.length ? CHECKIN_QUESTIONS[step] : null;

  return (
    <>
      <div className="chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble chat-${m.who}`}>
            {m.text}
          </div>
        ))}
      </div>

      {currentQuestion && (
        <div className="chat-options">
          {currentQuestion.options.map((opt) => (
            <button key={opt} className="chat-option-btn" onClick={() => handleAnswer(currentQuestion.id, opt)}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {result && (
        <div className="checkin-result">
          <div className="card result-card">
            <p className="eyebrow">Check-in complete</p>
            <h3 className="card-title">Updated Attention Score: {result.score.value}/100</h3>
            <p className="score-note">
              This is a well-being attention score based on your answers and recent patterns — not a medical
              diagnosis.
            </p>
            <ul className="explain-list">
              {result.score.reasons.map((r, i) => (
                <li key={i}>
                  <span className="dot dot-down"></span> {r}
                </li>
              ))}
            </ul>
            <div className="recommend-box">
              <p className="eyebrow">Recommended next step</p>
              <p>{recommendationFor(result.score.value)}</p>
            </div>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={onDone}>
                Back to dashboard
              </button>
              <button className="btn btn-ghost" onClick={restart}>
                Do it again
              </button>
            </div>
            <p className="disclaimer">HEAL-SHIELD does not diagnose medical conditions. This is preventive awareness only.</p>
          </div>
        </div>
      )}
    </>
  );
}
