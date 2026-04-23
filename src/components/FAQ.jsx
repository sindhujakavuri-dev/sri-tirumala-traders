import { useState } from 'react'
import { Link } from 'react-router-dom'

const FAQS = [
  {
    q: 'What types of cement do you supply?',
    a: 'We supply a range of cement grades including OPC 43, OPC 53, PPC (Portland Pozzolana Cement), and PSC (Portland Slag Cement) from trusted manufacturers. Our range covers all standard construction requirements for residential, commercial, and infrastructure projects.',
  },
  {
    q: 'Do you offer bulk cement supply for large projects?',
    a: 'Yes. We regularly supply bulk quantities for large construction projects. Whether your requirement is a few hundred bags or multiple truckloads over a long project duration, we maintain stock and can plan phased delivery as per your construction schedule.',
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'There is no strict minimum order. We cater to both individual homebuilders needing small quantities and large contractors requiring bulk supply. Contact us to discuss your specific requirement and we will arrange accordingly.',
  },
  {
    q: 'Do you deliver cement to the construction site?',
    a: 'Yes. We offer doorstep delivery across Tenali and surrounding areas. Delivery is coordinated to match your project schedule and can be arranged for specific dates and times as required.',
  },
  {
    q: 'How do I place a bulk order or get a price quote?',
    a: 'You can call us at 96400 35035, WhatsApp us, or fill the quote request form on this website. We will respond promptly with pricing, availability, and delivery details for your requirement.',
  },
  {
    q: 'Are the cement brands you supply authentic and certified?',
    a: 'Absolutely. We only source cement from authorised manufacturers and distributors. All cement is ISI-marked and grade-certified. We do not deal in counterfeit or substandard products. Quality is non-negotiable for us.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  const toggle = (i) => setOpen(o => (o === i ? null : i))

  return (
    <section className="faq section">
      <div className="container">
        <div className="faq__inner">
          {/* Accordion */}
          <div>
            <span className="sec-label">Frequently Asked Questions</span>
            <h2 className="sec-title">Common Questions<br />Answered</h2>
            <div className="divider" />

            <div className="faq__list">
              {FAQS.map((item, i) => (
                <div
                  key={i}
                  className={`faq__item${open === i ? ' faq__item--open' : ''}`}
                >
                  <button className="faq__q" onClick={() => toggle(i)}>
                    {item.q}
                    <span className="faq__icon">+</span>
                  </button>
                  <div className="faq__a">{item.a}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Box */}
          <div>
            <div className="faq__cta-box">
              <span className="sec-label">Still Have Questions?</span>
              <h3 className="sec-title" style={{ fontSize: '24px', color: 'var(--white)', marginBottom: '16px' }}>
                We're Here to Help
              </h3>
              <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.75, marginBottom: '28px' }}>
                Can't find what you're looking for? Call us directly, send a WhatsApp
                message, or fill out the enquiry form. Our team will get back to you
                with everything you need.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href="tel:9640035035" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  Call 96400 35035
                </a>
                <a
                  href="https://wa.me/919640035035?text=Hello%2C%20I%20have%20a%20question%20about%20cement%20supply."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-white"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
                <Link to="/contact" className="btn btn-blue" style={{ width: '100%', justifyContent: 'center' }}>
                  Send an Enquiry
                </Link>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', textAlign: 'center' }}>
                  Mon–Sat: 7:30 AM – 7:30 PM &nbsp;|&nbsp; Sun: 7:30 AM – 12:30 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
