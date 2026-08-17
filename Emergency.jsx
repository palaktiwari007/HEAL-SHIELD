import EmergencySupport from "../components/EmergencySupport.jsx";
import { MOCK_USER } from "../data/mockData.js";

export default function Emergency({ session }) {
  return (
    <div className="view-inner narrow">
      <p className="eyebrow">Emergency support</p>
      <h2 className="view-title">If something feels wrong, help is one tap away.</h2>
      <p className="view-desc">This is a demo flow. No real SMS, calls, or location data are sent in this prototype.</p>
      <EmergencySupport userId={session?.user?.id || MOCK_USER.id} />
    </div>
  );
}
