import CheckInChat from "../components/CheckInChat.jsx";
import { MOCK_USER } from "../data/mockData.js";

export default function CheckIn({ onNavigate, session }) {
  return (
    <div className="view-inner narrow">
      <p className="eyebrow">AI Check-in</p>
      <h2 className="view-title">Let's do a quick check-in.</h2>
      <CheckInChat onDone={() => onNavigate("dashboard")} userId={session?.user?.id || MOCK_USER.id} />
    </div>
  );
}
