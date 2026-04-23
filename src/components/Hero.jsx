import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'

const SLIDES = [
  {
    id: 1,
    tag: 'Warehouse Ready · Tenali, AP',
    line1: 'Strength Stacked.',
    line2: 'Ready to Deliver.',
    sub: 'Hundreds of cement bags, quality-checked and stored safely — dispatched on time for every project across Tenali and Surroundings.',
    bg: '/images/cement-bags.jpg',
    cta:   { label: 'Request a Quote', to: '/contact' },
    ghost: { label: 'View Products',   to: '/products' },
  },
  {
    id: 2,
    tag: 'Large-Scale Supply · On-Time Delivery',
    line1: 'Reliable Supply for',
    line2: 'Every Construction.',
    sub: 'Residential apartments, individual homes and roads — we keep your project running without material delays.',
    bg: '/images/construction-site.jpg',
    cta:   { label: 'Get a Quote',         to: '/contact'    },
    ghost: { label: 'Industries We Serve', to: '/industries' },
  },
  {
    id: 3,
    tag: 'Quality Assured · Performance Backed',
    line1: 'Built for Strength.',
    line2: 'Supplied with Confidence.',
    sub: 'Direct delivery to your site — cement bags unloaded and handed over so your work never stops.',
    bg: '/images/illustration-construction-site.jpg',
    cta:   { label: 'Request a Quote', to: '/contact' },
    ghost: { label: 'Contact Us',      to: '/contact' },
  },
]

const DURATION = 6000

export default function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((i) => setActive(i), [])
  const prev = () => setActive(a => (a === 0 ? SLIDES.length - 1 : a - 1))
  const next = useCallback(() => setActive(a => (a === SLIDES.length - 1 ? 0 : a + 1)), [])

  useEffect(() => {
    if (paused) return
    const id = setInterval(next, DURATION)
    return () => clearInterval(id)
  }, [paused, next])

  return (
    <section
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Homepage hero slideshow"
    >
      {/* Background slides */}
      <div className="hero__slides">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className={`hero__slide${i === active ? ' hero__slide--active' : ''}`}
            style={{ backgroundImage: `url(${slide.bg})` }}
            aria-hidden={i !== active}
          />
        ))}
      </div>

      {/* Cinematic overlay */}
      <div className="hero__overlay" />

      {/* Content — key re-triggers entry animation on slide change */}
      <div className="hero__content">
        <div className="hero__content-inner" key={active}>
          <p className="hero__tag">
            <span className="hero__tag-pip" />
            {SLIDES[active].tag}
          </p>
          <h1 className="hero__title">
            <span className="hero__title-line1">{SLIDES[active].line1}</span>
            <span className="hero__title-line2">{SLIDES[active].line2}</span>
          </h1>
          <p className="hero__sub">{SLIDES[active].sub}</p>
          <div className="hero__actions">
            <Link to={SLIDES[active].cta.to} className="btn btn-gold btn-lg">
              {SLIDES[active].cta.label}
            </Link>
            <Link to={SLIDES[active].ghost.to} className="btn btn-outline-white btn-lg">
              {SLIDES[active].ghost.label}
            </Link>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button className="hero__arrow hero__arrow--prev" onClick={prev} aria-label="Previous slide">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button className="hero__arrow hero__arrow--next" onClick={next} aria-label="Next slide">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Bottom: progress bars + slide counter */}
      <div className="hero__bottom">
        <div className="hero__progress" role="tablist" aria-label="Slide progress">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className="hero__progress-track"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              role="tab"
              aria-selected={i === active}
            >
              <span
                key={`${active}-${i}`}
                className={`hero__progress-fill${i === active ? ' hero__progress-fill--active' : ''}${i < active ? ' hero__progress-fill--done' : ''}`}
              />
            </button>
          ))}
        </div>
        <div className="hero__counter" aria-hidden="true">
          <span className="hero__counter-current">{String(active + 1).padStart(2, '0')}</span>
          <span className="hero__counter-divider">/</span>
          <span className="hero__counter-total">{String(SLIDES.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  )
}
