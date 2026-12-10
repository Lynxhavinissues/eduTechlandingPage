import React, { useEffect, useRef } from 'react'

const STAGE_WIDTH = 1000
const STAGE_HEIGHT = 465
const CENTER_X = 500
const CENTER_Y = 224
const RADIUS = 265
const FOCAL_LENGTH = 620
const TILT_X = -15 // degrees: negative tilts front up, creating the upward-arching halo
const SPIN_SPEED_DEG_PER_SEC = 20

const CARDS = [
  {
    id: 'orangemegam',
    src: '/assets/orangemegam.svg',
    thetaStart: -92,
    thetaEnd: -44,
    yOffset: 54,
    cardHeight: 70,
    cornerRadius: 22,
  },
  {
    id: 'starrysky',
    src: '/assets/starrysky.svg',
    thetaStart: 38,
    thetaEnd: 86,
    yOffset: 62,
    cardHeight: 68,
    cornerRadius: 22,
  },
  {
    id: 'neck-card',
    src: '/assets/buildcard.svg',
    thetaStart: 145,
    thetaEnd: 195,
    yOffset: 52,
    cardHeight: 68,
    cornerRadius: 0,
  },
  {
    id: 'learn',
    src: '/assets/learncard.svg',
    thetaStart: -78,
    thetaEnd: -32,
    yOffset: -46,
    cardHeight: 68,
    cornerRadius: 0,
  },
  {
    id: 'launch',
    src: '/assets/launchcard.svg',
    thetaStart: 32,
    thetaEnd: 78,
    yOffset: -26,
    cardHeight: 68,
    cornerRadius: 0,
  },
  {
    id: 'build',
    src: '/assets/buildcard.svg',
    thetaStart: -20,
    thetaEnd: 20,
    yOffset: 34,
    cardHeight: 70,
    cornerRadius: 0,
  },
]

function createFrostedTexture(cornerRadius) {
  const off = document.createElement('canvas')
  off.width = 480
  off.height = 180
  const octx = off.getContext('2d')
  const r = cornerRadius * 2

  octx.beginPath()
  octx.roundRect(4, 4, off.width - 8, off.height - 8, r)
  octx.closePath()

  const grad = octx.createLinearGradient(0, 0, off.width, off.height)
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.72)')
  grad.addColorStop(0.5, 'rgba(248, 248, 248, 0.45)')
  grad.addColorStop(1, 'rgba(235, 235, 235, 0.25)')
  octx.fillStyle = grad
  octx.fill()

  octx.lineWidth = 2
  octx.strokeStyle = 'rgba(255, 255, 255, 0.65)'
  octx.stroke()
  return off
}

export default function SpinningCardRing() {
  const backCanvasRef = useRef(null)
  const frontCanvasRef = useRef(null)

  useEffect(() => {
    const backCanvas = backCanvasRef.current
    const frontCanvas = frontCanvasRef.current
    if (!backCanvas || !frontCanvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    backCanvas.width = STAGE_WIDTH * dpr
    backCanvas.height = STAGE_HEIGHT * dpr
    frontCanvas.width = STAGE_WIDTH * dpr
    frontCanvas.height = STAGE_HEIGHT * dpr

    const backCtx = backCanvas.getContext('2d')
    const frontCtx = frontCanvas.getContext('2d')
    if (!backCtx || !frontCtx) return

    const textures = new Map()
    let cancelled = false

    const pitch = (TILT_X * Math.PI) / 180
    const cosP = Math.cos(pitch)
    const sinP = Math.sin(pitch)

    const project = (theta, yLocal) => {
      const x3 = RADIUS * Math.sin(theta)
      const z3 = RADIUS * Math.cos(theta)
      const yRot = yLocal * cosP - z3 * sinP
      const zRot = yLocal * sinP + z3 * cosP
      const scale = FOCAL_LENGTH / (FOCAL_LENGTH + RADIUS - zRot)
      return {
        x: CENTER_X + x3 * scale,
        y: CENTER_Y + yRot * scale,
        z: zRot,
      }
    }

    const drawRing = (angleDeg) => {
      backCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      frontCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
      backCtx.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT)
      frontCtx.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT)

      const sortedCards = [...CARDS].sort((a, b) => {
        const midA = (((a.thetaStart + a.thetaEnd) / 2 + angleDeg) * Math.PI) / 180
        const midB = (((b.thetaStart + b.thetaEnd) / 2 + angleDeg) * Math.PI) / 180
        return Math.cos(midA) - Math.cos(midB)
      })

      for (const card of sortedCards) {
        const tex = textures.get(card.id)
        if (!tex) continue

        const t0 = ((card.thetaStart + angleDeg) * Math.PI) / 180
        const t1 = ((card.thetaEnd + angleDeg) * Math.PI) / 180
        const steps = 36
        const srcW = tex.width
        const srcH = tex.height
        const yTop = card.yOffset - card.cardHeight / 2
        const yBot = card.yOffset + card.cardHeight / 2

        for (let i = 0; i < steps; i++) {
          const u0 = i / steps
          const u1 = (i + 1) / steps
          const th0 = t0 + u0 * (t1 - t0)
          const th1 = t0 + u1 * (t1 - t0)

          const top0 = project(th0, yTop)
          const bot0 = project(th0, yBot)
          const top1 = project(th1, yTop)

          const stripW = Math.max(1, Math.abs(top1.x - top0.x) + 0.35)
          const h0 = bot0.y - top0.y
          const sx = u0 * srcW
          const sw = Math.max(1, (u1 - u0) * srcW)

          const isFront = top0.z >= 0
          const targetCtx = isFront ? frontCtx : backCtx
          targetCtx.globalAlpha = 1

          targetCtx.drawImage(
            tex,
            sx,
            0,
            sw,
            srcH,
            Math.min(top0.x, top1.x),
            top0.y,
            stripW,
            h0
          )
        }
      }

      backCtx.globalAlpha = 1
      frontCtx.globalAlpha = 1
    }

    CARDS.forEach((card) => {
      if (card.frosted) {
        textures.set(card.id, createFrostedTexture(card.cornerRadius))
        return
      }
      const img = new Image()
      img.onload = () => {
        if (cancelled) return
        const off = document.createElement('canvas')
        const natW = img.naturalWidth || 600
        const natH = img.naturalHeight || 220
        const scale = Math.min(1, 480 / natW)
        const w = Math.round(natW * scale)
        const h = Math.round(natH * scale)
        off.width = w
        off.height = h
        const octx = off.getContext('2d')
        if (card.cornerRadius > 0) {
          const scaledR = (card.cornerRadius / 100) * h
          octx.beginPath()
          octx.roundRect(0, 0, w, h, scaledR)
          octx.closePath()
          octx.clip()
        }
        octx.drawImage(img, 0, 0, w, h)
        textures.set(card.id, off)
        drawRing(angleDeg)
      }
      img.src = card.src
    })

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let angleDeg = 0
    let isHovered = false
    let isVisible = true
    let lastTime = performance.now()
    let rafId = 0

    const tick = (now) => {
      if (cancelled) return
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (!prefersReducedMotion && !isHovered && isVisible) {
        angleDeg = (angleDeg + dt * SPIN_SPEED_DEG_PER_SEC) % 360
      }

      drawRing(angleDeg)

      if (!prefersReducedMotion && !isHovered && isVisible) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const startSpin = () => {
      if (!rafId && !cancelled && isVisible && !isHovered) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    const stageEl = frontCanvas.closest('.hero-stage')
    const handleMouseMove = (e) => {
      if (!stageEl) return
      const rect = stageEl.getBoundingClientRect()
      const cx = rect.left + rect.width * 0.51
      const cy = rect.top + rect.height * 0.54
      const rx = rect.width * 0.115
      const ry = rect.height * 0.27
      const nx = (e.clientX - cx) / rx
      const ny = (e.clientY - cy) / ry
      const overFace = nx * nx + ny * ny <= 1

      if (overFace !== isHovered) {
        isHovered = overFace
        if (!isHovered) startSpin()
      }
    }
    const handleMouseLeave = () => {
      if (isHovered) {
        isHovered = false
        startSpin()
      }
    }

    if (stageEl) {
      stageEl.addEventListener('mousemove', handleMouseMove, { passive: true })
      stageEl.addEventListener('mouseleave', handleMouseLeave)
    }

    const io =
      'IntersectionObserver' in window && stageEl
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting
              if (isVisible) startSpin()
            },
            { threshold: 0.01 }
          )
        : null
    if (io && stageEl) io.observe(stageEl)

    drawRing(angleDeg)
    if (!prefersReducedMotion) {
      startSpin()
    }

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      io?.disconnect()
      if (stageEl) {
        stageEl.removeEventListener('mousemove', handleMouseMove)
        stageEl.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [])

  return (
    <>
      <canvas
        ref={backCanvasRef}
        className="ring-canvas ring-canvas--back"
        aria-hidden="true"
      />
      <canvas
        ref={frontCanvasRef}
        className="ring-canvas ring-canvas--front"
        aria-label="Spinning 3D AI learning cards: Learn, Build, and Launch"
      />
    </>
  )
}
