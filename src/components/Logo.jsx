export default function Logo({ variant = 'light' }) {
  const isLight = variant === 'light'
  const textColor = isLight ? '#FFFFFF' : '#1E2D3D'
  const subColor = isLight ? 'rgba(255,255,255,0.55)' : '#8892A0'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
      {/* Icon: Three pillars representing strength and foundation */}
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Base platform */}
        <rect x="2" y="38" width="40" height="4" rx="2" fill="#F0A500" />
        {/* Left pillar */}
        <rect x="4" y="22" width="10" height="16" rx="2" fill="#F0A500" opacity="0.8" />
        {/* Center pillar (tallest) */}
        <rect x="17" y="10" width="10" height="28" rx="2" fill="#F0A500" />
        {/* Right pillar */}
        <rect x="30" y="27" width="10" height="11" rx="2" fill="#F0A500" opacity="0.7" />
        {/* Triangle accent on center pillar */}
        <polygon points="22,2 17,10 27,10" fill="#FFD060" />
      </svg>

      <div style={{ lineHeight: 1 }}>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 900,
          fontSize: '15px',
          letterSpacing: '1px',
          color: textColor,
          textTransform: 'uppercase',
          lineHeight: 1.15,
          whiteSpace: 'nowrap',
        }}>
          Sri Tirumala{' '}
          <span style={{ color: '#F0A500' }}>Traders</span>
        </div>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 500,
          fontSize: '9px',
          letterSpacing: '2.5px',
          textTransform: 'uppercase',
          color: subColor,
          marginTop: '4px',
          whiteSpace: 'nowrap',
        }}>
          Cement Suppliers &amp; Distributors
        </div>
      </div>
    </div>
  )
}
