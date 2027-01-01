import { business } from '../config.js';
import { useSiteData } from '../SiteData.jsx';

export default function Terms() {
  const { contact } = useSiteData();
  return (
    <div className="container page narrow">
      <h1>Terms of Service</h1>
      <p className="muted">Replace this text with your own terms.</p>
      <h3>1. Pickups</h3><p>Pickups are free for orders above the minimum weight. {business.name} may reschedule a pickup in case of unforeseen delays.</p>
      <h3>2. Pricing</h3><p>Rates shown on the website are indicative and may change with market prices. The final price depends on the quality and weight measured at pickup.</p>
      <h3>3. Payments</h3><p>Payment is made in cash or UPI at the time of pickup.</p>
      <h3>4. Contact</h3><p>For questions, write to {contact.email}.</p>
    </div>
  );
}
