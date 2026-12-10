import React, { useEffect, useRef, useState } from 'react'
import PouredLogosPreview from './PouredLogosPreview'
import './StagesSection.css'

function ViewProductButton() {
  return (
    <div className="stage-bottom-bar">
      <a
        href="#view-product"
        className="stage-cta-btn"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <span>View Product</span>
        <svg
          className="stage-cta-icon"
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="7" cy="2.5" r="1.35" fill="currentColor" />
          <circle cx="11.5" cy="7" r="1.35" fill="currentColor" />
          <circle cx="7" cy="11.5" r="1.35" fill="currentColor" />
          <circle cx="2.5" cy="7" r="1.35" fill="currentColor" />
        </svg>
      </a>
    </div>
  )
}

const STAGE_CARDS = [
  {
    id: 'learn',
    variantClass: 'stage-card--learn',
    badge: 'Live Now',
    title: 'Build and Deploy ',
    description:
      'Start from zero. Learn to write, read and ship real code — the foundation every AI product stands on.',
    renderPreview: () => (
      <div className="stage-preview stage-preview--learn" aria-label="Interactive software development workspace">
        <img
          src="/assets/learnsoftwaredev.svg"
          alt="Learn software development workspace"
          className="stage-preview-img"
          draggable={false}
        />
      </div>
    ),
  },
  {
    id: 'ai',
    variantClass: 'stage-card--ai',
    badge: 'Live Now',
    title: 'Master AI Engineering Principles',
    description:
      'Understand how modern AI models work and how to put them to use: prompts, knowledge, memory and tools.',
    renderPreview: (_pourKey, isBooksActive) => (
      <div className="stage-preview stage-preview--books" aria-label="AI curriculum books">
        <div className="books-shelf">
          <div className={`book-spine book-spine--orange ${isBooksActive ? 'book-spine--orange-fallen' : ''}`}>
            <span>Why AI Needs Software Engineering</span>
          </div>
          <div className="book-spine book-spine--black">
            <span>Foundations of Artificial Intelligence (AI)</span>
          </div>
          <div className="book-spine book-spine--white">
            <span>Software Development Life Cycle (SDLC)</span>
          </div>
          <div className="book-spine book-spine--navy">
            <span>Version Control with Git</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'product',
    variantClass: 'stage-card--product',
    badge: 'Live Now',
    title: 'Build a real-world AI product',
    description:
      'Design, build and deploy your own AI Twin from the ground up — a working product, live on the web.',
    renderPreview: (pourKey) => <PouredLogosPreview triggerKey={pourKey} />,
  },
]

// Cycle the 3 stages 3x (9 slots) so left, center, and right arc cards wrap seamlessly
const ARC_CARDS = [...STAGE_CARDS, ...STAGE_CARDS, ...STAGE_CARDS].map((card, idx) => ({
  ...card,
  arcKey: `${card.id}-${idx}`,
  stageIndex: idx % STAGE_CARDS.length,
}))

function wrapDelta(index, target, total) {
  return index - (target - Math.round((target - index) / total) * total)
}

function getAngleStep() {
  return window.innerWidth <= 768 ? 20 : 21
}

export default function StagesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [pourKey, setPourKey] = useState(0)
  const stageRef = useRef(null)
  const badgeRef = useRef(null)
  const cardRefs = useRef([])
  const snapToStageRef = useRef(null)

  useEffect(() => {
    if (activeIndex === 2) {
      setPourKey((k) => k + 1)
    }
  }, [activeIndex])

  useEffect(() => {
    const stage = stageRef.current
    const badge = badgeRef.current
    const cards = cardRefs.current.filter(Boolean)
    if (!stage || !cards.length) return

    const total = cards.length
    let angleStep = getAngleStep()
    let current = 0
    let target = 0
    let isDragging = false
    let didDrag = false
    let touchVerticalLock = false
    let touchHorizontalLock = false
    let startX = 0
    let startY = 0
    let startTarget = 0
    let lastX = 0
    let lastTime = 0
    let velocity = 0
    let cardWidth = 608
    let animRaf = null
    let lastFrameTime = 0

    let cursorX = window.innerWidth / 2
    let cursorY = window.innerHeight / 2
    let badgeX = cursorX
    let badgeY = cursorY
    let isInsideStage = false
    let badgeOpacity = ''
    let badgeRaf = null
    let isStageVisible = true
    let stageBounds = { left: 0, top: 0, width: 0, height: 0 }

    const statusCache = new Array(total).fill('')

    function measureStage() {
      const rect = stage.getBoundingClientRect()
      const scrollY = window.scrollY || window.pageYOffset || 0
      stageBounds = {
        left: rect.left + (window.scrollX || 0),
        top: rect.top + scrollY,
        width: rect.width,
        height: rect.height,
      }
      if (cards[0]?.offsetWidth) {
        cardWidth = cards[0].offsetWidth
      }
    }

    function isPointInStage(clientX, clientY) {
      const scrollY = window.scrollY || window.pageYOffset || 0
      const top = stageBounds.top - scrollY
      const left = stageBounds.left - (window.scrollX || 0)
      return (
        clientX >= left &&
        clientX <= left + stageBounds.width &&
        clientY >= top &&
        clientY <= top + stageBounds.height + 60
      )
    }

    function setBadgeOpacity(val) {
      if (!badge || badgeOpacity === val) return
      badgeOpacity = val
      badge.style.opacity = val
    }

    function setInsideStage(inside) {
      if (isInsideStage === inside) return
      isInsideStage = inside
      if (inside) startBadgeLoop()
    }

    function renderArc(pos) {
      for (let i = 0; i < total; i++) {
        const delta = wrapDelta(i, pos, total)
        const absDelta = Math.abs(delta)
        const card = cards[i]

        if (absDelta >= 2.8) {
          if (statusCache[i] !== 'hidden') {
            statusCache[i] = 'hidden'
            card.style.opacity = '0'
            card.style.pointerEvents = 'none'
            card.style.visibility = 'hidden'
            card.setAttribute('data-status', 'not-active')
            card.setAttribute('aria-hidden', 'true')
            card.setAttribute('inert', '')
          }
          continue
        }

        if (statusCache[i] === 'hidden') {
          card.style.visibility = 'visible'
        }

        const rotateDeg = delta * angleStep
        const scale = Math.max(0.75, 1 - absDelta * 0.04)
        const opacity =
          absDelta >= 2.5 ? 0 : absDelta > 1.3 ? Math.max(0, 1 - (absDelta - 1.3) / 1.2) : 1

        card.style.transform = `translate3d(-50%, 0, 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        card.style.opacity = opacity.toFixed(3)
        card.style.zIndex = String(Math.round(50 - absDelta * 10))
        card.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none'

        const status = absDelta < 0.45 ? 'active' : absDelta < 2 ? 'inview' : 'not-active'
        if (statusCache[i] !== status) {
          statusCache[i] = status
          card.setAttribute('data-status', status)
          if (status === 'active') {
            card.removeAttribute('aria-hidden')
            card.removeAttribute('inert')
            setActiveIndex(i % STAGE_CARDS.length)
          } else {
            card.setAttribute('aria-hidden', 'true')
            card.setAttribute('inert', '')
          }
        }
      }
    }

    function tickArc(now) {
      animRaf = null
      const dt = lastFrameTime ? Math.min(64, now - lastFrameTime) : 16.67
      lastFrameTime = now
      const damping = isDragging ? 0.3 : 0.12
      current += (target - current) * (1 - Math.pow(1 - damping, dt / 16.67))

      if (Math.abs(target - current) < 5e-4) {
        current = target
        renderArc(current)
        lastFrameTime = 0
        return
      }

      renderArc(current)
      animRaf = requestAnimationFrame(tickArc)
    }

    function startArcLoop() {
      if (!animRaf) {
        animRaf = requestAnimationFrame(tickArc)
      }
    }

    function snapTo(nextTarget) {
      target = Math.round(nextTarget)
      startArcLoop()
    }

    function centerCard(index) {
      const delta = wrapDelta(index, target, total)
      snapTo(Math.round(target + delta))
    }

    snapToStageRef.current = (stageIdx) => {
      let bestDelta = Infinity
      for (let i = 0; i < total; i++) {
        if (i % STAGE_CARDS.length === stageIdx) {
          const d = wrapDelta(i, target, total)
          if (Math.abs(d) < Math.abs(bestDelta)) bestDelta = d
        }
      }
      if (bestDelta !== Infinity) {
        snapTo(Math.round(target + bestDelta))
      }
    }

    const finePointerQuery = window.matchMedia('(pointer: fine)')

    function tickBadge() {
      badgeRaf = null
      if (!isStageVisible) return
      if (isInsideStage && !isDragging && badge && !isPointInStage(cursorX, cursorY)) {
        setInsideStage(false)
        setBadgeOpacity('0')
      }
      if (!isInsideStage && !isDragging) return

      badgeX += (cursorX - badgeX) * 0.25
      badgeY += (cursorY - badgeY) * 0.25
      if (badge) {
        badge.style.left = '0px'
        badge.style.top = '0px'
        badge.style.transform = `translate3d(${badgeX.toFixed(1)}px, ${badgeY.toFixed(1)}px, 0) translate(-50%, -50%) ${
          isDragging ? 'scale(0.88)' : 'scale(1)'
        }`
      }
      badgeRaf = requestAnimationFrame(tickBadge)
    }

    function startBadgeLoop() {
      if (!badgeRaf && isStageVisible && finePointerQuery.matches) {
        badgeRaf = requestAnimationFrame(tickBadge)
      }
    }

    let measureRaf = null
    const scheduleMeasure = () => {
      if (!measureRaf) {
        measureRaf = requestAnimationFrame(() => {
          measureRaf = null
          measureStage()
        })
      }
    }

    const onResize = () => {
      angleStep = getAngleStep()
      scheduleMeasure()
      renderArc(current)
    }
    window.addEventListener('resize', onResize, { passive: true })
    document.fonts?.ready?.then(scheduleMeasure)

    const resizeObserver =
      'ResizeObserver' in window ? new ResizeObserver(scheduleMeasure) : null
    if (resizeObserver) {
      resizeObserver.observe(document.body)
      resizeObserver.observe(stage)
    }

    const intersectionObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              isStageVisible = entry.isIntersecting
              if (isStageVisible) startBadgeLoop()
            },
            { threshold: 0.05 }
          )
        : null
    if (intersectionObserver) {
      intersectionObserver.observe(stage)
    }

    const cardClickHandlers = cards.map((card, idx) => {
      const handler = (e) => {
        if (didDrag) return
        const isActiveButtonOrLink =
          e.target.closest('button, a') && card.getAttribute('data-status') === 'active'
        if (!isActiveButtonOrLink) {
          centerCard(idx)
        }
      }
      card.addEventListener('click', handler)
      return handler
    })

    const onStageClickCapture = (e) => {
      if (didDrag) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    stage.addEventListener('click', onStageClickCapture, true)

    let wheelSnapTimer = null
    let wheelAxis = null
    let wheelResetTimer = null
    let accX = 0
    let accY = 0

    const onWheel = (e) => {
      const absX = Math.abs(e.deltaX)
      const absY = Math.abs(e.deltaY)
      clearTimeout(wheelResetTimer)
      wheelResetTimer = setTimeout(() => {
        wheelAxis = null
        accX = 0
        accY = 0
      }, 180)

      if (!wheelAxis) {
        if (e.shiftKey && absY > absX) {
          wheelAxis = 'x'
        } else {
          accX += absX
          accY += absY
          if (accX + accY < 4) return
          wheelAxis = accX > accY * 1.5 ? 'x' : 'y'
        }
      }

      if (wheelAxis !== 'x') return
      const delta = e.shiftKey && absY > absX ? e.deltaY : e.deltaX
      if (Math.abs(delta) < 0.5) return

      e.preventDefault()
      const dragUnit = Math.max(260, Math.min(cardWidth * 0.72, 380))
      target += delta / (dragUnit * 1.5)
      startArcLoop()

      clearTimeout(wheelSnapTimer)
      wheelSnapTimer = setTimeout(() => {
        snapTo(Math.round(target))
      }, 120)
    }
    stage.addEventListener('wheel', onWheel, { passive: false })

    const onMouseMove = (e) => {
      cursorX = e.clientX
      cursorY = e.clientY
      if (!badge) return
      if (!isPointInStage(e.clientX, e.clientY) && !isDragging) {
        if (isInsideStage) {
          setInsideStage(false)
          setBadgeOpacity('0')
        }
        return
      }
      setInsideStage(true)
      const overInteractive = !!e.target.closest?.('button, a, input, select')
      setBadgeOpacity(overInteractive ? '0.15' : '1')
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    const onMouseLeave = () => {
      if (badge) {
        setInsideStage(false)
        setBadgeOpacity('0')
      }
    }
    document.addEventListener('mouseleave', onMouseLeave)

    const onTouchStart = () => {
      if (badge) {
        setInsideStage(false)
        setBadgeOpacity('0')
      }
    }
    window.addEventListener('touchstart', onTouchStart, { passive: true })

    const onScroll = () => {
      if (badge && !isDragging && isInsideStage && !isPointInStage(cursorX, cursorY)) {
        setInsideStage(false)
        setBadgeOpacity('0')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const onPointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      target = current
      isDragging = true
      didDrag = false
      touchVerticalLock = false
      touchHorizontalLock = false
      startX = e.clientX
      startY = e.clientY
      startTarget = target
      lastX = e.clientX
      lastTime = performance.now()
      velocity = 0

      stage.setAttribute('data-drag-status', 'grabbing')
      if (e.pointerType !== 'touch' && stage.setPointerCapture) {
        try {
          stage.setPointerCapture(e.pointerId)
        } catch {
          // ignore
        }
      }
      if (badge) {
        badge.style.transform = `translate3d(${badgeX.toFixed(1)}px, ${badgeY.toFixed(1)}px, 0) translate(-50%, -50%) scale(0.88)`
      }
    }

    const onPointerMove = (e) => {
      cursorX = e.clientX
      cursorY = e.clientY
      if (!isDragging) return

      const dx = e.clientX - startX
      const dy = e.clientY - startY

      if (e.pointerType === 'touch' && !touchHorizontalLock && !touchVerticalLock) {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
          touchVerticalLock = true
          isDragging = false
          stage.setAttribute('data-drag-status', 'grab')
          return
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy)) {
          touchHorizontalLock = true
          if (stage.setPointerCapture) {
            try {
              stage.setPointerCapture(e.pointerId)
            } catch {
              // ignore
            }
          }
        } else {
          return
        }
      }

      if (Math.abs(dx) > 6) didDrag = true

      const dragUnit = Math.max(260, Math.min(cardWidth * 0.72, 380))
      target = startTarget - dx / dragUnit
      startArcLoop()

      const now = performance.now()
      const elapsed = now - lastTime
      if (elapsed > 4) {
        const instVel = (lastX - e.clientX) / elapsed
        velocity = velocity * 0.6 + instVel * 0.4
        lastX = e.clientX
        lastTime = now
      }
    }

    const onPointerUp = (e) => {
      if (!isDragging) return
      isDragging = false
      stage.setAttribute('data-drag-status', 'grab')

      if (stage.releasePointerCapture) {
        try {
          stage.releasePointerCapture(e.pointerId)
        } catch {
          // ignore
        }
      }

      if (badge) {
        badge.style.transform = `translate3d(${badgeX.toFixed(1)}px, ${badgeY.toFixed(1)}px, 0) translate(-50%, -50%) scale(1)`
        if (!isInsideStage) {
          setInsideStage(false)
          setBadgeOpacity('0')
        }
      }

      if (performance.now() - lastTime > 80) {
        velocity = 0
      }

      const dragUnit = Math.max(260, Math.min(cardWidth * 0.72, 380))
      const normalizedVel = (velocity * 1000) / dragUnit
      let snapIndex
      if (Math.abs(normalizedVel) > 0.35) {
        snapIndex = Math.round(target + (normalizedVel > 0 ? 1 : -1) * 0.55)
      } else {
        snapIndex = Math.round(target)
      }
      snapTo(snapIndex)

      setTimeout(() => {
        didDrag = false
        touchHorizontalLock = false
        touchVerticalLock = false
      }, 60)
    }

    stage.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)

    measureStage()
    renderArc(current)

    return () => {
      if (animRaf) cancelAnimationFrame(animRaf)
      if (badgeRaf) cancelAnimationFrame(badgeRaf)
      if (measureRaf) cancelAnimationFrame(measureRaf)
      clearTimeout(wheelSnapTimer)
      clearTimeout(wheelResetTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      stage.removeEventListener('pointerdown', onPointerDown)
      stage.removeEventListener('wheel', onWheel)
      stage.removeEventListener('click', onStageClickCapture, true)
      cards.forEach((card, idx) => card.removeEventListener('click', cardClickHandlers[idx]))
      resizeObserver?.disconnect()
      intersectionObserver?.disconnect()
    }
  }, [])

  return (
    <section className="stages-section" id="stages">
      <div className="stages-header">
        <h2 className="stages-title">
          Three stages.
          <br />
          One real product.
        </h2>
        <p className="stages-subtitle">
          A structured journey that takes you from your first line of code to an AI application you
          built and deployed on your own.
        </p>
      </div>

      <div id="wfArcStageRoot" ref={stageRef} className="stages-arc-stage" aria-label="Draggable stage cards">
        <div id="wfDragBadge" ref={badgeRef} className="stages-drag-badge">
          <div className="stages-drag-dot" />
          <div className="stages-drag-circle">
            <span>DRAG</span>
          </div>
          <div className="stages-drag-dot" />
        </div>

        <div className="stages-arc-deck">
          {ARC_CARDS.map((card, index) => (
            <article
              key={card.arcKey}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className={`stage-card ${card.variantClass} stages-arc-card`}
            >
              <div className="stage-card-body">
                <span className="stage-badge">{card.badge}</span>
                <h3 className="stage-card-title">{card.title}</h3>
                <p className="stage-card-description">{card.description}</p>
                {card.renderPreview(pourKey, activeIndex === 1)}
              </div>

              <ViewProductButton />
            </article>
          ))}
        </div>
      </div>

      <div className="stages-dots" role="tablist" aria-label="Stage selector">
        {STAGE_CARDS.map((card, index) => (
          <button
            key={card.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={card.title}
            className={`stages-dot ${index === activeIndex ? 'stages-dot--active' : ''}`}
            onClick={() => snapToStageRef.current?.(index)}
          />
        ))}
      </div>
    </section>
  )
}
