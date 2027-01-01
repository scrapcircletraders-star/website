import { Link } from 'react-router-dom';
import { useSiteData } from '../SiteData.jsx';

export default function CtaBanner() {
  const { contact, phoneIntl } = useSiteData();
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <h2>Let's keep our city clean together.</h2>
          <p>Schedule your first pickup today. Support available {contact.supportHours}.</p>
        </div>
        <div className="cta-actions">
          <Link to="/schedule" className="btn btn-light btn-lg">Book Pickup</Link>
          <a href={`tel:+${phoneIntl}`} className="btn btn-outline-light btn-lg">Call {contact.phone}</a>
        </div>
      </div>
    </section>
  );
}
