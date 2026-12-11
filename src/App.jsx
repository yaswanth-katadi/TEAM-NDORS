import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import FluxLines from './components/backgrounds/FluxLines'
import './components/backgrounds/FluxLines.css'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import IntroLoader from './components/animations/IntroLoader'
import CineTransition from './components/animations/CineTransition'
import useSmoothScroll from './hooks/useSmoothScroll'
import useScrollAnimations from './hooks/useScrollAnimations'

const Home = lazy(() => import('./pages/Home'))
const Teams = lazy(() => import('./pages/Teams'))
const Achievements = lazy(() => import('./pages/Achievements'))
const Alumni = lazy(() => import('./pages/Alumni'))
const Domains = lazy(() => import('./pages/Domains'))

class RouteErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false })
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          style={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            padding: '32px 20px',
            textAlign: 'center',
            color: '#f4f6fa',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-technical, monospace)',
              fontSize: '11px',
              letterSpacing: '0.18em',
              color: '#ff2a3c',
              textTransform: 'uppercase',
            }}
          >
            TELEMETRY LINK LOST // OFFLINE
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-heading, "Syncopate", sans-serif)',
              fontSize: 'clamp(16px, 2.5vw, 24px)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            SECTOR UNREACHABLE
          </h2>
          <p
            style={{
              maxWidth: '420px',
              fontSize: '14px',
              lineHeight: 1.6,
              color: '#9ba3b6',
              margin: 0,
            }}
          >
            Check your internet connection and retry loading this route.
          </p>
          <button
            type="button"
            onClick={this.handleRetry}
            style={{
              marginTop: '8px',
              padding: '10px 22px',
              background: 'rgba(255, 42, 60, 0.14)',
              border: '1px solid #ff2a3c',
              color: '#f4f6fa',
              fontFamily: 'var(--font-heading, "Syncopate", sans-serif)',
              fontSize: '11px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            RETRY ROUTE
          </button>
        </section>
      )
    }

    return this.props.children
  }
}

const pageVariants = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
}

function AnimatedRoutes() {
  const location = useLocation()

  useEffect(() => {
    window.__lenis?.scrollTo(0, { immediate: true })

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })

    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <RouteErrorBoundary resetKey={location.pathname}>
          <Suspense fallback={null}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/domains" element={<Domains />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/alumni" element={<Alumni />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  const location = useLocation()
  const [introComplete, setIntroComplete] = useState(
    () => location.pathname !== '/'
  )
  const prevPathRef = useRef(location.pathname)

  const [transition, setTransition] = useState({
    active: false,
    from: location.pathname,
    to: location.pathname,
  })

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  const handleTransitionComplete = useCallback(() => {
    setTransition((prev) => ({ ...prev, active: false }))
  }, [])

  useSmoothScroll()
  useScrollAnimations()

  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      const fromPath = prevPathRef.current
      const toPath = location.pathname
      prevPathRef.current = toPath

      const rafId = requestAnimationFrame(() => {
        setTransition({
          active: true,
          from: fromPath,
          to: toPath,
        })
      })

      return () => cancelAnimationFrame(rafId)
    }
  }, [location.pathname])

  const showIntro = !introComplete && location.pathname === '/'

  return (
    <div className="app-shell">
      <div
        className="global-flux-bg"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100lvh',
          minHeight: '100vh',
          zIndex: 0,
          pointerEvents: 'none',
          backgroundColor: '#06070a',
          transform: 'translateZ(0)',
        }}
        aria-hidden="true"
      >
        {!showIntro && (
          <FluxLines
            colors={['#c20000', '#690000', '#580000']}
            mouseInteraction={false}
            clickSwirl={false}
          />
        )}
      </div>

      <div className="app-foreground" style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>

      <CineTransition
        isActive={transition.active}
        fromPath={transition.from}
        toPath={transition.to}
        duration={3200}
        minDuration={3000}
        loop={true}
        onComplete={handleTransitionComplete}
      />

      {showIntro && (
        <IntroLoader onComplete={handleIntroComplete} />
      )}
    </div>
  )
}

export default App