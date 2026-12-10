import React, { useEffect, useRef, useState } from 'react'
import './CreativePartnerSection.css'

const PARTNER_CARDS = [
  {
    id: 'represents-you',
    theme: 'light',
    align: 'top',
    title: 'It represents you',
    subtitle:
      'An AI application shaped around your knowledge, your work and the way you explain things.',
  },
  {
    id: 'real-conversations-dark',
    theme: 'dark',
    align: 'bottom',
    title: 'It holds real\nconversations',
    subtitle:
      'An AI application shaped around your knowledge, your work and the way you explain things.',
  },
  {
    id: 'real-conversations-light',
    theme: 'light',
    align: 'bottom',
    title: 'It holds real\nconversations',
    subtitle: 'Deployed by you, on the open web, with a link you can share with anyone.',
  },
]

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export default function CreativePartnerSection() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const rect = section.getBoundingClientRect()
      const scrollable = section.offsetHeight - window.innerHeight
      if (scrollable <= 0) return
      const raw = -rect.top / scrollable
      setProgress(Math.max(0, Math.min(1, raw)))
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Shift hero copy slightly left once the first card enters
  const introT = easeOutCubic(Math.max(0, Math.min(1, progress / 0.25)))
  const textShiftX = -introT * 14

  // Scroll windows for the 3 stacked cards
  const windows = [
    [0.05, 0.32],
    [0.35, 0.62],
    [0.65, 0.92],
  ]

  return (
    <section ref={sectionRef} className="cp-section" id="creative-partner">
      <div className="cp-sticky">
        <div
          className="cp-hero-copy"
          style={{
            transform: `translate3d(${textShiftX}%, 0, 0)`,
          }}
        >
          <span className="cp-pill">Your Creative Partner</span>
          <h2 className="cp-headline">
            Build your own AI Twin. Turn your
            <br />
            skills into something extraordinary.
            <br />
            Don&apos;t just learn AI. Build your own.
          </h2>
        </div>

        <div className="cp-card-dock">
          {PARTNER_CARDS.map((card, idx) => {
            const [start, end] = windows[idx]
            const rawT = Math.max(0, Math.min(1, (progress - start) / (end - start)))
            const eased = easeOutCubic(rawT)
            const translateY = (1 - eased) * 112

            return (
              <article
                key={card.id}
                className={`cp-story-card cp-story-card--${card.theme} cp-story-card--${card.align}`}
                style={{
                  zIndex: idx + 1,
                  transform: `translate3d(0, ${translateY}%, 0)`,
                  opacity: Math.min(1, eased * 1.6),
                }}
              >
                <span className="cp-edge-pill cp-edge-pill--left" aria-hidden="true" />
                <span className="cp-edge-pill cp-edge-pill--right" aria-hidden="true" />

                <div className="cp-story-content">
                  <h3 className="cp-story-title">
                    {card.title.split('\n').map((line, lineIdx) => (
                      <React.Fragment key={lineIdx}>
                        {line}
                        {lineIdx === 0 && card.title.includes('\n') && <br />}
                      </React.Fragment>
                    ))}
                  </h3>
                  <p className="cp-story-subtitle">{card.subtitle}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
