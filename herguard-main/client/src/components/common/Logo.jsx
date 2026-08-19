export default function Logo({ size = 'medium', className = '' }) {
  const iconSize = size === 'small' ? 30 : size === 'large' ? 44 : 36;
  const svgSize = size === 'small' ? 17 : size === 'large' ? 24 : 20;
  const fontSize = size === 'small' ? '1.25rem' : size === 'large' ? '1.75rem' : '1.5rem';

  return (
    <div
      className={`brand-logo-wrapper ${className}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', flexShrink: 0 }}
    >
      {/* Icon Badge */}
      <div style={{
        width: iconSize,
        height: iconSize,
        flexShrink: 0,
        background: '#14532d',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11" r="3" fill="#fbbf24" />
        </svg>
      </div>

      {/* Wordmark */}
      <span style={{
        fontFamily: 'var(--logo)',
        fontSize,
        fontWeight: 800,
        color: '#14532d',
        letterSpacing: '-0.025em',
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}>
        HerGuard
      </span>
    </div>
  );
}
