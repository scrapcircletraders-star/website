import { Link } from 'react-router-dom';
import { business } from '../config.js';
import { useSiteData } from '../SiteData.jsx';

export default function Footer() {
  const { contact, phoneIntl } = useSiteData();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="logo logo-light"><span className="logo-icon">♻</span>{business.name}</div>
          <p>Doorstep scrap pickup with digital weighing and instant payment.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <Link to="/rates">Scrap Rates</Link>
          <Link to="/schedule">Book Pickup</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
        <div>
          <h4>Address</h4>
          <p className="pre">{contact.address || '—'}</p>
        </div>
        <div>
          <h4>Contact</h4>
          <p><a href={`tel:+${phoneIntl}`}>{contact.phone}</a></p>
          {contact.email && <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>}
          <p>{contact.supportHours}</p>
        </div>
      </div>
      <div className="footer-bottom">© {business.year} {business.name}. All rights reserved.</div>
    </footer>
  );
}
