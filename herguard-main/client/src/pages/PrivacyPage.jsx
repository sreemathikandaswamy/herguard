import { Link } from 'react-router-dom';
import PublicNav from '../components/common/PublicNav';
import '../styles/landing.css';

const Icons = {
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};

export default function PrivacyPage() {
  return (
    <div className="landing">
      <PublicNav />

      <section style={{ paddingTop: '8.5rem', paddingBottom: '3.5rem', background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 840, margin: '0 auto', padding: '0 6%' }}>
          <span className="hero-eyebrow">Data Protection & Charter</span>
          <h1 style={{ fontFamily: 'var(--logo)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>
            Privacy Policy
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Last updated: August 19, 2026</p>
        </div>
      </section>

      <section style={{ padding: '4rem 6%', maxWidth: 840, margin: '0 auto', color: 'var(--text)', lineHeight: 1.8 }}>
        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>1. Our Privacy Commitment</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          HerGuard is designed to protect women, not harvest data. We collect only the minimum information required to deliver instant emergency SMS dispatches and community map alerts.
        </p>

        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>2. Location Data Isolation</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          Your GPS location is accessed exclusively when you trigger an emergency SOS, start a live Trip Tracker, or view localized danger map points. We do not track your location in the background when features are inactive.
        </p>

        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>3. Data Sharing & Third Parties</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          We never sell, monetize, or disclose personal data to advertising networks or data brokers. Emergency contact information is transmitted strictly to service providers responsible for delivering immediate SMS and emergency dispatches.
        </p>

        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>4. Emergency SOS Token Security</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2.5rem' }}>
          Your registered Emergency SOS token allows rapid alerts without requiring active authentication. Protect your device token and reset it in your account settings if you suspect unauthorized access.
        </p>

        <div style={{ padding: '1.5rem', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>
            Have questions regarding our privacy practices? Reach out to our team at <a href="mailto:privacy@herguard.org" style={{ color: 'var(--primary)', fontWeight: 600 }}>privacy@herguard.org</a>.
          </p>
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
