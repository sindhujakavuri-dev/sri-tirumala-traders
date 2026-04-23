const REASONS = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Quality You Can Rely On',
    desc: 'We supply ISI-marked, grade-certified cement from reputable manufacturers. Every bag that leaves our yard meets standard specifications.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Timely & Reliable Delivery',
    desc: 'Scheduled dispatch with our own logistics network means you receive cement exactly when your construction schedule demands it.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Consistent Stock Availability',
    desc: 'We maintain adequate inventory at all times. Whether it is a single bag or a bulk order, we are ready to fulfil your requirements.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    title: 'Competitive Pricing',
    desc: 'Fair, transparent pricing with no hidden charges. We offer dealer pricing, contractor rates, and volume discounts on bulk orders.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Trusted by Professionals',
    desc: 'Builders, contractors, architects, and dealers across Tenali trust us for their regular cement requirements. Long-term relationships built on service.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: 'Responsive Customer Support',
    desc: 'Quick response to enquiries, order confirmations, and after-sale support. We are just a call or WhatsApp message away.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="why section">
      <div className="container">
        <div className="sec-header sec-header--center">
          <span className="sec-label">Why Choose Us</span>
          <h2 className="sec-title">
            The Sri Tirumala Traders<br />Difference
          </h2>
          <div className="divider divider--center" />
          <p className="sec-desc">
            We are not just another cement dealer. We are a committed supply partner
            for construction professionals who need reliability, quality, and service
            they can count on.
          </p>
        </div>

        <div className="why__grid">
          {REASONS.map((r, i) => (
            <div key={i} className="why__card">
              <div className="why__icon">{r.icon}</div>
              <h3 className="why__title">{r.title}</h3>
              <p className="why__desc">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
