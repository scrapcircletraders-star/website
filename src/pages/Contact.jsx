import { useState } from 'react';
import { useSiteData } from '../SiteData.jsx';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { contact, phoneIntl, whatsappIntl } = useSiteData();
  return (
    <div className="container page">
      <h1>Contact Us</h1>
      <div className="two-col">
        <div className="contact-info">
          <p><strong>📞 Phone:</strong> <a href={`tel:+${phoneIntl}`}>{contact.phone}</a></p>
          <p><strong>💬 WhatsApp:</strong> <a href={`https://wa.me/${whatsappIntl}`} target="_blank" rel="noreferrer">Chat with us</a></p>
          <p><strong>✉️ Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <p><strong>🕘 Hours:</strong> {contact.supportHours}</p>
          <p><strong>📍 Address:</strong><br /><span className="pre">{contact.address || "—"}</span></p>
        </div>
        {sent ? <div className="success-box">Thanks! We'll call you back soon.</div> : (
          <form className="form single" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <h3>Request a Callback</h3>
            <label>Name<input required /></label>
            <label>Mobile<input required type="tel" pattern="[6-9][0-9]{9}" maxLength={10} /></label>
            <label>Message<textarea rows={3} /></label>
            <button className="btn btn-dark" type="submit">Send</button>
          </form>
        )}
      </div>
    </div>
  );
}
