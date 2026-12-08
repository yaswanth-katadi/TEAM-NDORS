import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import logo from '../../assets/images/ndors-logo-optimized.png'
import './IntroLoader.css'

const BOOT_STEPS = [
  'INITIALIZING CHASSIS TELEMETRY',
  'CALIBRATING POWERTRAIN & SUSPENSION',
  'SYNCING NIT DURGAPUR RACING DATA',
  'SYSTEMS ONLINE // READY TO LAUNCH',
]

function IntroLoader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    let pageReady = document.readyState === 'complete'
    let finished = false
    const startTime = Date.now()
    let completionTimer

    const minimumDuration = 2200

    const handlePageReady = () => {
      pageReady = true
    }

    if (!pageReady) {
      window.addEventListener('load', handlePageReady, { once: true })
    }

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const eased = 1 - Math.pow(1 - Math.min(elapsed / minimumDuration, 1), 2.2)
      const nextProgress = Math.min(94, Math.floor(eased * 94))

      setProgress(nextProgress)

      if (pageReady && elapsed >= minimumDuration && !finished) {
        finished = true
        clearInterval(interval)
        setProgress(100)

        completionTimer = setTimeout(() => {
          setIsVisible(false)
        }, 380)
      }
    }, 50)

    return () => {
      clearInterval(interval)
      clearTimeout(completionTimer)
      window.removeEventListener('load', handlePageReady)
    }
  }, [])

  const stepIndex = Math.min(
    BOOT_STEPS.length - 1,
    Math.floor((progress / 100) * BOOT_STEPS.length)
  )

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          className="intro-loader"
          initial={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            opacity: 0,
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Background video */}
          <video
            className="intro-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          >
            <source src="/videos/ndors-intro.mp4" type="video/mp4" />
          </video>

          <div className="intro-overlay" />
          <div className="intro-grid" />
          <div className="intro-scanline" />
          <div className="intro-red-atmosphere" />

          {/* Top telemetry header */}
          <div className="intro-top-hud">
            <span>SYS // BAJA-SAE-IND</span>
            <span className="intro-live-badge">
              <i /> TELEMETRY LINK ACTIVE
            </span>
            <span>NITDGP // 23.5477° N</span>
          </div>

          {/* Center Emblem & Title */}
          <div className="intro-content">
            <motion.div
              className="intro-emblem-stage"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="intro-ring intro-ring-outer" />
              <div className="intro-ring intro-ring-inner" />
              <img
                src={logo}
                alt="NDORS Racing"
                className="intro-logo"
              />
            </motion.div>

            <motion.h1
              className="intro-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              <span>TEAM</span>{' '}
              <span className="intro-title-red">NDORS</span>
            </motion.h1>

            <motion.div
              className="intro-location"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.7 }}
            >
              <span />
              NIT DURGAPUR
              <span />
            </motion.div>

            <motion.p
              className="intro-tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              ENGINEERING <strong>BEYOND LIMITS.</strong>
            </motion.p>

            {/* Telemetry Progress Gauge */}
            <motion.div
              className="intro-progress-section"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <div className="intro-progress-info">
                <span className="intro-boot-status">{BOOT_STEPS[stepIndex]}</span>
                <span className="intro-percentage">
                  {String(progress).padStart(3, '0')}
                  <small>%</small>
                </span>
              </div>

              <div
                className="intro-progress-track"
                role="progressbar"
                aria-label="Loading"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <div
                  className="intro-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>
          </div>

          {/* Corner HUD brackets */}
          <div className="intro-corner intro-corner-tl" />
          <div className="intro-corner intro-corner-tr" />
          <div className="intro-corner intro-corner-bl" />
          <div className="intro-corner intro-corner-br" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default IntroLoader