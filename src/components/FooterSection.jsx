import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './FooterSection.css'

export default function FooterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const footerRef = useRef(null)
  const washRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    const wash = washRef.current
    if (!footer || !wash) return

    const onDrop = (e) => {
      const { active, x, y } = e.detail || {}
      const rect = footer.getBoundingClientRect()
      const localX = typeof x === 'number' ? Math.max(0, Math.min(rect.width, x - rect.left)) : rect.width / 2
      const localY = typeof y === 'number' ? Math.max(0, Math.min(rect.height, y - rect.top)) : 0

      gsap.killTweensOf(wash)
      if (active) {
        gsap.fromTo(
          wash,
          { clipPath: `circle(0% at ${localX}px ${localY}px)`, opacity: 1 },
          {
            clipPath: `circle(160% at ${localX}px ${localY}px)`,
            opacity: 1,
            duration: 0.9,
            delay: 0.24,
            ease: 'power3.out',
          }
        )
      } else {
        gsap.to(wash, {
          clipPath: `circle(0% at ${localX}px ${localY}px)`,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        })
      }
    }

    window.addEventListener('naavi-footer-drop', onDrop)
    return () => {
      window.removeEventListener('naavi-footer-drop', onDrop)
      gsap.killTweensOf(wash)
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer ref={footerRef} className="kf-footer">
      <div ref={washRef} className="kf-footer-bot-wash" aria-hidden="true" />
      <div className="kf-footer-inner">
        <div className="kf-footer-top">
          {/* Brand column */}
          <div className="kf-footer-brand">
            <a href="#" className="kf-footer-logo" aria-label="Kódefaber Home">
              <img
                src="/assets/kodefaber-logo.svg"
                alt="Kódefaber"
                style={{ height: '28px', width: 'auto', display: 'block' }}
                draggable={false}
              />
            </a>

            <p className="kf-footer-tagline">
              From beginner to AI product builder with mentors at every step.
            </p>

            <div className="kf-footer-socials">
              <a href="#website" className="kf-social-btn" aria-label="Website">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </a>
              <a href="#linkedin" className="kf-social-btn" aria-label="LinkedIn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a href="#youtube" className="kf-social-btn" aria-label="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                </svg>
              </a>
              <a href="#github" className="kf-social-btn" aria-label="GitHub">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation columns */}
          <div className="kf-footer-columns">
            <div className="kf-footer-col">
              <h4 className="kf-footer-col-title">Program</h4>
              <ul className="kf-footer-links">
                <li><a href="#syllabus">Syllabus</a></li>
                <li><a href="#pricing">Pricing</a></li>
              </ul>
            </div>

            <div className="kf-footer-col">
              <h4 className="kf-footer-col-title">Company</h4>
              <ul className="kf-footer-links">
                <li><a href="#about">About Us</a></li>
                <li><a href="#careers">Careers</a></li>
              </ul>
            </div>

            <div className="kf-footer-col">
              <h4 className="kf-footer-col-title">Resources</h4>
              <ul className="kf-footer-links">
                <li><a href="#blog">Blog</a></li>
                <li><a href="#guides">Guides</a></li>
                <li><a href="#community">Community</a></li>
                <li><a href="#help">Help Center</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter card */}
          <div className="kf-brief-card">
            <h4 className="kf-brief-title">Get the Builder Brief</h4>
            <p className="kf-brief-sub">One email / week. Builds, prompts, jobs.</p>

            <form onSubmit={handleSubmit} className="kf-brief-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (subscribed) setSubscribed(false)
                }}
                placeholder="you@email.com"
                aria-label="Email address"
                className="kf-brief-input"
              />
              <button type="submit" className="kf-brief-submit" aria-label="Subscribe">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </button>
            </form>
            {subscribed && (
              <p className="kf-brief-thanks">Subscribed! Check your inbox.</p>
            )}
          </div>
        </div>

        <div className="kf-footer-bottom">
          <p className="kf-footer-copy">© 2026 Kodefaber All rights reserved.</p>
          <div className="kf-footer-legal">
            <a href="/privacy-policy">Privacy &amp; Policy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
