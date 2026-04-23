import { Link } from 'react-router-dom'

const PRODUCTS = [
  
  {
    badge:    'High Strength',
    title:    'OPC 53 Grade Cement',
    use:      'Structural & High-Load Applications',
    img:      'https://images.unsplash.com/photo-1590496793929-36417d3117de?auto=format&fit=crop&w=700&q=80',
    desc:     'Higher strength grade for RCC work, foundations, columns, beams, and structural applications requiring superior compressive strength.',
    specs: [
      { key: 'Grade',        val: 'OPC 53' },
      { key: 'Strength',     val: '53 N/mm² (28 days)' },
      { key: 'Packaging',    val: '50 kg bags' },
      { key: 'Standard',     val: 'IS 12269:2013' },
    ],
  },
  {
    badge:    'Eco-Friendly',
    title:    'PPC Cement',
    use:      'Mass Concrete & Long-Term Durability',
    img:      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
    desc:     'Portland Pozzolana Cement with improved workability, lower heat of hydration, and enhanced resistance to sulphate attack. Ideal for mass concrete work.',
    specs: [
      { key: 'Type',         val: 'Portland Pozzolana' },
      { key: 'Strength',     val: '33 N/mm² (28 days)' },
      { key: 'Packaging',    val: '50 kg bags' },
      { key: 'Standard',     val: 'IS 1489:2015' },
    ],
  },
  {
    badge:    'Durable',
    title:    'PSC Cement',
    use:      'Marine, Underground & Aggressive Environments',
    img:      'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=700&q=80',
    desc:     'Portland Slag Cement with high resistance to chlorides and sulphates. Suitable for coastal areas, underground structures, sewage treatment, and marine applications.',
    specs: [
      { key: 'Type',         val: 'Portland Slag' },
      { key: 'Strength',     val: '33 N/mm² (28 days)' },
      { key: 'Packaging',    val: '50 kg bags' },
      { key: 'Standard',     val: 'IS 455:2015' },
    ],
  },
  
  
]

export default function Products() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <strong>Products</strong>
          </nav>
          <div className="page-hero__label">Our Product Range</div>
          <h1 className="page-hero__title">
            Quality Cement for<br />Every Construction Need
          </h1>
          <p className="page-hero__desc">
            We supply a comprehensive range of ISI-marked cement grades from reputable
            manufacturers. Whether you are building a house or a highway, we have the
            right cement for your project.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-intro section">
        <div className="container">
          <div className="sec-header sec-header--center">
            <span className="sec-label">Available Products</span>
            <h2 className="sec-title">Our Cement Range</h2>
            <div className="divider divider--center" />
            <p className="sec-desc">
              All products are ISI-marked, grade-certified, and sourced from authorised
              manufacturers. Pricing and availability on request.
            </p>
          </div>

          <div className="products-grid">
            {PRODUCTS.map((p, i) => (
              <div key={i} className="product-card">
                <div className="product-card__img-wrap">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="product-card__img"
                    loading="lazy"
                  />
                  <span className="product-card__badge">{p.badge}</span>
                </div>

                <div className="product-card__body">
                  <h3 className="product-card__title">{p.title}</h3>
                  <div className="product-card__use">{p.use}</div>
                  <p className="product-card__desc">{p.desc}</p>

                  <div className="product-card__specs">
                    {p.specs.map((s, j) => (
                      <div key={j} className="product-card__spec">
                        <span>{s.key}</span>
                        <span>{s.val}</span>
                      </div>
                    ))}
                  </div>

                  <div className="product-card__actions">
                    <Link to="/contact" className="btn btn-gold">
                      Get Pricing
                    </Link>
                    <a href="tel:9640035035" className="btn btn-outline-dark">
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Brochure CTA */}
      <section className="products-cta">
        <div className="container">
          <span className="sec-label">Resources</span>
          <h2 className="sec-title" style={{ color: 'var(--white)' }}>
            Need More Details?
          </h2>
          <p className="sec-desc" style={{ color: 'rgba(255,255,255,0.65)', margin: '0 auto 36px' }}>
            Contact us directly for detailed product specifications, current pricing,
            bulk order terms, and availability for your specific project.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Request Product Details
            </Link>
            <a
              href="https://wa.me/919640035035?text=Hello%2C%20I%20need%20pricing%20for%20cement."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-white btn-lg"
            >
              WhatsApp for Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Grade guide strip */}
      <section className="section--light section">
        <div className="container">
          <div className="sec-header sec-header--center">
            <span className="sec-label">Cement Grade Guide</span>
            <h2 className="sec-title">Which Grade Do You Need?</h2>
            <div className="divider divider--center" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
            {[
              { grade: 'OPC 43',  best: 'Plastering, flooring, general masonry, non-structural work' },
              { grade: 'OPC 53',  best: 'Columns, beams, RCC slabs, foundations, high-rise buildings' },
              { grade: 'PPC',     best: 'Mass concrete, dam works, large pours, eco-sensitive projects' },
              { grade: 'PSC',     best: 'Coastal structures, underground works, sewage, marine projects' },
            ].map((g, i) => (
              <div key={i} style={{ background: 'var(--white)', borderRadius: 'var(--r-lg)', padding: '24px 22px', border: '1px solid var(--border)', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--ff-head)', fontSize: '20px', fontWeight: 900, color: 'var(--gold)', marginBottom: '8px' }}>{g.grade}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.65 }}>{g.best}</div>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: 'var(--text-muted)' }}>
            Not sure which grade is right for your project?{' '}
            <a href="tel:9640035035" style={{ color: 'var(--blue)', fontWeight: 600 }}>Call us</a> for expert guidance.
          </p>
        </div>
      </section>
    </>
  )
}
