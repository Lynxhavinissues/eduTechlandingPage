import React, { useEffect, useRef } from 'react'

/**
 * Renders an image (or frosted glass band) projected onto a 3D cylinder
 * using high-DPI 2D canvas vertical-strip projection.
 */
export default function CylindricalCard({
  src,
  alt = '',
  className = '',
  width = 300,
  height = 170,
  thetaStart = -60,
  thetaEnd = -15,
  radius = 210,
  cardHeight = 74,
  tiltX = -16,
  focalLength = 520,
  cornerRadius = 16,
  frosted = false,
  ariaHidden = false,
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const render = (sourceCanvas) => {
      ctx.save()
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const t0 = (thetaStart * Math.PI) / 180
      const t1 = (thetaEnd * Math.PI) / 180
      const pitch = (tiltX * Math.PI) / 180
      const cosP = Math.cos(pitch)
      const sinP = Math.sin(pitch)

      // Project a 3D point on the cylinder to 2D canvas coordinates
      const project = (theta, yLocal) => {
        const x3 = radius * Math.sin(theta)
        const z3 = radius * Math.cos(theta)
        const y3 = yLocal

        // Pitch around X-axis
        const yRot = y3 * cosP - z3 * sinP
        const zRot = y3 * sinP + z3 * cosP

        const scale = focalLength / (focalLength + radius - zRot)
        return {
          x: x3 * scale,
          y: yRot * scale,
          scale,
          z: zRot,
        }
      }

      // Compute bounding box of projected strip to auto-center inside canvas
      const samples = 48
      let minX = Infinity
      let maxX = -Infinity
      let minY = Infinity
      let maxY = -Infinity

      for (let i = 0; i <= samples; i++) {
        const u = i / samples
        const th = t0 + u * (t1 - t0)
        const top = project(th, -cardHeight / 2)
        const bot = project(th, cardHeight / 2)
        minX = Math.min(minX, top.x, bot.x)
        maxX = Math.max(maxX, top.x, bot.x)
        minY = Math.min(minY, top.y, bot.y)
        maxY = Math.max(maxY, top.y, bot.y)
      }

      const offsetX = width / 2 - (minX + maxX) / 2
      const offsetY = height / 2 - (minY + maxY) / 2

      // Draw fine vertical strips along the cylinder arc
      const steps = Math.max(120, Math.round(Math.abs(maxX - minX) * 1.5))
      const srcW = sourceCanvas.width
      const srcH = sourceCanvas.height

      for (let i = 0; i < steps; i++) {
        const u0 = i / steps
        const u1 = (i + 1) / steps
        const th0 = t0 + u0 * (t1 - t0)
        const th1 = t0 + u1 * (t1 - t0)

        const top0 = project(th0, -cardHeight / 2)
        const bot0 = project(th0, cardHeight / 2)
        const top1 = project(th1, -cardHeight / 2)
        const bot1 = project(th1, cardHeight / 2)

        const x0 = top0.x + offsetX
        const y0 = top0.y + offsetY
        const h0 = bot0.y - top0.y

        const x1 = top1.x + offsetX
        const y1 = top1.y + offsetY

        const stripW = Math.max(0.8, Math.abs(x1 - x0) + 0.65)
        const sx = u0 * srcW
        const sw = Math.max(1, (u1 - u0) * srcW)

        ctx.drawImage(sourceCanvas, sx, 0, sw, srcH, Math.min(x0, x1), y0, stripW, h0)
      }

      ctx.restore()
    }

    if (frosted) {
      // Generate a subtle frosted translucent glass card texture
      const off = document.createElement('canvas')
      off.width = 480
      off.height = 180
      const octx = off.getContext('2d')
      const r = cornerRadius * 2

      octx.beginPath()
      octx.roundRect(4, 4, off.width - 8, off.height - 8, r)
      octx.closePath()

      const grad = octx.createLinearGradient(0, 0, off.width, off.height)
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.78)')
      grad.addColorStop(0.5, 'rgba(248, 248, 248, 0.55)')
      grad.addColorStop(1, 'rgba(235, 235, 235, 0.35)')
      octx.fillStyle = grad
      octx.fill()

      octx.lineWidth = 2
      octx.strokeStyle = 'rgba(255, 255, 255, 0.7)'
      octx.stroke()

      render(off)
      return
    }

    if (!src) return
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (cancelled) return
      // Pre-clip to rounded rectangle so sharp-cornered SVGs (orangemegam, starrysky) get sleek rounded corners
      const off = document.createElement('canvas')
      const w = img.naturalWidth || 600
      const h = img.naturalHeight || 220
      off.width = w
      off.height = h
      const octx = off.getContext('2d')

      if (cornerRadius > 0) {
        const scaledR = (cornerRadius / 100) * h
        octx.beginPath()
        octx.roundRect(0, 0, w, h, scaledR)
        octx.closePath()
        octx.clip()
      }

      octx.drawImage(img, 0, 0, w, h)
      render(off)
    }
    img.src = src

    return () => {
      cancelled = true
    }
  }, [src, width, height, thetaStart, thetaEnd, radius, cardHeight, tiltX, focalLength, cornerRadius, frosted])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role={ariaHidden ? undefined : 'img'}
      aria-label={ariaHidden ? undefined : alt}
      aria-hidden={ariaHidden || undefined}
      style={{ width: `${width}px`, height: `${height}px` }}
    />
  )
}
