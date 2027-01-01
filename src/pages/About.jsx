import CtaBanner from '../components/CtaBanner.jsx';
import { business } from '../config.js';

export default function About() {
  return (
    <>
      <div className="container page narrow">
        <h1>About {business.name}</h1>
        <p>{business.name} makes selling scrap simple, fair and transparent. We pick up paper, plastic, metal, e-waste and old appliances from your doorstep, weigh them on a digital scale, and pay you on the spot.</p>
        <p>Every item we collect goes to authorised recyclers, so your scrap gets a second life instead of ending up in a landfill.</p>
        <div className="values">
          <div><h3>⚖️ Honest Weighing</h3><p>Digital scales, every single time.</p></div>
          <div><h3>💸 Fair Prices</h3><p>Rates published openly on our website.</p></div>
          <div><h3>🌱 Responsible Recycling</h3><p>Only authorised recycling partners.</p></div>
        </div>
      </div>
      <CtaBanner />
    </>
  );
}
