import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, PenLine } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ['/', 'Home'],
    ['/curriculum', 'Curriculum'],
    ['/about', 'About'],
    ['/resources', 'Resources'],
  ];

  return (
    <header className="nav">
      <Link className="brand" to="/">
        centraldeMedios
      </Link>

      <button
        className="menu"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? 'open' : ''}>
        {links.map(([to, label]) => (
          <NavLink
            end={to === '/'}
            key={to}
            to={to}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}

        <Link className="signin" to="/dashboard">
          Sign In
        </Link>
        <Link className="button small" to="/dashboard">
          Start Learning
        </Link>
      </nav>
    </header>
  );
}
