import { useState } from 'react';
import RateCard from '../components/RateCard.jsx';
import PickupForm from '../components/PickupForm.jsx';
import { business } from '../config.js';
import { useSiteData } from '../SiteData.jsx';

export default function Rates() {
  const { groups: rateCategories, loading, error } = useSiteData();
  const [city, setCity] = useState(business.cities[0]);
  const [active, setActive] = useState('All');
  const [q, setQ] = useState('');
  const cats = rateCategories
    .filter((c) => active === 'All' || c.name === active)
    .map((c) => ({ ...c, items: c.items.filter((i) => i.name.toLowerCase().includes(q.toLowerCase())) }))
    .filter((c) => c.items.length);

  return (
    <div className="container page">
      <div className="rates-top">
        <div>
          <h1>Scrap Rates</h1>
          <div className="city-row">
            <span className="muted">Rates for</span>
            {business.cities.map((c) => (
              <button key={c} className={c === city ? 'pill active' : 'pill'} onClick={() => setCity(c)}>{c}</button>
            ))}
          </div>
        </div>
        <PickupForm />
      </div>

      <div className="filter-row">
        {['All', ...rateCategories.map((c) => c.name)].map((n) => (
          <button key={n} className={n === active ? 'pill active' : 'pill'} onClick={() => setActive(n)}>{n}</button>
        ))}
        <input className="search" placeholder="Search item..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {cats.map((c) => (
        <section key={c.id} className="rate-section">
          <h2>{c.name}</h2>
          <div className="rate-grid">
            {c.items.map((i) => <RateCard key={i.id} item={i} />)}
          </div>
        </section>
      ))}
      {loading && <p className="muted">Loading rates...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !cats.length && <p className="muted">No items found.</p>}
      <p className="muted small">*Rates shown for {city}. Final price depends on quality and weight at pickup.</p>
    </div>
  );
}
