import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import './AICapabilitiesSection.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SHOWCASE_CARDS = [
  {
    id: 'learninghub',
    title: 'Learning Hub',
    image: '/cards/learninghubbackground.svg',
    innerImage: '/cards/kodefaberdashboardforlearninghub.svg',
    innerVariant: 'learninghub',
  },
  {
    id: 'activelearning',
    title: 'Active Learning',
    subtitle: 'Learn at your own pace with structured lessons and easy-to-follow learning materials.',
    image: '/cards/activelearningbackground.svg',
    innerImage: '/cards/activelearninginnercard.svg',
    innerVariant: 'activelearning',
  },
  {
    id: 'classroomlive',
    title: 'Classroom Live',
    subtitle: 'Join live sessions, interact with mentors, and learn together in real time.',
    image: '/cards/classroomlivebackground.svg',
    innerImage: '/cards/classroomliveinnercard.svg',
    innerVariant: 'classroomlive',
  },
  {
    id: 'expertguidance',
    title: 'Expert Guidance',
    subtitle: 'Book personal mentor slots and get expert guidance whenever you need it.',
    image: '/cards/expertguidancebackground.svg',
    innerImage: '/cards/expertguidanceinnercard.svg',
    innerVariant: 'expertguidance',
  },
  {
    id: 'codinglab',
    title: 'Coding Lab',
    subtitle: 'Write, test, and experiment with code in your own interactive coding space.',
    image: '/cards/codinglabbackground.svg',
    innerImage: '/cards/codinglabinnercard.svg',
    innerVariant: 'codinglab',
  },
  { id: 'projectshowcase', title: 'Project Showcase', image: '/cards/projectshowcase.svg' },
]

const CASE_OFFSETS = [
  { xPercent: 14, yPercent: 10, rotation: 6 },
  { xPercent: -10, yPercent: 12, rotation: -8 },
  { xPercent: 12, yPercent: -10, rotation: -5 },
  { xPercent: -10, yPercent: 12, rotation: -7 },
  { xPercent: 14, yPercent: -12, rotation: 8 },
  { xPercent: -12, yPercent: 10, rotation: -6 },
]

const AI_TOOLS = [
  {
    id: 'linear',
    name: 'Linear',
    bg: '#f4f4f5',
    color: '#52525b',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M4 16L16 4M8 20L20 8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    bg: '#b8b0be',
    color: '#ffffff',
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="9" cy="10" r="1.6" />
        <circle cx="15" cy="10" r="1.6" />
        <path d="M8.5 14.5c1.5 1.8 5.5 1.8 7 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'gemini',
    name: 'Gemini',
    bg: '#f5f5f7',
    color: '#6366f1',
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="gemGrad" x1="2" y1="2" x2="22" y2="22">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <path
          d="M12 2C12.8 7.5 16.5 11.2 22 12C16.5 12.8 12.8 16.5 12 22C11.2 16.5 7.5 12.8 2 12C7.5 11.2 11.2 7.5 12 2Z"
          fill="url(#gemGrad)"
        />
      </svg>
    ),
  },
  {
    id: 'figma',
    name: 'Figma',
    bg: '#f5f5f7',
    color: '#111111',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6Z" fill="#F24E1E" />
        <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3Z" fill="#FF7262" />
        <path d="M12 9h3.5a3 3 0 0 1 0 6H12V9Z" fill="#1ABCFE" />
        <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6Z" fill="#A259FF" />
        <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    bg: '#111111',
    color: '#ffffff',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5 3l14 8-6.5 2.2L10.3 20 5 3Z" />
      </svg>
    ),
  },
  {
    id: 'claude',
    name: 'Claude',
    bg: '#d97757',
    color: '#ffffff',
    svg: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" />
      </svg>
    ),
  },
  {
    id: 'miro',
    name: 'Miro',
    bg: '#ffd02f',
    color: '#050038',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.2 4h-2.8l2.5 5.4L12.5 4H9.8l2.6 6.2L8 4H5.3l3.1 8L5 20h2.8l3.5-7.4L13.8 20h2.8l-1.5-8.5L19 4h-1.8Z" />
      </svg>
    ),
  },
  {
    id: 'openai',
    name: 'OpenAI',
    bg: '#65c4a8',
    color: '#ffffff',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v14M5.9 8.5l12.2 7M18.1 8.5l-12.2 7" />
      </svg>
    ),
  },
  {
    id: 'n8n',
    name: 'Workflows',
    bg: '#ee89a8',
    color: '#ffffff',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="6" cy="12" r="2.2" />
        <circle cx="15" cy="7.5" r="2.2" />
        <circle cx="18" cy="15.5" r="2.2" />
        <path d="M8.2 11.2L13 8.5M8.2 12.8L16 15" />
      </svg>
    ),
  },
  {
    id: 'supabase',
    name: 'Supabase',
    bg: '#e6f7f0',
    color: '#3ecf8e',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7Z" />
      </svg>
    ),
  },
  {
    id: 'vercel',
    name: 'Vercel',
    bg: '#b5b5b8',
    color: '#ffffff',
    svg: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12 4 21 19 3 19" />
      </svg>
    ),
  },
  {
    id: 'antigravity',
    name: 'AI Stack',
    bg: '#f7d8cc',
    color: '#ffffff',
    svg: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M6 15c2-4 5-6 12-6M6 19c2-4 5-6 12-6" />
      </svg>
    ),
  },
]

const CAPABILITIES = [
  {
    tag: '01 · Foundations',
    title: 'Prompt & Context Engineering',
    desc: 'Structure system prompts, context windows, and guardrails that behave reliably in production.',
  },
  {
    tag: '02 · Knowledge',
    title: 'RAG, Memory & Vector Search',
    desc: 'Ground your AI Twin in your real projects, notes, and docs with semantic retrieval.',
  },
  {
    tag: '03 · Execution',
    title: 'Tool Calling & Live Deployment',
    desc: 'Connect APIs, stream responses, and ship your working AI product to the open web.',
  },
]

// Exact 5176 __orbixTitleReveal palette & math
const PALETTE = [
  [143, 230, 244],
  [91, 124, 240],
  [153, 62, 255],
  [241, 60, 164],
]

const clamp01 = (v) => Math.max(0, Math.min(1, v))
const lerpColor = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const toRgb = (c) => `rgb(${c.slice(0, 3).map(Math.round).join(',')})`
const sampleAccent = (t) => {
  const scaled = clamp01(t) * (PALETTE.length - 1)
  const idx = Math.min(PALETTE.length - 2, Math.floor(scaled))
  return lerpColor(PALETTE[idx], PALETTE[idx + 1], scaled - idx)
}

const HEADLINE_TEXT = 'Explore What Makes Us Different.'

export default function AICapabilitiesSection() {
  const sectionRef = useRef(null)
  const stickyWrapperRef = useRef(null)
  const headlineRef = useRef(null)
  const charRefs = useRef([])

  useGSAP(
    () => {
      const wrapper = stickyWrapperRef.current
      if (!wrapper) return
      const track = wrapper.querySelector('.ai-cap-cards-track')
      const cards = wrapper.querySelectorAll('.ai-cap-js-card')
      if (!track || !cards.length) return

      // Keep all 6 cards uniformly aligned, straight, and evenly spaced (matching cards 1-3)
      gsap.set(cards, { xPercent: 0, yPercent: 0, rotation: 0, scale: 1 })

      const getTravel = () => {
        const lastCard = cards[cards.length - 1]
        if (!lastCard) return 0
        const w = wrapper.offsetWidth
        const rightMargin = Math.round(w * 0.025)
        const lastCardRight = lastCard.offsetLeft + lastCard.offsetWidth
        return -Math.max(0, lastCardRight + rightMargin - w)
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: () => 'top top',
          end: () => 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      tl.to(track, { x: getTravel, ease: 'none', duration: 1 }, 0)

      const circle = wrapper.querySelector('.ai-cap-progress-circle')
      if (circle) {
        const len = 2 * Math.PI * 28
        tl.fromTo(
          circle,
          { strokeDashoffset: () => len },
          { strokeDashoffset: 0, ease: 'none', duration: 1 },
          0
        )
      }

      const inners = gsap.utils
        .toArray(wrapper.querySelectorAll('.ai-cap-js-card-inner'))
        .map((el) => ({
          scaleY: gsap.quickTo(el, 'scaleY', { duration: 0.3, ease: 'power2.out' }),
          scaleX: gsap.quickTo(el, 'scaleX', { duration: 0.3, ease: 'power2.out' }),
        }))

      let vel = 0
      const st = ScrollTrigger.create({
        trigger: wrapper,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          vel = self.getVelocity()
        },
      })

      const tick = () => {
        vel *= 0.85
        const factor = gsap.utils.clamp(0, 1, Math.abs(vel) / 3000)
        inners.forEach(({ scaleX, scaleY }) => {
          scaleX(1 - 0.12 * factor)
          scaleY(1 - 0.12 * factor)
        })
      }
      gsap.ticker.add(tick)

      return () => {
        gsap.ticker.remove(tick)
        st.kill()
      }
    },
    { scope: stickyWrapperRef }
  )

  useEffect(() => {
    const section = sectionRef.current
    const headline = headlineRef.current
    if (!section || !headline) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chars = charRefs.current.filter(Boolean)
    const total = chars.length
    if (!total) return

    const finalInk = [20, 20, 20, 1]
    const accents = chars.map((_, i) => sampleAccent(i / Math.max(1, total - 1)))

    let rafId = 0

    const renderReveal = () => {
      rafId = 0
      const rect = section.getBoundingClientRect()
      const hRect = headline.getBoundingClientRect()
      const vh = window.innerHeight || 900

      // Smooth black (#010101) -> white (#ffffff) background as section enters
      const bgRaw = clamp01((vh * 0.95 - rect.top) / (vh * 0.48))
      const bgEased = bgRaw * bgRaw * (3 - 2 * bgRaw)
      const bgVal = Math.round(1 + bgEased * 254)
      section.style.backgroundColor = `rgb(${bgVal}, ${bgVal}, ${bgVal})`
      section.classList.toggle('ai-cap-section--light', bgEased > 0.45)

      if (reduced) {
        chars.forEach((el) => {
          el.style.opacity = '1'
          el.style.filter = 'none'
          el.style.color = toRgb(finalInk)
        })
        return
      }

      // Reveal "Explore What Makes Us Different." completely as section enters, BEFORE cards arrive at sticky top
      const t = clamp01((vh * 0.9 - rect.top) / (vh * 0.72))

      for (let a = 0; a < total; a++) {
        const el = chars[a]
        const r = clamp01((t * 1.16 - a / total) / 0.16)

        if (r === 1) {
          el.style.opacity = '1'
          el.style.filter = 'none'
          el.style.color = toRgb(finalInk)
          continue
        }

        let opacity = 1
        let blur = 0
        let rgb = [255, 255, 255]
        const accent = accents[a]

        if (r < 0.35) {
          const u = r / 0.35
          opacity = u
          blur = 8 - 6.5 * u
        } else if (r < 0.7) {
          const u = (r - 0.35) / 0.35
          rgb = lerpColor(rgb, accent, u)
          blur = 1.5 * (1 - u)
        } else {
          const u = (r - 0.7) / 0.3
          rgb = lerpColor(accent, finalInk, u)
          opacity = 1 + (finalInk[3] - 1) * u
        }

        el.style.opacity = String(opacity)
        el.style.filter = blur > 0 ? `blur(${blur}px)` : 'none'
        el.style.color = toRgb(rgb)
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(renderReveal)
    }

    renderReveal()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const words = HEADLINE_TEXT.split(' ')
  let charCounter = 0

  const rCircle = 2 * Math.PI * 28

  return (
    <section ref={sectionRef} className="ai-cap-section" id="ai-capabilities">
      <div ref={stickyWrapperRef} className="ai-cap-sticky-wrapper">
        <div className="ai-cap-sticky-stage">
          <div className="ai-cap-main">
            <h2 ref={headlineRef} className="ai-cap-headline" aria-label={HEADLINE_TEXT}>
              {words.map((word, wIdx) => (
                <React.Fragment key={wIdx}>
                  <span className="orbix-title-word" aria-hidden="true">
                    {Array.from(word).map((ch) => {
                      const idx = charCounter++
                      return (
                        <span
                          key={idx}
                          ref={(el) => {
                            charRefs.current[idx] = el
                          }}
                          className="orbix-title-char"
                        >
                          {ch}
                        </span>
                      )
                    })}
                  </span>
                  {wIdx < words.length - 1 ? ' ' : null}
                </React.Fragment>
              ))}
            </h2>
          </div>

          <div className="ai-cap-cards-track">
            {SHOWCASE_CARDS.map((card) => (
              <div key={card.id} className="ai-cap-js-card">
                <div className="ai-cap-js-card-inner">
                  <div className="ai-cap-case-card">
                    <div className="ai-cap-case-media">
                      <img
                        src={card.image}
                        alt={card.title}
                        className={`ai-cap-case-img ai-cap-case-img--${card.id}`}
                        draggable={false}
                      />
                      {card.subtitle && (
                        <div className="ai-cap-case-header">
                          <h3 className="ai-cap-case-heading">{card.title}</h3>
                          <p className="ai-cap-case-subtitle">{card.subtitle}</p>
                        </div>
                      )}
                      {card.innerImage && (
                        <img
                          src={card.innerImage}
                          alt={`${card.title} preview`}
                          className={`ai-cap-case-inner-img ai-cap-case-inner-img--${card.innerVariant}`}
                          draggable={false}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ai-cap-progress-wrap">
            <div className="ai-cap-progress-inner">
              <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: 'rotate(-90deg)' }} aria-hidden="true">
                <circle cx="32" cy="32" r="28" fill="none" stroke="#B4B4A6" strokeWidth="1" opacity="0.4" />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="#66C974"
                  strokeWidth="3"
                  strokeDasharray={rCircle}
                  strokeDashoffset={rCircle}
                  strokeLinecap="round"
                  className="ai-cap-progress-circle"
                />
              </svg>
              <div className="ai-cap-mouse-icon">
                <svg width="14" height="20" fill="none" viewBox="0 0 14 20">
                  <path
                    fill="currentColor"
                    fillRule="evenodd"
                    d="M7 0c3.866 0 7 2.984 7 6.667v6.666C14 17.016 10.866 20 7 20s-7-2.984-7-6.667V6.667C0 2.984 3.134 0 7 0m0 1.778c-2.835 0-5.133 2.189-5.133 4.889v6.666c0 2.7 2.298 4.89 5.133 4.89s5.133-2.19 5.133-4.89V6.667c0-2.7-2.298-4.89-5.133-4.89"
                    clipRule="evenodd"
                  />
                  <rect width="2" height="8" x="6" y="6" fill="currentColor" opacity="0.24" rx="1" />
                  <rect width="2" height="3" x="6" y="6" fill="currentColor" rx="1" className="ai-cap-mouse-wheel" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
