import { Link } from 'react-router-dom';
import PublicNav from '../components/common/PublicNav';
import '../styles/landing.css';

export default function TermsPage() {
  return (
    <div className="landing-container">
      <PublicNav />

      <section style={{ padding: '6rem 6% 3rem', background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: '0.5rem' }}>
            Legal Framework
          </span>
          <h1 style={{ fontFamily: 'var(--logo)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>
            Terms of Service
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Last updated: August 19, 2026</p>
        </div>
      </section>

      <section style={{ padding: '4rem 6%', maxWidth: 800, margin: '0 auto', color: 'var(--text)', lineHeight: 1.8 }}>
        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>1. Acceptance of Terms</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          By creating an account or utilizing the HerGuard safety platform, you agree to comply with these Terms of Service. HerGuard provides software tools designed to assist in personal safety and emergency awareness.
        </p>

        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>2. Emergency Services Disclaimer</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          HerGuard supplements emergency notifications to designated contacts but is not a substitute for direct dialing of official emergency helplines (1091, 100, 112). In life-threatening emergencies, always dial official authorities directly whenever possible.
        </p>

        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>3. Community Incident Guidelines</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
          Incident reports submitted to the Danger Map must be accurate and submitted in good faith. False reporting or intentional misuse of the community warning system will result in immediate account suspension.
        </p>

        <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '1rem' }}>4. Service Availability</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '2.5rem' }}>
          While HerGuard strives for 99.9% uptime, transmission of SMS and location data depends on cellular network coverage and device hardware capability.
        </p>
      </section>

      <footer className="site-footer">
        <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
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
