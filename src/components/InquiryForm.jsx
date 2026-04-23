import { useState } from 'react'

const INITIAL = {
  name:        '',
  phone:       '',
  email:       '',
  city:        '',
  projectType: '',
  quantity:    '',
  cementGrade: '',
  message:     '',
}

const PROJECT_TYPES = [
  'Residential Building',
  'Commercial Construction',
  'Road / Infrastructure',
  'Industrial Project',
  'Precast / Structural Work',
  'Other',
]

const CEMENT_GRADES = [
  'OPC 43 Grade',
  'OPC 53 Grade',
  'PPC (Portland Pozzolana Cement)',
  'PSC (Portland Slag Cement)',
  'Not Sure – Need Guidance',
]

export default function InquiryForm() {
  const [form,       setForm]       = useState(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    // Simulate form submission
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section className="form-sec" id="quote">
      <div className="container">
        <div className="form-sec__inner">

          {/* Left info */}
          <div>
            <span className="sec-label">Request a Quote</span>
            <h2 className="sec-title" style={{ color: 'var(--white)', fontSize: '34px' }}>
              Get a Cement<br />Supply Quote Today
            </h2>
            <div className="divider" />
            <p className="sec-desc" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Tell us about your project and cement requirements. We will get back
              to you with availability, pricing, and delivery details within the
              same business day.
            </p>

            <div className="form-sec__benefits">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ),
                  title: 'Same-day response',
                  desc:  'We respond to every enquiry on the same working day.',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="1" x2="12" y2="23" />
                      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                    </svg>
                  ),
                  title: 'No-obligation quote',
                  desc:  'Transparent pricing with no hidden charges or commitments.',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="1" y="3" width="15" height="13" rx="2" />
                      <path d="M16 8h4l3 3v5h-7V8z" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </svg>
                  ),
                  title: 'Flexible delivery',
                  desc:  'Delivery scheduled to match your construction timeline.',
                },
              ].map((b, i) => (
                <div key={i} className="form-sec__benefit">
                  <div className="form-sec__benefit-icon">{b.icon}</div>
                  <div>
                    <span>
                      <strong>{b.title}</strong>
                      {b.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct contact */}
            <div style={{ marginTop: '40px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'var(--ff-head)', fontWeight: 700 }}>
                Or reach us directly
              </p>
              <a href="tel:9640035035" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--gold)', fontSize: '22px', fontFamily: 'var(--ff-head)', fontWeight: 800, textDecoration: 'none' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                96400 35035
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="quote-form">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ width: '72px', height: '72px', background: '#F0FFF6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '2px solid #A8EEC4' }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#27AE60" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'var(--ff-head)', fontSize: '22px', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>
                  Enquiry Received!
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                  Thank you for reaching out. Our team will review your requirement
                  and contact you within the same business day.
                </p>
                <a href="tel:9640035035" className="btn btn-gold" style={{ justifyContent: 'center' }}>
                  Call Us: 96400 35035
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="quote-form__title">
                  Fill in Your Requirement
                </h3>

                <div className="quote-form__row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      placeholder="Mobile number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="quote-form__row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="city">City / Location *</label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      className="form-input"
                      placeholder="e.g. Tenali, Guntur"
                      value={form.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="quote-form__row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="projectType">Project Type *</label>
                    <select
                      id="projectType"
                      name="projectType"
                      className="form-select"
                      value={form.projectType}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select project type</option>
                      {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="cementGrade">Cement Grade</label>
                    <select
                      id="cementGrade"
                      name="cementGrade"
                      className="form-select"
                      value={form.cementGrade}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select grade (if known)</option>
                      {CEMENT_GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                </div>

                <div className="quote-form__row quote-form__row--single mb-16">
                  <div className="form-field">
                    <label className="form-label" htmlFor="quantity">Approximate Quantity</label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      className="form-input"
                      placeholder="e.g. 200 bags, 10 MT, not sure yet"
                      value={form.quantity}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="quote-form__row quote-form__row--single" style={{ marginBottom: '20px' }}>
                  <div className="form-field">
                    <label className="form-label" htmlFor="message">Additional Message</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-textarea"
                      placeholder="Project details, delivery requirements, timeline, or any other information..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="form-submit"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : 'Submit Enquiry →'}
                </button>

                <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', marginTop: '14px' }}>
                  We respect your privacy. Your details are used only to respond to your enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
