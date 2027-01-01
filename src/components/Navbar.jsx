import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { business } from '../config.js';

const links = [
  ['/', 'Home'], ['/about', 'About'], ['/rates', 'Scrap Rates'],
  ['/blog', 'Blog'], ['/contact', 'Contact'], ['/terms', 'Terms'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-icon">♻</span>{business.name}
        </Link>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link to="/schedule" className="btn btn-dark" onClick={() => setOpen(false)}>Book Pickup</Link>
        </nav>
      </div>
    </header>
  );
}
