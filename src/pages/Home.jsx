import { Link } from 'react-router-dom';
import PickupForm from '../components/PickupForm.jsx';
import RateCard from '../components/RateCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { business, testimonials } from '../config.js';
import { useSiteData } from '../SiteData.jsx';

const steps = [
  ['📅', 'Book a Pickup', 'Choose a date and time that suits you, online or on WhatsApp.'],
  ['🚚', 'We Collect at Your Door', 'Our verified team weighs your scrap on a digital scale.'],
  ['💰', 'Get Paid Instantly', 'Cash or UPI payment before we leave. No haggling.'],
];

export default function Home() {
  const { groups, loading } = useSiteData();
  const all = groups.flatMap((c) => c.items);
  const popular = all.some((i) => i.popular) ? all.filter((i) => i.popular) : all.slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="floaters" aria-hidden="true">
          <span style={{ top: '12%', left: '6%' }}>📰</span>
          <span style={{ top: '55%', left: '4%' }}>🥫</span>
          <span style={{ top: '18%', right: '7%' }}>🔩</span>
          <span style={{ top: '60%', right: '5%' }}>💻</span>
          <span style={{ top: '38%', right: '14%' }} className="coin">🪙</span>
          <span style={{ top: '35%', left: '13%' }} className="coin">🪙</span>
        </div>
        <div className="container hero-inner">
          <h1>{business.tagline}</h1>
          <p className="steps-line">{business.steps.join('  →  ')}</p>
          <PickupForm />
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Popular Rates</h2>
          <Link to="/rates" className="link">View all ›</Link>
        </div>
        <div className="rate-row">
          {loading && <p className="muted">Loading rates...</p>}
          {popular.map((item) => <Link to="/rates" key={item.id}><RateCard item={item} /></Link>)}
          <Link to="/rates" className="rate-card view-all">View all<br />scrap rates →</Link>
        </div>
        <p className="muted small">*Rates vary according to area and market price</p>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <div><strong>{business.stats.customers}</strong><span>Happy Customers</span></div>
          <div><strong>{business.stats.pickups}</strong><span>Pickups Done</span></div>
          <div><strong>{business.stats.kgRecycled}</strong><span>Scrap Recycled</span></div>
          <div><strong>★ {business.stats.rating}</strong><span>Customer Rating</span></div>
        </div>
      </section>

      <section className="container section">
        <h2 className="center">Best Value for Your Scrap in 3 Simple Steps</h2>
        <div className="steps-grid">
          {steps.map(([icon, title, text], i) => (
            <div className="step" key={title}>
              <div className="step-icon">{icon}</div>
              <div className="step-no">Step {i + 1}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section soft">
        <div className="container center">
          <h2>Recyclables We Pick</h2>
          <p className="muted">{groups.map((c) => c.name).join('  |  ')} & More</p>
          <div className="chip-row">
            {groups.map((c) => (
              <div className="chip" key={c.id}><span>{c.items[0]?.icon || "♻️"}</span>{c.name}</div>
            ))}
          </div>
          <Link to="/rates" className="btn btn-dark">See Full Price List</Link>
        </div>
      </section>

      <section className="container section">
        <h2 className="center">Homes & Businesses Have Different Needs</h2>
        <p className="center muted">and we take care of both</p>
        <div className="two-col">
          <div className="audience">
            <h3>🏠 For Households</h3>
            <ul>
              <li>On-demand doorstep pickups</li>
              <li>Accurate digital weighing</li>
              <li>Trained & verified staff</li>
              <li>Instant cash / UPI payment</li>
            </ul>
          </div>
          <div className="audience dark">
            <h3>🏢 For Businesses</h3>
            <ul>
              <li>Proper invoices & documentation</li>
              <li>Scheduled bulk pickups</li>
              <li>Recycling / sustainability reports</li>
              <li>Competitive bulk prices</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <h2 className="center">Loved by Our Customers</h2>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <div className="testi" key={i}>
                <div className="stars">★★★★★</div>
                <p>"{t.text}"</p>
                <strong>{t.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
