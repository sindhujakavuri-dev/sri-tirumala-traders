const TESTIMONIALS = [
  {
    initials: 'RK',
    name:     'Ravi Kumar',
    role:     'Civil Contractor, Tenali',
    rating:   5,
    text:     'We have been sourcing cement from Sri Tirumala Traders for our residential projects for over four years. Their delivery is always on time and the quality has been consistently reliable. They understand contractor requirements well.',
  },
  {
    initials: 'SP',
    name:     'Srinivas Prasad',
    role:     'Builder & Developer, Guntur',
    rating:   5,
    text:     'For our commercial complex project in Tenali, we needed a reliable bulk cement supplier. Sri Tirumala Traders delivered over 500 MT on schedule without any supply disruptions. Highly recommended for large-scale projects.',
  },
  {
    initials: 'VM',
    name:     'Venkat Murthy',
    role:     'Individual Homebuilder, Tenali',
    rating:   5,
    text:     'I was building my house and needed a trustworthy cement supplier. Sri Tirumala Traders gave me the right guidance on the grade to use, timely delivery, and honest pricing. The whole experience was smooth and professional.',
  },
]

export default function Testimonials() {
  return (
    <section className="testi section--light section">
      <div className="container">
        <div className="sec-header sec-header--center">
          <span className="sec-label">Client Testimonials</span>
          <h2 className="sec-title">What Our Customers Say</h2>
          <div className="divider divider--center" />
          <p className="sec-desc">
            We have earned the trust of contractors, builders, and homeowners across
            Tenali through consistent quality and reliable service.
          </p>
        </div>

        <div className="testi__grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="testi__card">
              <div className="testi__quote">"</div>
              <div className="testi__stars">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="testi__star">★</span>
                ))}
              </div>
              <p className="testi__text">{t.text}</p>
              <div className="testi__author">
                <div className="testi__avatar">{t.initials}</div>
                <div>
                  <div className="testi__name">{t.name}</div>
                  <div className="testi__role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
