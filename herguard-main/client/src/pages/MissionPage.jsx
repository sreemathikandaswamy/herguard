import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PublicNav from '../components/common/PublicNav';
import Button from '../components/common/Button';
import '../styles/landing.css';

const Icons = {
  Sos: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>
    </svg>
  ),
  Map: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
      <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
    </svg>
  ),
  Shield: () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};

export default function MissionPage() {
  return (
    <div className="landing">
      <PublicNav />

      {/* Hero Section */}
      <section style={{ paddingTop: '8.5rem', paddingBottom: '4.5rem', background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div style={{ maxWidth: 840, margin: '0 auto', padding: '0 6%' }}>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="hero-eyebrow">
            Manifesto & Purpose
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontFamily: 'var(--logo)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.12, marginBottom: '1.25rem' }}>
            Built around a single truth:<br />In an emergency, your hands shake.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 650, margin: '0 auto 2rem' }}>
            Most safety applications fail because they are designed for normal conditions. HerGuard is designed specifically for panic, speed, and real-world clarity.
          </motion.p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup"><Button className="btn-primary" style={{ padding: '0.8rem 2rem' }}>Join the Network →</Button></Link>
          </div>
        </div>
      </section>

      {/* Alternating Strips */}
      <section id="mission">

        {/* Strip 1 */}
        <div className="mission-strip">
          <div className="mission-text-panel">
            <div>
              <div className="mission-eyebrow">Zero Delay Emergency Standard</div>
              <h2>An emergency should never require 5 taps.</h2>
              <p>
                When seconds dictate safety, navigating through multi-step menus or waiting for device unlocks is unacceptable.
                HerGuard's One-Tap SOS mechanism triggers instant location broadcasts and direct contact dispatches in under 3 seconds.
              </p>
              <div className="mission-tags">
                <span className="mission-tag">3-Second Alert</span>
                <span className="mission-tag">Live GPS Pinpoint</span>
                <span className="mission-tag">Direct SMS Broadcast</span>
              </div>
            </div>
          </div>
          <div className="mission-visual-panel">
            <div className="mission-visual-content">
              <div className="mission-visual-icon"><Icons.Sos /></div>
              <span className="mission-visual-title">INSTANT SOS</span>
            </div>
          </div>
        </div>

        {/* Strip 2 */}
        <div className="mission-strip reverse">
          <div className="mission-text-panel">
            <div>
              <div className="mission-eyebrow">Collective Safety Intelligence</div>
              <h2>Know what is ahead of you, not behind.</h2>
              <p>
                Traditional maps show traffic. HerGuard shows safety hazards, active incidents, and community warnings reported live by local women.
                Every report filed directly updates the map, empowering everyone to make informed choices on their journeys.
              </p>
              <div className="mission-tags">
                <span className="mission-tag">Live Danger Map</span>
                <span className="mission-tag">Community Verified</span>
                <span className="mission-tag">Real-Time Hazard Avoidance</span>
              </div>
            </div>
          </div>
          <div className="mission-visual-panel amber">
            <div className="mission-visual-content">
              <div className="mission-visual-icon"><Icons.Map /></div>
              <span className="mission-visual-title">LIVE DANGER MAP</span>
            </div>
          </div>
        </div>

        {/* Strip 3 */}
        <div className="mission-strip">
          <div className="mission-text-panel">
            <div>
              <div className="mission-eyebrow">Privacy Charter</div>
              <h2>We see nothing we don't need to.</h2>
              <p>
                Your location data is strictly activated during emergency dispatches and live tracking sessions.
                We do not sell user data, run advertisements, or build personal tracking profiles — ever.
              </p>
              <div className="mission-tags">
                <span className="mission-tag">End-to-End Encryption</span>
                <span className="mission-tag">Zero Ads</span>
                <span className="mission-tag">Location Isolation</span>
              </div>
            </div>
          </div>
          <div className="mission-visual-panel red">
            <div className="mission-visual-content">
              <div className="mission-visual-icon"><Icons.Shield /></div>
              <span className="mission-visual-title">END-TO-END SECURE</span>
            </div>
          </div>
        </div>

      </section>

      {/* Core Principles Grid */}
      <section style={{ padding: '5rem 6%', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="hero-eyebrow">Guiding Values</span>
          <h2 style={{ fontFamily: 'var(--logo)', fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)' }}>
            The Principles Behind HerGuard
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ padding: '2.5rem', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: '12px' }}>
            <h3 style={{ fontFamily: 'var(--logo)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>
              Accessibility First
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              HerGuard is completely free for all women. Essential safety tools must never be locked behind subscriptions or paywalls.
            </p>
          </div>

          <div style={{ padding: '2.5rem', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: '12px' }}>
            <h3 style={{ fontFamily: 'var(--logo)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>
              Community Power
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              Safety thrives when communities look out for each other. Crowdsourced reports create real-time protective networks in every city.
            </p>
          </div>

          <div style={{ padding: '2.5rem', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: '12px' }}>
            <h3 style={{ fontFamily: 'var(--logo)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>
              Zero Friction Design
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.7 }}>
              Every millisecond counts in high-stress moments. User interfaces must be clear, legible, and actionable without hesitation.
            </p>
          </div>
        </div>
      </section>

      {/* Fat Footer */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-logo">HerGuard</div>
            <p>
              A safety platform with SOS alerts, live danger maps, safe routing,
              and community incident reporting. Always available, always free.
            </p>
          </div>

          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/signup">Get Started</Link></li>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/mission">Our Mission</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Tools</h4>
            <ul>
              <li><Link to="/dashboard/sos">SOS Alert</Link></li>
              <li><Link to="/dashboard/danger-map">Danger Map</Link></li>
              <li><Link to="/dashboard/safe-route">Safe Route</Link></li>
              <li><Link to="/dashboard/trip-tracker">Trip Tracker</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Helplines</h4>
            <ul>
              <li><a href="tel:1091" className="emergency-link"><Icons.Phone /> 1091 — Women</a></li>
              <li><a href="tel:100"  className="emergency-link"><Icons.Phone /> 100 — Police</a></li>
              <li><a href="tel:102"  className="emergency-link"><Icons.Phone /> 102 — Ambulance</a></li>
              <li><a href="tel:112"  className="emergency-link"><Icons.Phone /> 112 — National</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 HerGuard. Built for safety, built with care.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
