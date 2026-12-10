import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import NaaviBotGraphic from './NaaviBotGraphic'

export default function CursorBot() {
  const botRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    const bot = botRef.current
    const inner = innerRef.current
    if (!bot || !inner) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return

    let targetX = window.innerWidth * 0.85
    let targetY = window.innerHeight * 0.82
    let currentX = targetX
    let currentY = targetY
    let visible = false
    let dropped = false
    let rafId = 0

    const triggerDrop = (dropX, dropY, footerTop) => {
      if (dropped) return
      dropped = true
      const impactY = Math.max(dropY, footerTop + 12)
      gsap.killTweensOf(inner)
      gsap
        .timeline()
        .to(inner, {
          y: Math.min(90, Math.max(36, impactY - currentY + 32)),
          scaleX: 0.9,
          scaleY: 1.15,
          duration: 0.28,
          ease: 'power2.in',
        })
        .to(inner, {
          scaleX: 1.4,
          scaleY: 0.55,
          opacity: 0,
          duration: 0.16,
          ease: 'power2.out',
        })

      window.dispatchEvent(
        new CustomEvent('naavi-footer-drop', {
          detail: { active: true, x: dropX, y: impactY },
        })
      )
    }

    const triggerRise = () => {
      if (!dropped) return
      dropped = false
      gsap.killTweensOf(inner)
      gsap.fromTo(
        inner,
        { y: 24, scaleX: 0.7, scaleY: 0.7, opacity: 0 },
        {
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.55,
          ease: 'elastic.out(1, 0.45)',
        }
      )
      window.dispatchEvent(
        new CustomEvent('naavi-footer-drop', {
          detail: { active: false },
        })
      )
    }

    const checkFooterBoundary = (clientX, clientY) => {
      const footer = document.querySelector('.kf-footer')
      if (!footer) return
      const rect = footer.getBoundingClientRect()
      if (clientY >= rect.top && rect.top < window.innerHeight) {
        triggerDrop(clientX, clientY, rect.top)
      } else {
        triggerRise()
      }
    }

    const tick = () => {
      rafId = 0
      if (dropped) return
      const dx = targetX - currentX
      const dy = targetY - currentY

      currentX += dx * 0.14
      currentY += dy * 0.14

      const tilt = Math.max(-14, Math.min(14, dx * 0.25))
      bot.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25 || Math.abs(tilt) > 0.2) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const scheduleTick = () => {
      if (!rafId && !dropped) rafId = requestAnimationFrame(tick)
    }

    let lastClientX = targetX
    let lastClientY = targetY

    const onMouseMove = (e) => {
      lastClientX = e.clientX
      lastClientY = e.clientY
      targetX = e.clientX + 18
      targetY = e.clientY + 18
      if (!visible) {
        visible = true
        currentX = targetX
        currentY = targetY
        bot.style.opacity = '1'
      }
      checkFooterBoundary(e.clientX, e.clientY)
      scheduleTick()
    }

    const onScroll = () => {
      if (visible) checkFooterBoundary(lastClientX, lastClientY)
    }

    const onMouseLeave = () => {
      visible = false
      bot.style.opacity = '0'
      triggerRise()
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      gsap.killTweensOf(inner)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <div
      ref={botRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9998,
        pointerEvents: 'none',
        opacity: 0,
        transition: 'opacity 0.22s ease',
        willChange: 'transform, opacity',
      }}
    >
      <div ref={innerRef} style={{ willChange: 'transform, opacity' }}>
        <NaaviBotGraphic size={34} animate floating blinkMode="idle" hasShadow />
      </div>
    </div>
  )
}
