import PrivacyControls from "../components/PrivacyControls.jsx";
import { MOCK_USER } from "../data/mockData.js";

export default function Privacy({ session }) {
  return (
    <div className="view-inner narrow">
      <p className="eyebrow">Privacy &amp; consent</p>
      <h2 className="view-title">You control what HEAL-SHIELD sees.</h2>
      <p className="view-desc">
        Every signal below can be switched off at any time. Turning something off stops that data from being
        analyzed going forward.
      </p>
      <PrivacyControls userId={session?.user?.id || MOCK_USER.id} />
    </div>
  );
}
