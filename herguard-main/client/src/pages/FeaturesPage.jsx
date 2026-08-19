import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PublicNav from '../components/common/PublicNav';
import Button from '../components/common/Button';
import '../styles/landing.css';

const Icons = {
  Sos: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>
    </svg>
  ),
  Map: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
      <line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>
    </svg>
  ),
  Route: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>
    </svg>
  ),
  Tracker: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"/><circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Contacts: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Report: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>
    </svg>
  ),
  Phone: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
};

const featureList = [
  {
    id: 'sos',
    icon: <Icons.Sos />,
    tag: 'Critical Emergency System',
    title: 'One-Tap SOS Alert',
    desc: 'Dispatches instant automated SMS messages with your live GPS location to all 5 trusted contacts simultaneously in under 3 seconds. Works seamlessly without needing to unlock your device or navigate app menus.',
    specs: ['< 3 Second Dispatch Speed', 'Automated SMS Dispatches', 'Live GPS Pinpoint', 'No Unlock Required'],
    link: '/dashboard/sos',
    btnText: 'Test Emergency SOS'
  },
  {
    id: 'danger-map',
    icon: <Icons.Map />,
    tag: 'Community Intelligence',
    title: 'Interactive Danger & Incident Map',
    desc: 'Provides a live, community-updated safety map highlighting hazards, suspicious activity, and recent reports. Helps you evaluate surroundings before stepping into high-risk areas.',
    specs: ['Real-Time Incident Sync', 'Risk Heatmaps', 'Community Verified Reports', 'Location Privacy Shield'],
    link: '/dashboard/danger-map',
    btnText: 'Open Danger Map'
  },
  {
    id: 'safe-route',
    icon: <Icons.Route />,
    tag: 'Smart Navigation',
    title: 'Safe Route Planner',
    desc: 'Generates intelligent walking and transit travel paths that actively bypass poorly lit streets, isolated alleys, and recent incident hotspots.',
    specs: ['Hazard Avoidance Engine', 'Illumination Awareness', 'Alternative Safe Corridors', 'Turn-by-Turn Guidance'],
    link: '/dashboard/safe-route',
    btnText: 'Plan Safe Route'
  },
  {
    id: 'trip-tracker',
    icon: <Icons.Tracker />,
    tag: 'Live Sharing',
    title: 'Journey & Check-In Tracker',
    desc: 'Share your live movement with trusted contacts during night commutes or solo travels. Automated check-in prompts ensure guardians are alerted if you deviate or fail to respond.',
    specs: ['Guardian Live Sharing', 'Automated Check-Ins', 'ETA Deviation Detection', 'Auto-SOS Trigger'],
    link: '/dashboard/trip-tracker',
    btnText: 'Start Trip Tracker'
  },
  {
    id: 'contacts',
    icon: <Icons.Contacts />,
    tag: 'Trusted Guardian Network',
    title: 'Emergency Contacts Management',
    desc: 'Set up to 5 primary guardians who receive priority SMS notifications and instant map links the moment an emergency SOS is triggered.',
    specs: ['Up to 5 Emergency Guardians', 'Direct Phone Call Dialing', 'Relationship Tagging', 'Encrypted Storage'],
    link: '/dashboard/contacts',
    btnText: 'Manage Contacts'
  },
  {
    id: 'report',
    icon: <Icons.Report />,
    tag: 'Crowdsourced Safety',
    title: 'Community Incident Reporting',
    desc: 'Report unsafe areas, harassment, or lighting failures to keep fellow women informed. Every report contributes to safer navigation for your whole community.',
    specs: ['Anonymous Submission Option', 'Category Tagging', 'Instant Map Sync', 'Zero Data Selling'],
    link: '/dashboard/report',
    btnText: 'File a Report'
  }
];

export default function FeaturesPage() {
  return (
    <div className="landing">
      <PublicNav />

      {/* Hero Header */}
      <section style={{ paddingTop: '8.5rem', paddingBottom: '4.5rem', background: 'var(--bg-alt)', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <div style={{ maxWidth: 840, margin: '0 auto', padding: '0 6%' }}>
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="hero-eyebrow">
            Core Safety Architecture
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ fontFamily: 'var(--logo)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', fontWeight: 800, color: 'var(--primary)', lineHeight: 1.12, marginBottom: '1.25rem' }}>
            Built for the moments<br />that matter most.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ color: 'var(--muted)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 620, margin: '0 auto 2rem' }}>
            HerGuard combines instant emergency dispatches, intelligent navigation, and community-driven hazard alerts into one unified platform.
          </motion.p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup"><Button className="btn-primary" style={{ padding: '0.8rem 2rem' }}>Create Free Account →</Button></Link>
            <Link to="/login"><Button variant="outline" style={{ padding: '0.8rem 2rem' }}>Sign In</Button></Link>
          </div>
        </div>
      </section>

      {/* Feature Items List */}
      <section style={{ padding: '5rem 6%', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {featureList.map((item, index) => (
            <motion.div
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{
                display: 'grid',
                gridTemplateColumns: index % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr',
                gap: '2.5rem',
                alignItems: 'center',
                padding: '3rem',
                background: 'var(--bg-alt)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <div style={{ order: index % 2 === 0 ? 1 : 2 }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: '0.6rem' }}>
                  {item.tag}
                </span>
                <h2 style={{ fontFamily: 'var(--logo)', fontSize: '1.85rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem', lineHeight: 1.2 }}>
                  {item.title}
                </h2>
                <p style={{ color: 'var(--muted)', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: '1.75rem' }}>
                  {item.desc}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
                  {item.specs.map(spec => (
                    <div key={spec} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text)' }}>
                      <span style={{ color: 'var(--primary)', fontWeight: 900 }}>✓</span> {spec}
                    </div>
                  ))}
                </div>

                <Link to={item.link}>
                  <Button className="btn-primary" style={{ padding: '0.65rem 1.4rem', fontSize: '0.85rem' }}>
                    {item.btnText} →
                  </Button>
                </Link>
              </div>

              <div style={{
                order: index % 2 === 0 ? 2 : 1,
                background: index === 0 ? 'var(--sos)' : index % 2 === 0 ? 'var(--accent)' : 'var(--primary)',
                color: '#fff',
                padding: '3.5rem 2rem',
                borderRadius: '12px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                minHeight: 260
              }}>
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.icon}
                </div>
                <div style={{ fontFamily: 'var(--logo)', fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.05em' }}>
                  {item.title}
                </div>
              </div>
            </motion.div>
          ))}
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
