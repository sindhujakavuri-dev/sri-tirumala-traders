import { Link } from 'react-router-dom'

const INDUSTRIES = [
  {
    title: 'Residential Construction',
    desc: 'Individual house building requiring consistent supply throughout the project.',
    img:  '/images/residential-construction.jpeg',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: 'Apartment Construction',
    desc: 'Apartments, office complexes, retail spaces and multi-storey commercial developments.',
    img:  '/images/apartment-construction.jpg',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="8" y2="6.01" />
        <line x1="12" y1="6" x2="12" y2="6.01" />
        <line x1="16" y1="6" x2="16" y2="6.01" />
        <line x1="8" y1="10" x2="8" y2="10.01" />
        <line x1="12" y1="10" x2="12" y2="10.01" />
        <line x1="16" y1="10" x2="16" y2="10.01" />
        <line x1="8" y1="14" x2="8" y2="14.01" />
        <line x1="12" y1="14" x2="12" y2="14.01" />
        <line x1="16" y1="14" x2="16" y2="14.01" />
      </svg>
    ),
  },
  {
    title: 'Road Construction',
    desc: 'Infrastructure cement supply for road construction projects.',
    img:  'images/road-construction.jpg',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M8 12v4" />
        <path d="M16 12v4" />
        <path d="M6 8l2 4 4-8 4 8 2-4" />
      </svg>
    ),
  },
]

export default function IndustriesSection() {
  return (
    <section className="ind-sec section">
      <div className="container">
        <div className="sec-header sec-header--center">
          <span className="sec-label">Industries We Serve</span>
          <h2 className="sec-title">Built for Every Kind of Construction</h2>
          <div className="divider divider--center" />
          <p className="sec-desc">
            From a single house build to large-scale infrastructure — we supply the
            right cement for every project, at any scale.
          </p>
        </div>

        <div className="ind-sec__grid">
          {INDUSTRIES.map((item, i) => (
            <div key={i} className="ind-sec__card">
              <img
                src={item.img}
                alt={item.title}
                className="ind-sec__card-img"
                loading="lazy"
              />
              <div className="ind-sec__card-overlay" />
              <div className="ind-sec__card-body">
                <div className="ind-sec__card-icon">{item.icon}</div>
                <h3 className="ind-sec__card-title">{item.title}</h3>
                <p className="ind-sec__card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-40" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" className="btn btn-gold">
            Request a Quote
          </Link>
          <Link to="/industries" className="btn btn-outline-dark">
            Explore Industries
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
