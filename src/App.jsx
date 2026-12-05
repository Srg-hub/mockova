import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Landing from './pages/Landing.jsx'
import DesignSystem from './pages/DesignSystem.jsx'

function useHashRoute() {
  const [route, setRoute] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setRoute(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

// Smooth scrolling for marketing pages only (design-system rule), and never under reduced motion.
function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(2, -10 * t) })
    let id
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [enabled])
}

export default function App() {
  const route = useHashRoute()
  const isDesign = route === '#/design'
  useSmoothScroll(!isDesign)
  return isDesign ? <DesignSystem /> : <Landing />
}
