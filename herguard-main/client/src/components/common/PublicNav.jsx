import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Button from './Button';

export default function PublicNav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path) => pathname === path;
  const close = () => setOpen(false);

  const linkStyle = (path) => ({
    color: isActive(path) ? '#14532d' : undefined,
    fontWeight: isActive(path) ? 600 : undefined,
  });

  return (
    <>
      <nav className="nav-bar">
        {/* Left — Brand */}
        <Link to="/" style={{ textDecoration: 'none' }} onClick={close}>
          <Logo size="medium" />
        </Link>

        {/* Center — Desktop Navigation */}
        <div className="nav-links">
          <Link to="/"         style={linkStyle('/')}>Home</Link>
          <Link to="/features" style={linkStyle('/features')}>Features</Link>
          <Link to="/mission"  style={linkStyle('/mission')}>Mission</Link>
          <Link to="/contact"  style={linkStyle('/contact')}>Contact</Link>
        </div>

        {/* Right — CTA Buttons (desktop) */}
        <div className="nav-bar-actions">
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <Button variant="outline" className="btn-sm">Sign In</Button>
          </Link>
          <Link to="/signup" style={{ textDecoration: 'none' }}>
            <Button className="btn-sm btn-primary">Get Started</Button>
          </Link>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="nav-hamburger"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            /* X icon */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          ) : (
            /* Hamburger icon */
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="nav-mobile-drawer">
          <Link to="/"         onClick={close} className={isActive('/')         ? 'active' : ''}>Home</Link>
          <Link to="/features" onClick={close} className={isActive('/features') ? 'active' : ''}>Features</Link>
          <Link to="/mission"  onClick={close} className={isActive('/mission')  ? 'active' : ''}>Mission</Link>
          <Link to="/contact"  onClick={close} className={isActive('/contact')  ? 'active' : ''}>Contact</Link>
          <div className="nav-mobile-actions">
            <Link to="/login"  onClick={close} style={{ textDecoration: 'none', flex: 1 }}>
              <Button variant="outline" style={{ width: '100%' }}>Sign In</Button>
            </Link>
            <Link to="/signup" onClick={close} style={{ textDecoration: 'none', flex: 1 }}>
              <Button className="btn-primary" style={{ width: '100%' }}>Get Started</Button>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
