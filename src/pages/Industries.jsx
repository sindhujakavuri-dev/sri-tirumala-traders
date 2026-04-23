import { Link } from 'react-router-dom'

const INDUSTRIES = [
  {
    title: 'Residential Construction',
    desc:  'From single-floor houses to multi-storey apartment buildings, we supply the right grade of cement to support every stage of residential construction — foundation, columns, slabs, plastering, and finishing.',
    img:   '/images/residential-construction.jpeg',
    cases: ['Individual house builds', 'Apartment complexes', 'Villa and gated community projects', 'Extensions and renovations', 'Foundation and structural work'],
  },
  {
    title: 'Commercial Construction',
    desc:  'Commercial construction demands dependable supply at scale. We serve developers, PMC firms, and builders handling office buildings, retail spaces, multiplexes, and multi-storey commercial towers.',
    img:   '/images/apartment-construction.jpg',
    cases: ['Office buildings and tech parks', 'Retail centres and malls', 'Hotels and hospitality projects', 'Mixed-use commercial developments', 'Showrooms and warehouses'],
    reverse: true,
  },
  {
    title: 'Roads Construction',
    desc:  'Road construction require consistent, high-volume cement supply. We work with civil contractors and government project teams to ensure uninterrupted supply throughout the project lifecycle.',
    img:   'images/road-construction.jpg',
    cases: ['Road base and surface construction','Culverts and drainage work', 'Highway development projects'],
  },
]

export default function Industries() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <strong>Industries</strong>
          </nav>
          <div className="page-hero__label">Industries We Serve</div>
          <h1 className="page-hero__title">
            Cement Supply Across<br />Every Construction Sector
          </h1>
          <p className="page-hero__desc">
            From a single home to major infrastructure — we supply quality cement for
            every type of construction project, backed by reliable logistics and
            committed service.
          </p>
        </div>
      </section>

      {/* Industries Detail */}
      <section className="ind-detail section">
        <div className="container">
          <div className="ind-detail__list">
            {INDUSTRIES.map((item, i) => (
              <div
                key={i}
                className={`ind-detail__item${item.reverse ? ' ind-detail__item--reverse' : ''}`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="ind-detail__img"
                  loading="lazy"
                />
                <div>
                  <span className="sec-label">Industry {String(i + 1).padStart(2, '0')}</span>
                  <h2 className="sec-title" style={{ fontSize: 'clamp(22px,3.5vw,32px)' }}>{item.title}</h2>
                  <div className="divider" />
                  <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '20px' }}>
                    {item.desc}
                  </p>
                  <div className="ind-detail__use-cases">
                    {item.cases.map((c, j) => (
                      <div key={j} className="ind-detail__use-case">{c}</div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <Link to="/contact" className="btn btn-gold btn-sm">
                      Get a Quote
                    </Link>
                    <a href="tel:9640035035" className="btn btn-outline-dark btn-sm">
                      Discuss Requirements
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section style={{ background: 'var(--primary)', padding: '72px 0', textAlign: 'center' }}>
        <div className="container">
          <span className="sec-label">Get Started</span>
          <h2 className="sec-title sec-title--white">
            Tell Us About Your Project
          </h2>
          <div className="divider divider--center" />
          <p className="sec-desc sec-desc--white" style={{ margin: '0 auto 36px' }}>
            Whatever type of construction you are working on, we have the cement,
            the stock, and the reliability to keep your project moving.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold btn-lg">Request a Quote</Link>
            <a href="tel:9640035035" className="btn btn-outline-white btn-lg">Call 96400 35035</a>
          </div>
        </div>
      </section>
    </>
  )
}
