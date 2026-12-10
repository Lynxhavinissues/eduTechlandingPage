import React, { useId } from 'react'

export default function NaaviBotGraphic({
  size = 56,
  className = '',
  animate = true,
  showVisor = true,
  blinkMode = 'idle',
  floating = true,
  hasShadow = true,
  colorProgress,
}) {
  const rawId = useId()
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '')

  const eyeAnimation =
    !animate || blinkMode === 'none'
      ? 'none'
      : blinkMode === 'twice'
        ? 'naaviBlinkTwice 0.8s ease-in-out forwards'
        : 'naaviBlink 4.2s ease-in-out infinite'

  const isWaveMode = colorProgress !== undefined
  const progressClamped = Math.max(0, Math.min(100, colorProgress ?? 100))
  const waterY = 105 - (progressClamped / 100) * 110

  const renderBotGraphics = (isMonochrome = false) => (
    <g
      filter={isMonochrome ? `url(#naaviMono-${uid})` : undefined}
      style={isMonochrome ? { filter: 'grayscale(100%) contrast(92%)' } : undefined}
    >
      <g clipPath={`url(#naaviSphereClip-${uid})`}>
        <rect width="100" height="100" fill="#F4EFFD" />
        <g className="naavi-swirl-group-1" filter={`url(#meshBlur-${uid})`}>
          <circle cx="22" cy="22" r="32" fill="#F9D9B2" />
          <circle cx="20" cy="76" r="34" fill="#9AEEFE" />
        </g>
        <g className="naavi-swirl-group-2" filter={`url(#meshBlur-${uid})`}>
          <circle cx="78" cy="22" r="34" fill={`url(#figmaPinkGrad-${uid})`} />
          <circle cx="84" cy="80" r="30" fill="#2A26BD" fillOpacity="0.75" />
        </g>
        <circle
          cx="50"
          cy="50"
          r="26"
          fill="#FFFFFF"
          fillOpacity="0.22"
          filter={`url(#meshBlur-${uid})`}
        />
      </g>

      {showVisor && (
        <g className="naavi-visor-in">
          <path
            d="M 31.5 30
               C 43 31.2, 57 31.2, 68.5 30
               C 77.614 30, 85 37.386, 85 46.5
               C 85 55.614, 77.614 63, 68.5 63
               C 57 61.8, 43 61.8, 31.5 63
               C 22.386 63, 15 55.614, 15 46.5
               C 15 37.386, 22.386 30, 31.5 30 Z"
            fill={`url(#naaviVisorGrad-${uid})`}
          />
          <rect
            className="naavi-eye-left"
            x="35"
            y="42"
            width="4"
            height="9"
            rx="2"
            fill="#FFFFFF"
          />
          <rect
            className="naavi-eye-right"
            x="61"
            y="42"
            width="4"
            height="9"
            rx="2"
            fill="#FFFFFF"
          />
        </g>
      )}
    </g>
  )

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
        width: size,
        height: size,
      }}
    >
      <style>{`
        @keyframes naaviFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(0.8deg); }
        }
        @keyframes naaviBlink {
          0%, 46%, 54%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.1); }
        }
        @keyframes naaviBlinkTwice {
          0%, 10% { transform: scaleY(1); }
          26% { transform: scaleY(0.08); }
          42% { transform: scaleY(1); }
          58% { transform: scaleY(0.08); }
          74%, 100% { transform: scaleY(1); }
        }
        @keyframes naaviVisorPop {
          0% { opacity: 0; transform: scale(0.5); }
          70% { opacity: 1; transform: scale(1.08); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes naaviSwirlClockwise {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes naaviSwirlCounter {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes naaviGroundShadowScale {
          0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.75; }
          50% { transform: translateX(-50%) scale(0.82); opacity: 0.45; }
        }
        .naavi-float-body {
          animation: ${animate && floating ? 'naaviFloat 3.8s ease-in-out infinite' : 'none'};
          will-change: transform;
        }
        .naavi-ground-shadow {
          animation: ${animate && floating ? 'naaviGroundShadowScale 3.8s ease-in-out infinite' : 'none'};
          will-change: transform, opacity;
        }
        .naavi-swirl-group-1 {
          transform-origin: 50px 50px;
          animation: ${animate ? 'naaviSwirlClockwise 12s linear infinite' : 'none'};
          will-change: transform;
        }
        .naavi-swirl-group-2 {
          transform-origin: 50px 50px;
          animation: ${animate ? 'naaviSwirlCounter 16s linear infinite' : 'none'};
          will-change: transform;
        }
        .naavi-visor-in {
          animation: naaviVisorPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          transform-origin: 50px 46.5px;
        }
        .naavi-eye-left {
          transform-origin: 37px 46.5px;
          animation: ${eyeAnimation};
        }
        .naavi-eye-right {
          transform-origin: 63px 46.5px;
          animation: ${eyeAnimation};
        }
      `}</style>

      {hasShadow && (!isWaveMode || progressClamped > 0) && (
        <div
          className="naavi-ground-shadow"
          style={{
            position: 'absolute',
            bottom: '-8px',
            left: '50%',
            pointerEvents: 'none',
            zIndex: 0,
            width: `${Math.round(size * 0.68)}px`,
            height: `${Math.round(size * 0.12)}px`,
            transform: 'translateX(-50%)',
            borderRadius: '9999px',
            background:
              'radial-gradient(ellipse at center, rgba(50, 40, 120, 0.22) 0%, rgba(50, 40, 120, 0.08) 45%, rgba(0, 0, 0, 0) 75%)',
            filter: 'blur(3px)',
            opacity: isWaveMode ? Math.min(1, progressClamped / 60) : undefined,
            transition: 'opacity 0.2s ease-out',
          }}
        />
      )}

      <svg
        viewBox="0 0 100 100"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="naavi-float-body"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          borderRadius: '9999px',
        }}
      >
        <defs>
          <clipPath id={`naaviSphereClip-${uid}`}>
            <circle cx="50" cy="50" r="50" />
          </clipPath>
          <filter id={`meshBlur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <filter id={`naaviMono-${uid}`}>
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id={`waveGlow-${uid}`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id={`figmaPinkGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB99C0" />
            <stop offset="100%" stopColor="#EFADEB" />
          </linearGradient>
          <linearGradient id={`naaviVisorGrad-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF4FF" />
            <stop offset="42%" stopColor="#564EA3" />
            <stop offset="100%" stopColor="#5748AF" />
          </linearGradient>
          {isWaveMode && (
            <clipPath id={`naaviWaveClip-${uid}`}>
              <path
                transform={`translate(0, ${waterY})`}
                d="M -120 0 Q -105 -4.5 -90 0 T -60 0 T -30 0 T 0 0 T 30 0 T 60 0 T 90 0 T 120 0 T 150 0 T 180 0 T 210 0 T 240 0 L 240 160 L -120 160 Z"
              >
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from="0 0"
                  to="-60 0"
                  dur="1.6s"
                  repeatCount="indefinite"
                  additive="sum"
                />
              </path>
            </clipPath>
          )}
        </defs>

        {!isWaveMode ? (
          renderBotGraphics(false)
        ) : progressClamped <= 0 ? null : progressClamped >= 100 ? (
          renderBotGraphics(false)
        ) : (
          <>
            <g clipPath={`url(#naaviWaveClip-${uid})`}>{renderBotGraphics(false)}</g>
            <g clipPath={`url(#naaviSphereClip-${uid})`}>
              <path
                transform={`translate(0, ${waterY})`}
                d="M -120 0 Q -105 -4.5 -90 0 T -60 0 T -30 0 T 0 0 T 30 0 T 60 0 T 90 0 T 120 0 T 150 0 T 180 0 T 210 0 T 240 0"
                fill="none"
                stroke="#9AEEFE"
                strokeWidth="2.5"
                strokeOpacity="0.95"
                strokeLinecap="round"
                filter={`url(#waveGlow-${uid})`}
              >
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from="0 0"
                  to="-60 0"
                  dur="1.6s"
                  repeatCount="indefinite"
                  additive="sum"
                />
              </path>
            </g>
          </>
        )}
      </svg>
    </div>
  )
}
