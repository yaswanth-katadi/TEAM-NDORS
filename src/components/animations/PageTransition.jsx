import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls } from 'framer-motion'
import './PageTransition.css'

const ROUTE_DATA = {
  '/': {
    sector: 'SECTOR 00',
    title: 'COMMAND TELEMETRY',
    status: 'CHASSIS & TRACK DATA ONLINE',
    code: 'SYS.00',
  },
  '/teams': {
    sector: 'SECTOR 01',
    title: 'RACING CREW & UNITS',
    status: 'ENGINEERING ROSTER SYNCHRONIZED',
    code: 'CREW.01',
  },
  '/domains': {
    sector: 'SECTOR 02',
    title: 'ENGINEERING DOMAINS',
    status: 'SUBSYSTEM BLUEPRINTS LOADED',
    code: 'ENG.02',
  },
  '/achievements': {
    sector: 'SECTOR 03',
    title: 'PODIUM & HONORS ARCHIVE',
    status: 'COMPETITION RECORDS VERIFIED',
    code: 'RACE.03',
  },
  '/alumni': {
    sector: 'SECTOR 04',
    title: 'ALUMNI & HERITAGE VAULT',
    status: 'LEGACY TELEMETRY RESTORED',
    code: 'ARC.04',
  },
}

const TRANSITION_DURATION = 5.4

function getRouteMeta(pathname) {
  return (
    ROUTE_DATA[pathname] || {
      sector: 'SECTOR 99',
      title: (pathname.replace('/', '') || 'NDORS').toUpperCase(),
      status: 'SYSTEM LINK ESTABLISHED',
      code: 'LINK.99',
    }
  )
}

function PageTransition({ pathname }) {
  const previousPath = useRef(pathname)
  const [info, setInfo] = useState(() => getRouteMeta(pathname))

  const curtainControls = useAnimationControls()
  const beamControls = useAnimationControls()
  const hudControls = useAnimationControls()
  const meterControls = useAnimationControls()
  const footerControls = useAnimationControls()

  useEffect(() => {
    if (previousPath.current === pathname) return
    previousPath.current = pathname
    setInfo(getRouteMeta(pathname))

    curtainControls.start({
      clipPath: [
        'inset(0% 100% 0% 0%)',
        'inset(0% 0% 0% 0%)',
        'inset(0% 0% 0% 0%)',
        'inset(0% 0% 0% 100%)',
      ],
      opacity: [0.96, 1, 1, 0],
      transition: {
        duration: TRANSITION_DURATION,
        times: [0, 0.16, 0.82, 1],
        ease: [0.22, 1, 0.36, 1],
      },
    })

    beamControls.start({
      left: ['-6%', '50%', '106%'],
      opacity: [0, 1, 0],
      transition: {
        duration: TRANSITION_DURATION * 0.78,
        delay: 0.25,
        times: [0, 0.5, 1],
        ease: [0.37, 0, 0.63, 1],
      },
    })

    hudControls.start({
      opacity: [0, 1, 1, 0],
      scale: [0.94, 1, 1, 0.96],
      y: [12, 0, 0, -10],
      transition: {
        duration: TRANSITION_DURATION,
        times: [0, 0.15, 0.84, 1],
        ease: [0.22, 1, 0.36, 1],
      },
    })

    meterControls.start({
      scaleX: [0, 1, 1],
      transition: {
        duration: TRANSITION_DURATION * 0.8,
        delay: 0.2,
        times: [0, 0.85, 1],
        ease: [0.22, 1, 0.36, 1],
      },
    })

    footerControls.start({
      opacity: [0, 0.92, 0.92, 0],
      y: [10, 0, 0, 8],
      transition: {
        duration: TRANSITION_DURATION,
        times: [0, 0.15, 0.84, 1],
        ease: [0.22, 1, 0.36, 1],
      },
    })
  }, [pathname, curtainControls, beamControls, hudControls, meterControls, footerControls])

  return (
    <div className="cine-transition" aria-hidden="true">
      <motion.div
        className="cine-curtain"
        initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 }}
        animate={curtainControls}
      >
        <motion.div
          className="cine-beam"
          initial={{ left: '-6%', opacity: 0 }}
          animate={beamControls}
        />

        <motion.div
          className="cine-hud-center"
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={hudControls}
        >
          <div className="cine-ring-outer" />
          <div className="cine-ring-inner" />
          <div className="cine-crosshair cine-crosshair-top" />
          <div className="cine-crosshair cine-crosshair-bottom" />

          <div className="cine-hud-card">
            <span className="cine-corner cine-tl" />
            <span className="cine-corner cine-tr" />
            <span className="cine-corner cine-bl" />
            <span className="cine-corner cine-br" />

            <div className="cine-hud-top-row">
              <span className="cine-sector-tag">{info.sector}</span>
              <span className="cine-pulse-dot" />
              <span className="cine-brand-tag">NDORS // NITDGP</span>
              <span className="cine-code-tag">{info.code}</span>
            </div>

            <div className="cine-hud-title">{info.title}</div>
            <div className="cine-hud-status">{info.status}</div>

            <div className="cine-meter-track">
              <motion.div
                className="cine-meter-fill"
                initial={{ scaleX: 0 }}
                animate={meterControls}
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="cine-footer-bar"
          initial={{ opacity: 0, y: 10 }}
          animate={footerControls}
        >
          <span>OFF-ROAD BAJA TELEMETRY</span>
          <span>ENGINEERING BEYOND LIMITS</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default PageTransition