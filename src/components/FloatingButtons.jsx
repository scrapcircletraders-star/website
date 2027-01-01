import { useSiteData } from '../SiteData.jsx';

export default function FloatingButtons() {
  const { phoneIntl, whatsappIntl } = useSiteData();
  return (
    <div className="floating">
      <a className="fab fab-wa" href={`https://wa.me/${whatsappIntl}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">💬</a>
      <a className="fab" href={`tel:+${phoneIntl}`} aria-label="Call us">📞</a>
    </div>
  );
}
