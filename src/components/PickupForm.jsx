import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { business } from '../config.js';

export default function PickupForm() {
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile)) return setError('Enter a valid 10-digit mobile number');
    navigate(`/schedule?mobile=${mobile}`);
  };

  return (
    <form className="pickup-card" onSubmit={submit}>
      <h3>Schedule a pickup</h3>
      <div className="pickup-input">
        <span>+91</span>
        <input
          type="tel" inputMode="numeric" maxLength={10} placeholder="Enter mobile number"
          value={mobile} onChange={(e) => { setMobile(e.target.value.replace(/\D/g, '')); setError(''); }}
        />
      </div>
      {error && <p className="error">{error}</p>}
      <button className="btn btn-dark btn-lg" type="submit">Schedule Pickup →</button>
      <div className="rating-pill">★ {business.stats.rating} | {business.stats.customers} Customers</div>
    </form>
  );
}
