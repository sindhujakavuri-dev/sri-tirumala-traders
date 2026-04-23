import { Link } from 'react-router-dom'

const HIGHLIGHTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    title: 'Verified Quality',
    desc: 'ISI-marked, grade-certified cement',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'On-Time Delivery',
    desc: 'Scheduled dispatch, zero delays',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Trusted by Builders',
    desc: 'Contractors & dealers across Tenali',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Ready Stock',
    desc: 'Maintained inventory for urgent needs',
  },
]

export default function QuickIntro() {
  return (
    <section className="intro">
      <div className="container">
        <div className="intro__grid">

          {/* Image side */}
          <div className="intro__img-wrap">
            <img
              src="/images/construction-building.jpg"
              alt="Cement warehouse – Sri Tirumala Traders supply yard"
              className="intro__img"
              loading="lazy"
            />
            <div className="intro__badge-box">
              <div className="number">20+</div>
              <div className="label">Years of trusted<br />cement supply</div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <span className="sec-label">About Sri Tirumala Traders</span>
            <h2 className="sec-title">
              Tenali's Dependable<br />Cement Supplier
            </h2>
            <div className="divider" />
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '16px' }}>
              Sri Tirumala Traders has been a reliable cement supplier and distributor
              in Tenali for over a decade. We supply quality cement to builders,
              contractors, dealers, and individuals across residential, commercial,
              and infrastructure projects.
            </p>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '32px' }}>
              Our strength lies in consistent stock availability, competitive pricing,
              and a genuine commitment to serving construction needs on time — every time.
            </p>

            <div className="intro__highlights">
              {HIGHLIGHTS.map((h, i) => (
                <div key={i} className="intro__hl">
                  <div className="intro__hl-icon">{h.icon}</div>
                  <div className="intro__hl-text">
                    <strong>{h.title}</strong>
                    <span>{h.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '14px', marginTop: '36px', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-gold">
                Learn About Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>
              <a href="tel:9640035035" className="btn btn-outline-dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
