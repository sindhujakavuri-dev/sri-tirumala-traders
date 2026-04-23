import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <strong>About Us</strong>
          </nav>
          <div className="page-hero__label">About Sri Tirumala Traders</div>
          <h1 className="page-hero__title">
            Tenali's Trusted Cement<br />Supplier Since Establishment
          </h1>
          <p className="page-hero__desc">
            Built on the foundations of quality, reliability, and genuine service —
            Sri Tirumala Traders has been a dependable cement supply partner for
            builders, contractors, and homeowners across Tenali and Andhra Pradesh.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="about-overview">
        <div className="container">
          <div className="about-overview__grid">
            <div>
              <span className="sec-label">Our Story</span>
              <h2 className="sec-title">
                More Than a Supplier —<br />A Supply Partner
              </h2>
              <div className="divider" />
              <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.85, marginBottom: '18px' }}>
                Sri Tirumala Traders was established in Tenali with a simple but strong
                purpose: to be a cement supplier that construction professionals could
                genuinely rely on. Over the years, we have grown our operations,
                expanded our product range, and strengthened our logistics network —
                but our core commitment has remained the same.
              </p>
              <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.85, marginBottom: '18px' }}>
                We supply cement to residential homebuilders, civil contractors, real
                estate developers, industrial project teams, and infrastructure
                contractors. Each order we fulfill — whether it is ten bags for a
                small build or hundreds of metric tons for a large project — is handled
                with the same level of care and responsibility.
              </p>
              <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.85, marginBottom: '36px' }}>
                Based in Ramalingeswara Pet, Tenali, we serve customers across the
                Guntur district and surrounding areas with consistent stock, honest
                pricing, and dependable delivery.
              </p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-gold">Get a Quote</Link>
                <a href="tel:9640035035" className="btn btn-outline-dark">Call Us Now</a>
              </div>
            </div>
            <img
              src="/images/construction-building.jpg"
              alt="Construction site supplied by Sri Tirumala Traders"
              className="about-overview__img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="mvv section">
        <div className="container">
          <div className="sec-header sec-header--center">
            <span className="sec-label">What Drives Us</span>
            <h2 className="sec-title sec-title--white">Mission, Vision & Values</h2>
            <div className="divider divider--center" />
          </div>

          <div className="mvv__grid">
            <div className="mvv__card">
              <div className="mvv__icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="3" />
                  <line x1="12" y1="2" x2="12" y2="5" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="5" y2="12" />
                  <line x1="19" y1="12" x2="22" y2="12" />
                </svg>
              </div>
              <h3 className="mvv__card-title">Our Mission</h3>
              <p className="mvv__card-text">
                To be the most reliable cement supplier in Tenali — delivering quality
                cement, consistent supply, and honest service that helps our customers
                build with confidence. We are here to make sure construction projects
                are never delayed because of cement availability.
              </p>
            </div>

            <div className="mvv__card">
              <div className="mvv__icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="mvv__card-title">Our Vision</h3>
              <p className="mvv__card-text">
                To be the leading cement distributor in Andhra Pradesh known for supply
                reliability, product quality, and long-term customer trust. We aim to
                grow alongside the region's construction industry by continuously
                improving our supply capability and service standards.
              </p>
            </div>

            <div className="mvv__card">
              <div className="mvv__icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3 className="mvv__card-title">Our Values</h3>
              <p className="mvv__card-text">
                Reliability in every delivery. Honesty in every transaction. Quality
                in every bag we supply. Respect for every customer's time and budget.
                These are not just words for us — they are the standards we hold
                ourselves to every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Supply Capability */}
      <section className="section">
        <div className="container">
          <div className="sec-header sec-header--center">
            <span className="sec-label">Supply Capability</span>
            <h2 className="sec-title">What We Can Do for You</h2>
            <div className="divider divider--center" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' }}>
            {[
              { title: 'Bulk Orders',        desc: 'We supply from 10 bags to hundreds of metric tons. Regular bulk orders for ongoing projects are our specialty.' },
              { title: 'Phased Delivery',    desc: "Construction doesn't happen all at once. We coordinate phased cement delivery that aligns with your build schedule." },
              { title: 'Quick Turnaround',   desc: 'Ready stock means faster fulfillment. Most orders within Tenali are dispatched on the same or next day.' },
              { title: 'Multi-Grade Supply', desc: 'OPC 43, OPC 53, PPC, PSC — we stock multiple grades to meet different structural and finishing requirements.' },
              { title: 'Dealer Network',     desc: 'We support cement dealers and resellers with wholesale pricing and priority allocation during high-demand periods.' },
              { title: 'Project Planning',   desc: 'We assist contractors in estimating cement requirements and plan supply logistics to avoid project delays.' },
            ].map((item, i) => (
              <div key={i} style={{ background: 'var(--bg-light)', borderRadius: 'var(--r-lg)', padding: '28px 26px', border: '1px solid var(--border)' }}>
                <div style={{ width: '42px', height: '42px', background: 'var(--primary)', borderRadius: 'var(--r-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <div style={{ width: '10px', height: '10px', background: 'var(--gold)', borderRadius: '50%' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--ff-head)', fontSize: '16px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="commitment section--light section">
        <div className="container">
          <div className="sec-header sec-header--center">
            <span className="sec-label">Our Commitments</span>
            <h2 className="sec-title">What We Stand For</h2>
            <div className="divider divider--center" />
          </div>

          <div className="commitment__grid">
            {[
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
                title: 'Quality',
                desc:  'ISI-marked cement from verified manufacturers only. No compromises on product standards.',
              },
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>,
                title: 'Reliability',
                desc:  'Consistent stock and dependable delivery you can build your project timeline around.',
              },
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>,
                title: 'Service',
                desc:  'Responsive, respectful, and proactive customer service from enquiry to delivery.',
              },
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
                title: 'Sustainability',
                desc:  'Supporting eco-friendly cement grades and responsible construction practices.',
              },
            ].map((c, i) => (
              <div key={i} className="commitment__card">
                <div className="commitment__icon">{c.icon}</div>
                <h3 className="commitment__title">{c.title}</h3>
                <p className="commitment__desc">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section style={{ background: 'var(--gold)', padding: '56px 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--ff-head)', fontSize: 'clamp(22px,4vw,34px)', fontWeight: 900, color: 'var(--primary-dark)', marginBottom: '16px' }}>
            Ready to Work With Us?
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(30,45,61,0.75)', marginBottom: '32px', maxWidth: '520px', margin: '0 auto 32px' }}>
            Contact us today for pricing, availability, and delivery details.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-outline-dark">Get a Quote</Link>
            <a href="tel:9640035035" className="btn" style={{ background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' }}>Call 96400 35035</a>
          </div>
        </div>
      </section>
    </>
  )
}
