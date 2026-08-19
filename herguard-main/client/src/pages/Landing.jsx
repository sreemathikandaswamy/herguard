import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import PublicNav from '../components/common/PublicNav';
import '../styles/landing.css';

const Icons = {
  Sos: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  Map: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
      <line x1="8" y1="2" x2="8" y2="18"/>
      <line x1="16" y1="6" x2="16" y2="22"/>
    </svg>
  ),
  Route: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="19" r="3"/>
      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>
      <circle cx="18" cy="5" r="3"/>
    </svg>
  ),
  Tracker: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Contacts: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 1 0-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Report: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
    </svg>
  ),
  Shield: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Lock: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
  Zap: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] },
});

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function Landing() {
  return (
    <div className="landing">

      {/* ── NAVBAR ── */}
      <PublicNav />

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-shape hero-bg-shape-1" />
        <div className="hero-bg-shape hero-bg-shape-2" />

        <motion.p className="hero-eyebrow" {...fadeUp(0)}>Free · Secure · Always On</motion.p>
        <motion.h1 {...fadeUp(0.1)}>Stay safe,<br /><em>stay fearless</em></motion.h1>
        <motion.p className="hero-sub" {...fadeUp(0.2)}>
          HerGuard puts an emergency alert, a danger map, and a safe route planner
          right in your pocket — ready the moment it matters most.
        </motion.p>
        <motion.div className="hero-btns" {...fadeUp(0.3)}>
          <Link to="/signup"><Button>Get Started — it's free</Button></Link>
          <Link to="/login"><Button variant="outline">Sign In</Button></Link>
        </motion.div>
        <div className="hero-scroll-hint"><span>↓</span><span>Scroll</span></div>
      </section>

      {/* ── MARQUEE TICKER ── */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {[
            '⚡ SOS Alert in < 3s',
            '🗺️ Live Danger Map',
            '🛡️ Safe Route Planner',
            '📍 Trip Tracker',
            '📞 5 Emergency Contacts',
            '🔒 End-to-End Encrypted',
            '✅ 100% Free',
            '📡 24/7 Always On',
            '⚡ SOS Alert in < 3s',
            '🗺️ Live Danger Map',
            '🛡️ Safe Route Planner',
            '📍 Trip Tracker',
            '📞 5 Emergency Contacts',
            '🔒 End-to-End Encrypted',
            '✅ 100% Free',
            '📡 24/7 Always On',
          ].map((item, i) => (
            <span key={i} className="ticker-item">{item}</span>
          ))}
        </div>
      </div>

      {/* ── FEATURES — Sticky Showcase Grid ── */}
      <section className="features-section" id="features">
        <div className="features-layout">
          
          {/* Sticky Sidebar */}
          <div className="features-sidebar">
            <motion.div {...inView()}>
              <div className="features-sidebar-tag">Proven Safety Tools</div>
              <h2>Built around the moments that matter.</h2>
              <p>Designed to eliminate delay, friction, and confusion during high-stress situations. Every millisecond counts.</p>

              <div className="features-metrics-box">
                <div className="metric-row">
                  <span>Emergency Speed</span>
                  <strong>&lt; 3 Seconds</strong>
                </div>
                <div className="metric-row">
                  <span>Privacy Standard</span>
                  <strong>End-to-End Encrypted</strong>
                </div>
                <div className="metric-row">
                  <span>Community Reports</span>
                  <strong>Live Map Sync</strong>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Showcase Cards Grid */}
          <div className="showcase-grid">
            
            {/* Feature 1: One-Tap SOS (Full Width) */}
            <Link to="/dashboard/sos" className="showcase-card span-full">
              <div className="showcase-card-header">
                <div className="showcase-icon-box"><Icons.Sos /></div>
                <span className="showcase-badge sos-badge">Critical Alert · &lt; 3s</span>
              </div>
              <h3>One-Tap SOS Alert</h3>
              <p>Dispatches instant SMS emergency notifications with your live GPS location to all 5 trusted contacts simultaneously.</p>
              <div className="showcase-footer">
                <span>Trigger Emergency Alert</span>
                <span className="showcase-link-arrow">→</span>
              </div>
            </Link>

            {/* Feature 2: Danger Map */}
            <Link to="/dashboard/danger-map" className="showcase-card">
              <div className="showcase-card-header">
                <div className="showcase-icon-box"><Icons.Map /></div>
                <span className="showcase-badge">Live Incidents</span>
              </div>
              <h3>Danger Map</h3>
              <p>Interactive real-time map displaying community-reported safety hazards and active incidents near you.</p>
              <div className="showcase-footer">
                <span>View Live Map</span>
                <span className="showcase-link-arrow">→</span>
              </div>
            </Link>

            {/* Feature 3: Safe Route */}
            <Link to="/dashboard/safe-route" className="showcase-card">
              <div className="showcase-card-header">
                <div className="showcase-icon-box"><Icons.Route /></div>
                <span className="showcase-badge">Navigation</span>
              </div>
              <h3>Safe Route Planner</h3>
              <p>Smart routing engine that calculates travel paths avoiding high-risk or poorly lit community areas.</p>
              <div className="showcase-footer">
                <span>Plan Route</span>
                <span className="showcase-link-arrow">→</span>
              </div>
            </Link>

            {/* Feature 4: Trip Tracker */}
            <Link to="/dashboard/trip-tracker" className="showcase-card">
              <div className="showcase-card-header">
                <div className="showcase-icon-box"><Icons.Tracker /></div>
                <span className="showcase-badge">Live Sharing</span>
              </div>
              <h3>Trip Tracker</h3>
              <p>Share your live journey progress with automated safety check-in prompts until you arrive safely.</p>
              <div className="showcase-footer">
                <span>Start Tracking</span>
                <span className="showcase-link-arrow">→</span>
              </div>
            </Link>

            {/* Feature 5: Emergency Contacts */}
            <Link to="/dashboard/contacts" className="showcase-card">
              <div className="showcase-card-header">
                <div className="showcase-icon-box"><Icons.Contacts /></div>
                <span className="showcase-badge">Network</span>
              </div>
              <h3>Emergency Contacts</h3>
              <p>Set up to 5 trusted guardians who will receive immediate automated SMS alerts during an emergency.</p>
              <div className="showcase-footer">
                <span>Manage Contacts</span>
                <span className="showcase-link-arrow">→</span>
              </div>
            </Link>

            {/* Feature 6: Report Incidents */}
            <Link to="/dashboard/report" className="showcase-card span-full" style={{ background: 'var(--bg-alt)', color: 'var(--text)', borderColor: 'var(--border)' }}>
              <div className="showcase-card-header">
                <div className="showcase-icon-box" style={{ background: 'var(--accent-soft)', color: 'var(--accent-hover)' }}><Icons.Report /></div>
                <span className="showcase-badge">Crowdsourced</span>
              </div>
              <h3 style={{ color: 'var(--text)' }}>Report Community Incidents</h3>
              <p style={{ color: 'var(--muted)' }}>Report unsafe areas, suspicious activities, or poor lighting to keep fellow women informed and protected.</p>
              <div className="showcase-footer" style={{ color: 'var(--accent-hover)' }}>
                <span>File a Report</span>
                <span className="showcase-link-arrow">→</span>
              </div>
            </Link>

          </div>

        </div>
      </section>

      {/* ── MISSION — Alternating Strips ── */}
      <section id="mission">

        {/* Strip 1 */}
        <div className="mission-strip">
          <div className="mission-text-panel">
            <motion.div {...inView()}>
              <div className="mission-eyebrow">Why HerGuard exists</div>
              <h2>An emergency should never require 5 taps.</h2>
              <p>
                Most safety apps are built by people who have never felt unsafe. HerGuard was
                built around a single insight: in a real emergency, your hands shake.
                One tap is all you should need.
              </p>
              <div className="mission-tags">
                <span className="mission-tag">3-Second SOS</span>
                <span className="mission-tag">Live GPS</span>
                <span className="mission-tag">Instant Alerts</span>
              </div>
            </motion.div>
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
            <motion.div {...inView()}>
              <div className="mission-eyebrow">Community Intelligence</div>
              <h2>Know what is ahead of you, not behind.</h2>
              <p>
                HerGuard's danger map is powered by real reports from real people.
                Every incident you report makes the entire community safer — and the map
                is updated in real time, so the information is always current.
              </p>
              <div className="mission-tags">
                <span className="mission-tag">Live Map</span>
                <span className="mission-tag">Community Reports</span>
                <span className="mission-tag">Real-Time Updates</span>
              </div>
            </motion.div>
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
            <motion.div {...inView()}>
              <div className="mission-eyebrow">Privacy & Trust</div>
              <h2>We see nothing we don't need to.</h2>
              <p>
                Your location is shared only when you activate it. Your data is encrypted
                end-to-end. We do not sell data, run ads, or share your information with
                third parties — ever.
              </p>
              <div className="mission-tags">
                <span className="mission-tag">Encrypted</span>
                <span className="mission-tag">No Ads</span>
                <span className="mission-tag">Privacy First</span>
              </div>
            </motion.div>
          </div>
          <div className="mission-visual-panel red">
            <div className="mission-visual-content">
              <div className="mission-visual-icon"><Icons.Shield /></div>
              <span className="mission-visual-title">END-TO-END SECURE</span>
            </div>
          </div>
        </div>

      </section>

      {/* ── EMERGENCY NUMBERS ── */}
      <section className="emergency-section" id="emergency">
        <div className="emergency-header">
          <div>
            <div className="emergency-label">India Emergency Numbers</div>
            <h2 className="emergency-title">Know them.<br />Save them.</h2>
          </div>
          <p className="emergency-note">Tap any card to call directly. HerGuard can also dial these automatically from within the app.</p>
        </div>

        <div className="emergency-cards">
          {[
            { n: '1091', l: 'Women Helpline' },
            { n: '100',  l: 'Police' },
            { n: '102',  l: 'Ambulance' },
            { n: '112',  l: 'National Emergency' },
          ].map((s, i) => (
            <motion.a
              key={s.l}
              href={`tel:${s.n}`}
              className="emergency-card"
              {...inView(i * 0.08)}
            >
              <div className="emergency-number">{s.n}</div>
              <div className="emergency-name">{s.l}</div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ── CTA — Bold Split ── */}
      <div className="cta-section">
        <div className="cta-left">
          <motion.div {...inView()}>
            <h2>Ready when<br />you need it.</h2>
            <p>
              Create your account in 30 seconds. Add your emergency contacts.
              HerGuard is ready — and always will be.
            </p>
            <Link to="/signup"><Button style={{ background: '#fff', color: 'var(--primary)', fontWeight: 700 }}>
              Create Free Account →
            </Button></Link>
          </motion.div>
        </div>
        <div className="cta-right">
          <div className="cta-right-label">Getting started</div>
          <div className="cta-steps">
            {[
              { n: '1', t: 'Create your account', s: 'Email, name, and a password — done in 30 seconds.' },
              { n: '2', t: 'Add emergency contacts', s: 'Up to 5 trusted people who get your SOS alert.' },
              { n: '3', t: 'Set your SOS token', s: 'A single code that lets you trigger alerts without logging in.' },
              { n: '4', t: "You're ready.", s: 'HerGuard runs in the background, ready when you need it.' },
            ].map(step => (
              <div key={step.n} className="cta-step">
                <div className="cta-step-num">{step.n}</div>
                <div className="cta-step-text">
                  <strong>{step.t}</strong>
                  <span>{step.s}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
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