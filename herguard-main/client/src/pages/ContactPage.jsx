import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PublicNav from '../components/common/PublicNav';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import '../styles/landing.css';

const Icons = {
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="landing">
      <PublicNav />

      {/* Hero Header */}
      <section style={{ paddingTop: '8.5rem', paddingBottom: '3.5rem', background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div style={{ maxWidth: 840, margin: '0 auto', padding: '0 6%' }}>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="hero-eyebrow">
            We're Here For You
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontFamily: 'var(--logo)', fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.15, marginBottom: '1rem' }}>
            Contact & Support
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 600, margin: '0 auto' }}>
            Have a question, feedback, or security inquiry? Get in touch with our team.
          </motion.p>
        </div>
      </section>

      {/* Main Grid */}
      <section style={{ padding: '4rem 6%', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem' }}>
          
          {/* Contact Form */}
          <div style={{ padding: '2.5rem', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: '12px' }}>
            <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1.5rem' }}>
              Send Us a Message
            </h2>

            {submitted ? (
              <div style={{ padding: '2rem', background: 'var(--bg-muted)', border: '1px solid var(--border)', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>✓</div>
                <h3 style={{ fontFamily: 'var(--logo)', color: 'var(--primary)', marginBottom: '0.5rem' }}>Message Received</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: 0 }}>
                  Thank you for reaching out. Our team will review your message and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <Input
                  label="Your Name"
                  required
                  placeholder="Priya Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <Input
                  label="Email Address"
                  type="email"
                  required
                  placeholder="priya@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.35rem', color: 'var(--text)' }}>
                    Message
                  </label>
                  <textarea
                    required
                    rows="5"
                    placeholder="How can we help you?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.8rem 1rem',
                      border: '1.5px solid var(--border)',
                      borderRadius: 'var(--radius-sm)',
                      outline: 'none',
                      fontSize: '0.95rem',
                      fontFamily: 'inherit',
                      background: '#fff'
                    }}
                  />
                </div>
                <Button type="submit" className="btn-primary" style={{ padding: '0.8rem', marginTop: '0.5rem' }}>
                  Send Message →
                </Button>
              </form>
            )}
          </div>

          {/* Direct Helplines Box */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ padding: '2rem', background: 'var(--primary)', color: '#fff', borderRadius: '12px' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fbbf24', display: 'block', marginBottom: '0.5rem' }}>
                Immediate Assistance
              </span>
              <h3 style={{ fontFamily: 'var(--logo)', fontSize: '1.4rem', fontWeight: 800, marginBottom: '1rem' }}>
                Emergency Helplines
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a href="tel:1091" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Women Helpline</span>
                  <span>1091</span>
                </a>
                <a href="tel:100" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Police Emergency</span>
                  <span>100</span>
                </a>
                <a href="tel:102" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Ambulance</span>
                  <span>102</span>
                </a>
                <a href="tel:112" style={{ color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: '1.1rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>National Emergency</span>
                  <span>112</span>
                </a>
              </div>
            </div>

            <div style={{ padding: '2rem', background: 'var(--bg-alt)', border: '1px solid var(--border)', borderRadius: '12px' }}>
              <h4 style={{ fontFamily: 'var(--logo)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '0.75rem' }}>
                Official Enquiries
              </h4>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                For partnership, media, or organization inquiries:
              </p>
              <a href="mailto:support@herguard.org" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.95rem' }}>
                support@herguard.org
              </a>
            </div>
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
