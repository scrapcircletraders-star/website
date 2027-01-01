import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { business } from '../config.js';
import { useSiteData } from '../SiteData.jsx';

export default function Schedule() {
  const [params] = useSearchParams();
  const { groups: rateCategories, whatsappIntl } = useSiteData();
  const [form, setForm] = useState({
    name: '', mobile: params.get('mobile') || '', address: '', city: business.cities[0],
    date: '', slot: 'Morning (9AM - 12PM)', items: [], notes: '',
  });
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const toggle = (name) =>
    setForm({ ...form, items: form.items.includes(name) ? form.items.filter((i) => i !== name) : [...form.items, name] });

  const submit = (e) => {
    e.preventDefault();
    // TODO: connect to your backend / Google Sheet / email service here.
    // For now the booking is sent to your WhatsApp as a ready-made message.
    const msg = `New Pickup Request%0AName: ${form.name}%0AMobile: ${form.mobile}%0AAddress: ${form.address}, ${form.city}%0ADate: ${form.date} (${form.slot})%0AItems: ${form.items.join(', ')}%0ANotes: ${form.notes}`;
    window.open(`https://wa.me/${whatsappIntl}?text=${msg}`, '_blank');
    setDone(true);
  };

  if (done) return (
    <div className="container page center">
      <div className="success">✅</div>
      <h1>Pickup Requested!</h1>
      <p className="muted">Thank you {form.name}. Our team will call you on {form.mobile} to confirm.</p>
    </div>
  );

  const today = new Date().toISOString().split('T')[0];
  return (
    <div className="container page narrow">
      <h1>Book a Scrap Pickup</h1>
      <p className="muted">Free doorstep pickup. Pay nothing, get paid instantly.</p>
      <form className="form" onSubmit={submit}>
        <label>Full Name<input required value={form.name} onChange={set('name')} /></label>
        <label>Mobile Number<input required type="tel" pattern="[6-9][0-9]{9}" maxLength={10} value={form.mobile} onChange={set('mobile')} /></label>
        <label className="full">Pickup Address<textarea required rows={2} value={form.address} onChange={set('address')} /></label>
        <label>City<select value={form.city} onChange={set('city')}>{business.cities.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Pickup Date<input required type="date" min={today} value={form.date} onChange={set('date')} /></label>
        <label className="full">Time Slot
          <select value={form.slot} onChange={set('slot')}>
            <option>Morning (9AM - 12PM)</option><option>Afternoon (12PM - 3PM)</option><option>Evening (3PM - 7PM)</option>
          </select>
        </label>
        <div className="full">
          <span className="label">What scrap do you have?</span>
          <div className="chip-row left">
            {rateCategories.map((c) => (
              <button type="button" key={c.id} className={form.items.includes(c.name) ? 'chip selected' : 'chip'} onClick={() => toggle(c.name)}>
                <span>{c.items[0]?.icon || "♻️"}</span>{c.name}
              </button>
            ))}
          </div>
        </div>
        <label className="full">Notes (optional)<textarea rows={2} placeholder="Approx. weight, floor, landmark..." value={form.notes} onChange={set('notes')} /></label>
        <button className="btn btn-dark btn-lg full" type="submit">Confirm Pickup</button>
      </form>
    </div>
  );
}
