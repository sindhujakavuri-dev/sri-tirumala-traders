import { useState } from 'react'
import { Link } from 'react-router-dom'

const INITIAL = { name: '', phone: '', email: '', subject: '', message: '' }

// Replace with your Web3Forms access key from https://web3forms.com
const WEB3FORMS_KEY = '4ae8cecf-2f17-467d-b57e-6702d095fc5c'

export default function Contact() {
  const [form,       setForm]       = useState(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [error,      setError]      = useState('')

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Enquiry: ${form.subject}`,
          from_name: form.name,
          ...form,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setForm(INITIAL)
      } else {
        setError('Something went wrong. Please call us directly.')
      }
    } catch {
      setError('Network error. Please try again or call us.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero__inner">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <strong>Contact</strong>
          </nav>
          <div className="page-hero__label">Get in Touch</div>
          <h1 className="page-hero__title">
            Contact Sri Tirumala<br />Traders
          </h1>
          <p className="page-hero__desc">
            Call us, WhatsApp us, or fill in the form below. We will respond to your
            enquiry within the same business day.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-page">
        <div className="container">
          <div className="contact-page__grid">

            {/* Info */}
            <div>
              <span className="sec-label">Contact Information</span>
              <h2 className="sec-title" style={{ fontSize: '26px' }}>Reach Us Directly</h2>
              <div className="divider" />

              <div className="contact-info">
                <div className="contact-card">
                  <div className="contact-card__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-card__label">Office Address</div>
                    <div className="contact-card__value">
                      20-3-5/1 Ramalingeswara Pet,<br />
                      Chinaravur Park, Tenali – 522201,<br />
                      Andhra Pradesh, India
                    </div>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-card__label">Phone</div>
                    <div className="contact-card__value">
                      <a href="tel:9640035035">96400 35035</a>
                    </div>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-card__label">Email</div>
                    <div className="contact-card__value">
                      <a href="mailto:contact@sritirumalatraders.com">contact@sritirumalatraders.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div className="contact-card__label">Business Hours</div>
                    <div className="contact-card__value">
                      Mon – Sat: 7:30 AM – 7:30 PM<br />
                      Sunday: 7:30 AM – 12:30 PM
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="wa-contact mt-24">
                <div>
                  <strong>WhatsApp Us</strong>
                  <span>Quick enquiries &amp; bulk order discussions</span>
                </div>
                <a
                  href="https://wa.me/919640035035?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20cement."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-contact-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Map embed area */}
              <div className="map-embed mt-24">
                <iframe
                  title="Sri Tirumala Traders Location – Tenali"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30727.12905399167!2d80.6267!3d16.2408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35efa9c4d2b5d3%3A0x6f3b3e5a2c9d1a4b!2sTenali%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%"
                  height="240"
                  style={{ border: 0, display: 'block' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="quote-form">
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '52px 24px' }}>
                    <div style={{ width: '72px', height: '72px', background: '#F0FFF6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', border: '2px solid #A8EEC4' }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#27AE60" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 style={{ fontFamily: 'var(--ff-head)', fontSize: '22px', fontWeight: 800, marginBottom: '12px' }}>
                      Message Sent!
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '15px', lineHeight: 1.7, marginBottom: '24px' }}>
                      Thank you for contacting Sri Tirumala Traders. We will get back
                      to you within the same business day.
                    </p>
                    <a href="tel:9640035035" className="btn btn-gold" style={{ justifyContent: 'center' }}>
                      Call for Faster Response
                    </a>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <h3 className="quote-form__title">Send Us a Message</h3>

                    <div className="quote-form__row">
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-name">Your Name *</label>
                        <input id="c-name" name="name" type="text" className="form-input" placeholder="Full name" value={form.name} onChange={handleChange} required />
                      </div>
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-phone">Phone *</label>
                        <input id="c-phone" name="phone" type="tel" className="form-input" placeholder="Mobile number" value={form.phone} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="quote-form__row quote-form__row--single mb-16">
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-email">Email Address</label>
                        <input id="c-email" name="email" type="email" className="form-input" placeholder="you@example.com" value={form.email} onChange={handleChange} />
                      </div>
                    </div>

                    <div className="quote-form__row quote-form__row--single mb-16">
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-subject">Subject *</label>
                        <input id="c-subject" name="subject" type="text" className="form-input" placeholder="e.g. Bulk cement order enquiry" value={form.subject} onChange={handleChange} required />
                      </div>
                    </div>

                    <div className="quote-form__row quote-form__row--single" style={{ marginBottom: '20px' }}>
                      <div className="form-field">
                        <label className="form-label" htmlFor="c-message">Message *</label>
                        <textarea
                          id="c-message"
                          name="message"
                          className="form-textarea"
                          style={{ minHeight: '140px' }}
                          placeholder="Tell us about your requirement..."
                          value={form.message}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <button type="submit" className="form-submit" disabled={submitting}>
                      {submitting ? 'Sending...' : 'Send Message →'}
                    </button>

                    {error && (
                      <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--error)', marginTop: '12px' }}>
                        {error}
                      </p>
                    )}

                    <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', marginTop: '14px' }}>
                      We will respond within the same working day.
                    </p>
                  </form>
                )}
              </div>

              {/* Quick call CTA */}
              <div style={{ background: 'var(--primary)', borderRadius: 'var(--r-lg)', padding: '28px 28px', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontFamily: 'var(--ff-head)', fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.55)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>
                    Prefer to Call?
                  </div>
                  <div style={{ fontFamily: 'var(--ff-head)', fontSize: '24px', fontWeight: 900, color: 'var(--gold)' }}>
                    96400 35035
                  </div>
                </div>
                <a href="tel:9640035035" className="btn btn-gold">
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
    </>
  )
}
