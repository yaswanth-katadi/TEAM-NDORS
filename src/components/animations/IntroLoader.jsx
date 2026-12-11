import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import logo from '../../assets/images/ndors-logo-optimized.png'
import './IntroLoader.css'

// Exact 4.00s synced sequence (matches previous timing)
const GAUGE_DURATION = 2150
const IGNITION_DELAY = 320
const SURGE_DELAY = 1100
const EXIT_DELAY = 1850

function SpeedometerSVG({ arcRef, needleRef, speedRef }) {
  const ticks = useMemo(() => {
    const cx = 180
    const cy = 165
    const totalTicks = 40
    const startDeg = 155
    const sweepDeg = 230

    return Array.from({ length: totalTicks + 1 }, (_, i) => {
      const ratio = i / totalTicks
      const angleDeg = startDeg + ratio * sweepDeg
      const rad = (angleDeg * Math.PI) / 180
      const isMajor = i % 4 === 0
      const isRedline = ratio >= 0.78

      const outerR = 114
      const innerR = isMajor ? 98 : 105

      return {
        key: i,
        x1: cx + Math.cos(rad) * innerR,
        y1: cy + Math.sin(rad) * innerR,
        x2: cx + Math.cos(rad) * outerR,
        y2: cy + Math.sin(rad) * outerR,
        isMajor,
        isRedline,
      }
    })
  }, [])

  return (
    <svg
      className="intro-speedo-svg"
      viewBox="0 0 360 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="speedoArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8f0b18" />
          <stop offset="62%" stopColor="#ff2a3c" />
          <stop offset="100%" stopColor="#ffd166" />
        </linearGradient>
        <filter id="speedoGlow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M 60.4 220.8 A 132 132 0 1 1 299.6 220.8"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M 69.43 216.56 A 122 122 0 1 1 290.57 216.56"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M 289.9 112.1 A 122 122 0 0 1 290.57 216.56"
        stroke="rgba(255,42,60,0.38)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        ref={arcRef}
        d="M 69.43 216.56 A 122 122 0 1 1 290.57 216.56"
        stroke="url(#speedoArcGrad)"
        strokeWidth="5.5"
        strokeLinecap="round"
        pathLength="100"
        strokeDasharray="100"
        strokeDashoffset="100"
        filter="url(#speedoGlow)"
      />

      {ticks.map((t) => (
        <line
          key={t.key}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          stroke={
            t.isRedline
              ? '#ff2a3c'
              : t.isMajor
              ? 'rgba(244,246,250,0.75)'
              : 'rgba(174,180,194,0.32)'
          }
          strokeWidth={t.isMajor ? 2 : 1.1}
          strokeLinecap="round"
        />
      ))}

      <circle
        cx="180"
        cy="165"
        r="76"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth="1"
        strokeDasharray="3 5"
      />

      <text
        ref={speedRef}
        x="180"
        y="138"
        textAnchor="middle"
        className="intro-speedo-readout"
      >
        000
      </text>
      <text
        x="180"
        y="153"
        textAnchor="middle"
        className="intro-speedo-unit"
      >
        KM/H // RPM
      </text>

      <g
        ref={needleRef}
        style={{
          transformOrigin: '180px 165px',
          transform: 'rotate(-115deg)',
        }}
      >
        <polygon
          points="177.2,172 182.8,172 180.9,62 179.1,62"
          fill="#ff2a3c"
          filter="url(#speedoGlow)"
        />
        <line
          x1="180"
          y1="165"
          x2="180"
          y2="68"
          stroke="#ffd166"
          strokeWidth="1"
          opacity="0.85"
        />
      </g>

      <circle cx="180" cy="165" r="11" fill="#10131a" stroke="#ff2a3c" strokeWidth="2.2" />
      <circle cx="180" cy="165" r="4" fill="#f4f6fa" />
    </svg>
  )
}

function FrontBuggySVG({ lightsOn, launching }) {
  return (
    <svg
      className={`intro-buggy-svg${lightsOn ? ' is-lit' : ''}${launching ? ' is-launching' : ''}`}
      viewBox="0 0 600 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="headlightCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="28%" stopColor="#fff4d6" stopOpacity="0.94" />
          <stop offset="58%" stopColor="#ff2a3c" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ff2a3c" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="beamConeGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
          <stop offset="35%" stopColor="#ffe4b5" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#ff2a3c" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="anamorphicFlare" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#ff2a3c" stopOpacity="0" />
          <stop offset="25%" stopColor="#ff2a3c" stopOpacity="0.58" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="75%" stopColor="#ff2a3c" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#ff2a3c" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="groundGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff2a3c" stopOpacity="0.4" />
          <stop offset="60%" stopColor="#b51220" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#050608" stopOpacity="0" />
        </radialGradient>

        <filter id="beamBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <ellipse cx="300" cy="296" rx="235" ry="18" fill="#030406" opacity="0.95" />
      <ellipse
        className="buggy-ground-glow"
        cx="300"
        cy="296"
        rx="220"
        ry="24"
        fill="url(#groundGlow)"
      />

      <g className="buggy-chassis-body">
        {/* Left Knobby Tire */}
        <g>
          <rect x="82" y="162" width="66" height="128" rx="14" fill="#0d1016" stroke="#282f3d" strokeWidth="2.2" />
          {[174, 192, 210, 228, 246, 264].map((y) => (
            <g key={`lt-${y}`}>
              <rect x="77" y={y} width="7" height="10" rx="2" fill="#1d222d" />
              <rect x="146" y={y} width="7" height="10" rx="2" fill="#1d222d" />
              <line x1="92" y1={y + 5} x2="138" y2={y + 5} stroke="#1a1f29" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
        </g>

        {/* Right Knobby Tire */}
        <g>
          <rect x="452" y="162" width="66" height="128" rx="14" fill="#0d1016" stroke="#282f3d" strokeWidth="2.2" />
          {[174, 192, 210, 228, 246, 264].map((y) => (
            <g key={`rt-${y}`}>
              <rect x="447" y={y} width="7" height="10" rx="2" fill="#1d222d" />
              <rect x="516" y={y} width="7" height="10" rx="2" fill="#1d222d" />
              <line x1="462" y1={y + 5} x2="508" y2={y + 5} stroke="#1a1f29" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
        </g>

        {/* Double-Wishbone Suspension Arms */}
        <g stroke="#64748b" strokeWidth="4" strokeLinecap="round">
          <line x1="212" y1="204" x2="148" y2="212" />
          <line x1="216" y1="238" x2="148" y2="244" />
          <line x1="388" y1="204" x2="452" y2="212" />
          <line x1="384" y1="238" x2="452" y2="244" />
        </g>

        {/* Red Coilover Shocks */}
        <g>
          <line x1="222" y1="168" x2="176" y2="232" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="213" y1="181" x2="188" y2="216" stroke="#ff2a3c" strokeWidth="7.5" strokeDasharray="4 4" strokeLinecap="round" />
          <line x1="378" y1="168" x2="424" y2="232" stroke="#cbd5e1" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="387" y1="181" x2="412" y2="216" stroke="#ff2a3c" strokeWidth="7.5" strokeDasharray="4 4" strokeLinecap="round" />
        </g>

        {/* Front Skid Plate & Lower Chassis */}
        <path
          d="M 218 232 L 382 232 L 362 268 L 238 268 Z"
          fill="#12161f"
          stroke="#333c4d"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="254" y1="254" x2="346" y2="254" stroke="#ff2a3c" strokeWidth="2.6" strokeLinecap="round" />

        {/* Cockpit Silhouette */}
        <path
          d="M 272 138 L 280 96 C 282 88 318 88 320 96 L 328 138 Z"
          fill="#0c0f15"
          stroke="#232936"
          strokeWidth="1.6"
        />
        <ellipse cx="300" cy="142" rx="18" ry="11" fill="none" stroke="#3c4456" strokeWidth="2.4" />

        {/* Front Nose Cowl */}
        <path
          d="M 206 164 L 234 148 L 366 148 L 394 164 L 384 232 L 216 232 Z"
          fill="#131720"
          stroke="#2f3747"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 258 148 L 274 222 L 326 222 L 342 148" fill="#0d1017" stroke="#283040" strokeWidth="1.5" />
        <line x1="300" y1="154" x2="300" y2="218" stroke="#c8102e" strokeWidth="2.2" opacity="0.85" />

        {/* Tubular BAJA Rollcage */}
        <g className="buggy-rollcage" stroke="#e3182b" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 226 68 L 374 68 L 402 156 L 386 232" />
          <path d="M 226 68 L 198 156 L 214 232" />
          <line x1="205" y1="146" x2="395" y2="146" strokeWidth="4.2" />
          <path d="M 212 222 L 234 244 L 366 244 L 388 222" stroke="#cbd5e1" strokeWidth="3.6" />
          <line x1="212" y1="112" x2="238" y2="68" strokeWidth="3.2" />
          <line x1="388" y1="112" x2="362" y2="68" strokeWidth="3.2" />
        </g>

        {/* Roof LED Lightbar */}
        <rect x="248" y="54" width="104" height="12" rx="4" fill="#12161f" stroke="#3a4254" strokeWidth="1.6" />
        {[258, 274, 290, 306, 322, 338].map((x) => (
          <rect
            key={`pod-${x}`}
            className="buggy-lightbar-pod"
            x={x}
            y="57"
            width="8"
            height="6"
            rx="1.5"
            fill="#282f3d"
          />
        ))}

        {/* Headlight Pod Housings */}
        <g>
          <circle cx="218" cy="176" r="17" fill="#0c0f15" stroke="#3d4659" strokeWidth="2.4" />
          <circle cx="218" cy="176" r="11" className="buggy-headlight-lens" fill="#1c222e" />

          <circle cx="382" cy="176" r="17" fill="#0c0f15" stroke="#3d4659" strokeWidth="2.4" />
          <circle cx="382" cy="176" r="11" className="buggy-headlight-lens" fill="#1c222e" />
        </g>
      </g>

      {/* Volumetric Beams & Enlarging Headlight Cores */}
      <g className="buggy-lights-fx">
        <polygon
          points="218,176 92,332 308,332"
          fill="url(#beamConeGrad)"
          filter="url(#beamBlur)"
        />
        <polygon
          points="382,176 292,332 508,332"
          fill="url(#beamConeGrad)"
          filter="url(#beamBlur)"
        />

        <ellipse cx="300" cy="60" rx="74" ry="16" fill="url(#headlightCore)" opacity="0.72" />
        <rect x="190" y="58" width="220" height="4" fill="url(#anamorphicFlare)" opacity="0.8" />

        {/* Left Headlight Surge Group */}
        <g className="buggy-headlight-surge buggy-headlight-surge-left">
          <circle cx="218" cy="176" r="56" fill="url(#headlightCore)" />
          <rect x="52" y="173" width="332" height="6" fill="url(#anamorphicFlare)" />
        </g>

        {/* Right Headlight Surge Group */}
        <g className="buggy-headlight-surge buggy-headlight-surge-right">
          <circle cx="382" cy="176" r="56" fill="url(#headlightCore)" />
          <rect x="216" y="173" width="332" height="6" fill="url(#anamorphicFlare)" />
        </g>
      </g>
    </svg>
  )
}

function IntroLoader({ onComplete }) {
  // Phases: 'gauge' -> 'buggy' -> 'lights' -> 'launch' -> 'done'
  const [phase, setPhase] = useState('gauge')

  const arcRef = useRef(null)
  const needleRef = useRef(null)
  const speedRef = useRef(null)
  const barRef = useRef(null)
  const pctRef = useRef(null)

  useEffect(() => {
    let rafId = 0
    const timers = []
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const raw = Math.min(elapsed / GAUGE_DURATION, 1)

      const eased =
        raw < 0.72
          ? (1 - Math.pow(1 - raw / 0.72, 2.2)) * 0.78
          : 0.78 + Math.pow((raw - 0.72) / 0.28, 1.35) * 0.22

      const pct = Math.min(100, Math.round(eased * 100))
      const kmh = Math.min(140, Math.round(eased * 140))
      const needleDeg = -115 + eased * 230

      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = String(100 - eased * 100)
      }
      if (needleRef.current) {
        needleRef.current.style.transform = `rotate(${needleDeg}deg)`
      }
      if (speedRef.current) {
        speedRef.current.textContent = String(kmh).padStart(3, '0')
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(pct).padStart(3, '0')}%`
      }

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        setPhase('buggy')

        timers.push(
          window.setTimeout(() => setPhase('lights'), IGNITION_DELAY),
          window.setTimeout(() => setPhase('launch'), SURGE_DELAY),
          window.setTimeout(() => setPhase('done'), EXIT_DELAY)
        )
      }
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  const showGauge = phase === 'gauge'
  const showBuggy = phase === 'buggy' || phase === 'lights' || phase === 'launch'
  const lightsOn = phase === 'lights' || phase === 'launch'
  const isLaunching = phase === 'launch'

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {phase !== 'done' && (
        <motion.div
          className={`intro-loader${isLaunching ? ' is-launching' : ''}`}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          <span className="intro-ambient-glow" aria-hidden="true" />
          <span className="intro-corner intro-corner-tl" aria-hidden="true" />
          <span className="intro-corner intro-corner-br" aria-hidden="true" />

          <motion.img
            src={logo}
            alt="NDORS Racing"
            className="intro-corner-logo"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: isLaunching ? 0 : 1, y: 0 }}
            transition={{ duration: 0.45 }}
          />

          {/* STAGE 1: SPEEDOMETER */}
          <AnimatePresence mode="wait">
            {showGauge && (
              <motion.div
                key="stage-gauge"
                className="intro-stage-gauge"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: 0.86,
                  y: -14,
                  transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] },
                }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpeedometerSVG
                  arcRef={arcRef}
                  needleRef={needleRef}
                  speedRef={speedRef}
                />

                <div className="intro-title">
                  <span>TEAM</span>
                  <span className="intro-title-dash">-</span>
                  <span className="intro-title-red">NDORS</span>
                </div>

                <p className="intro-tagline">ENGINEERING BEYOND LIMITS</p>

                <div className="intro-location">
                  <span />
                  NIT DURGAPUR
                  <span />
                </div>

                <div className="intro-loader-bar-wrap">
                  <div className="intro-loader-meta">
                    <span className="intro-loading-label">LOADING...</span>
                    <span
                      ref={pctRef}
                      className="intro-loading-pct font-numeric"
                      data-numeric
                    >
                      000%
                    </span>
                  </div>
                  <div className="intro-bar-track">
                    <span ref={barRef} className="intro-bar-fill" />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STAGE 2 & 3: FRONT BAJA BUGGY + ENLARGING HEADLIGHTS SURGE */}
            {showBuggy && (
              <motion.div
                key="stage-buggy"
                className="intro-stage-buggy"
                initial={{ opacity: 0, scale: 0.88, y: 18 }}
                animate={{
                  opacity: 1,
                  scale: isLaunching ? 1.42 : 1,
                  y: isLaunching ? -8 : 0,
                }}
                transition={{
                  duration: isLaunching ? 0.72 : 0.42,
                  ease: isLaunching ? [0.45, 0, 0.2, 1] : [0.22, 1, 0.36, 1],
                }}
              >
                <div className="intro-buggy-frame">
                  <FrontBuggySVG lightsOn={lightsOn} launching={isLaunching} />

                  {/* Twin Viewport-Filling Headlight Bloom Orbs (expand straight out of both pods) */}
                  <span
                    className={`intro-beam-orb intro-beam-orb-left${lightsOn ? ' is-lit' : ''}${isLaunching ? ' is-surging' : ''}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`intro-beam-orb intro-beam-orb-right${lightsOn ? ' is-lit' : ''}${isLaunching ? ' is-surging' : ''}`}
                    aria-hidden="true"
                  />
                </div>

                <motion.div
                  className="intro-ignition-caption"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: lightsOn && !isLaunching ? 1 : 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="intro-ignition-dot" />
                  IGNITION ONLINE // TEAM NDORS
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Final Seamless High-Beam Veil (dissolves cleanly into Home page) */}
          <span
            className={`intro-launch-veil${isLaunching ? ' is-active' : ''}`}
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroLoader