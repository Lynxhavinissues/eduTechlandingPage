import React, { useEffect, useRef } from 'react'

const LOGOS = [
  { id: 'peek-blue', r: 34, delay: 0, vx: -65, className: 'brand-tile--peek-blue', content: null },
  { id: 'peek-gradient', r: 35, delay: 45, vx: 70, className: 'brand-tile--peek-gradient', content: null },
  { id: 'booking', r: 31, delay: 90, vx: -135, className: 'brand-tile--booking', content: 'Booking' },
  { id: 'netflix', r: 28, delay: 135, vx: -40, className: 'brand-tile--netflix', content: 'N' },
  {
    id: 'spotify',
    r: 28,
    delay: 180,
    vx: 65,
    className: 'brand-tile--spotify',
    content: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round">
        <path d="M5 9.5c4.5-1.5 9.5-1 13.5 1" />
        <path d="M6.5 13c3.8-1 7.8-.7 11 .8" />
        <path d="M8 16.2c2.8-.7 5.8-.4 8.2.7" />
      </svg>
    ),
  },
  {
    id: 'flipkart',
    r: 40,
    delay: 225,
    vx: 135,
    className: 'brand-tile--flipkart',
    content: (
      <>
        <span className="flipkart-f">f</span>
        <span className="flipkart-label">Flipkart</span>
      </>
    ),
  },
  { id: 'rapido', r: 31, delay: 270, vx: -10, className: 'brand-tile--rapido', content: 'rapido' },
  {
    id: 'greenhex',
    r: 40,
    delay: 315,
    vx: 115,
    className: 'brand-tile--greenhex',
    content: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7" />
        <circle cx="12" cy="10" r="2" fill="currentColor" />
        <path d="M8 16c1.2-2 6.8-2 8 0" />
      </svg>
    ),
  },
  { id: 'uber', r: 42, delay: 360, vx: -145, className: 'brand-tile--uber', content: 'Uber' },
  { id: 'meesho', r: 24, delay: 405, vx: -35, className: 'brand-tile--meesho', content: 'm' },
  {
    id: 'airbnb',
    r: 40,
    delay: 450,
    vx: 65,
    className: 'brand-tile--airbnb',
    content: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3.5c-2.2 3.8-5.5 8.2-5.5 11.2a5.5 5.5 0 0 0 11 0c0-3-3.3-7.4-5.5-11.2Z" />
        <circle cx="12" cy="14.5" r="2" />
      </svg>
    ),
  },
  {
    id: 'amazon',
    r: 24,
    delay: 495,
    vx: 145,
    className: 'brand-tile--amazon',
    content: <span>a</span>,
  },
]

export default function PouredLogosPreview({ triggerKey = 0 }) {
  const containerRef = useRef(null)
  const itemRefs = useRef([])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth || 520
    const height = container.clientHeight || 360
    const floorY = height - 68 // Keep settled pile neatly above the frosted bottom bar

    const bodies = LOGOS.map((logo, idx) => ({
      r: logo.r,
      x: width * 0.52 + ((idx % 3) - 1) * 26,
      y: -logo.r - 30 - idx * 14,
      vx: logo.vx,
      vy: 140 + (idx % 4) * 35,
      angle: ((idx % 5) - 2) * 4,
      vAngle: (idx % 2 === 0 ? 1 : -1) * (28 + (idx % 3) * 10),
      released: false,
      delay: logo.delay,
    }))

    let rafId = 0
    let startTime = performance.now()
    let lastTime = startTime
    let settledFrames = 0

    const gravity = 1900
    const restitution = 0.28
    const wallBounce = 0.35
    const damping = 0.992

    const step = (now) => {
      const elapsed = now - startTime
      const dt = Math.min((now - lastTime) / 1000, 0.024)
      lastTime = now

      // Sub-step for stable stacking
      const subSteps = 3
      const subDt = dt / subSteps

      for (let s = 0; s < subSteps; s++) {
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i]
          if (!b.released) {
            if (elapsed >= b.delay) {
              b.released = true
            } else {
              continue
            }
          }

          b.vy += gravity * subDt
          b.vx *= damping
          b.vAngle *= 0.92

          b.x += b.vx * subDt
          b.y += b.vy * subDt
          b.angle = Math.max(-18, Math.min(18, b.angle + b.vAngle * subDt))

          // Floor collision
          if (b.y + b.r > floorY) {
            b.y = floorY - b.r
            if (Math.abs(b.vy) > 45) {
              b.vy = -b.vy * restitution
            } else {
              b.vy = 0
            }
            b.vx *= 0.84
            b.vAngle *= 0.5
          }

          // Left / Right wall collisions
          const pad = 16
          if (b.x - b.r < pad) {
            b.x = pad + b.r
            b.vx = Math.abs(b.vx) * wallBounce
            b.vAngle = -b.vAngle * 0.6
          } else if (b.x + b.r > width - pad) {
            b.x = width - pad - b.r
            b.vx = -Math.abs(b.vx) * wallBounce
            b.vAngle = -b.vAngle * 0.6
          }
        }

        // Circle-to-circle collisions
        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i]
          if (!a.released) continue
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j]
            if (!b.released) continue

            const dx = b.x - a.x
            const dy = b.y - a.y
            const dist = Math.hypot(dx, dy) || 0.001
            const minDist = a.r + b.r + 4

            if (dist < minDist) {
              const nx = dx / dist
              const ny = dy / dist
              const overlap = minDist - dist

              a.x -= nx * overlap * 0.5
              a.y -= ny * overlap * 0.5
              b.x += nx * overlap * 0.5
              b.y += ny * overlap * 0.5

              const rvx = b.vx - a.vx
              const rvy = b.vy - a.vy
              const velAlongNormal = rvx * nx + rvy * ny

              if (velAlongNormal < 0) {
                const impulse = -(1 + restitution) * velAlongNormal * 0.5
                a.vx -= impulse * nx
                a.vy -= impulse * ny
                b.vx += impulse * nx
                b.vy += impulse * ny

                // Slight bounded tilt from tangential glancing impact
                const tangent = -rvx * ny + rvy * nx
                a.vAngle -= tangent * 0.04
                b.vAngle += tangent * 0.04
              }
            }
          }
        }
      }

      // Apply transforms to DOM elements
      let totalEnergy = 0
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i]
        const el = itemRefs.current[i]
        if (!el) continue
        el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.angle.toFixed(1)}deg)`
        if (b.released) {
          totalEnergy += Math.abs(b.vx) + Math.abs(b.vy)
        }
      }

      if (elapsed > 650 && totalEnergy < 18) {
        settledFrames++
      } else {
        settledFrames = 0
      }

      if (settledFrames < 10 && elapsed < 2600) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [triggerKey])

  return (
    <div className="stage-preview stage-preview--logos" aria-label="Real-world product icons">
      <div ref={containerRef} className="product-logos-canvas">
        {LOGOS.map((logo, idx) => (
          <div
            key={logo.id}
            ref={(el) => {
              itemRefs.current[idx] = el
            }}
            className={`brand-tile brand-tile--physics ${logo.className}`}
          >
            {logo.content}
          </div>
        ))}
      </div>
    </div>
  )
}
