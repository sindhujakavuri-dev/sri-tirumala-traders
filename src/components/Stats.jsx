import { useEffect, useRef, useState } from 'react'

const STATS = [
  { number: 20,     suffix: '+', label: 'Years in Business',        sub: 'Est. in Tenali, AP' },
  { number: 100000, suffix: '+', label: 'Metric Tons Supplied',     sub: 'Across all projects' },
  { number: 1000,   suffix: '+', label: 'Projects Supplied',        sub: 'Residential to infra' },
  { number: 98,     suffix: '%', label: 'On-Time Delivery Rate',    sub: 'Customer satisfaction' },
]

function AnimatedNumber({ target, suffix, started }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!started) return
    const duration = 2000
    const steps    = 60
    const step     = target / steps
    let count      = 0
    const timer = setInterval(() => {
      count += step
      if (count >= target) {
        setCurrent(target)
        clearInterval(timer)
      } else {
        setCurrent(Math.floor(count))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [started, target])

  return (
    <>{current.toLocaleString()}{suffix}</>
  )
}

export default function Stats() {
  const ref     = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect() } },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="stats" ref={ref}>
      <div className="container">
        <div className="stats__grid">
          {STATS.map((s, i) => (
            <div key={i} className="stats__item">
              <div className="stats__number">
                <AnimatedNumber target={s.number} suffix={s.suffix} started={started} />
              </div>
              <div className="stats__label">{s.label}</div>
              <div className="stats__sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
