import { useEffect, useRef } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Credits } from './pages/Credits'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const isFirstLoad = useRef(true)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    // Opening or refreshing the site always lands on the hero.
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      if (window.location.hash) {
        window.history.replaceState(null, '', pathname || '/')
      }
      window.scrollTo(0, 0)
      return
    }

    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    const id = decodeURIComponent(hash.replace(/^#/, ''))
    const scrollToHash = () => {
      const target = document.getElementById(id)
      if (!target) return false
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return true
    }

    if (scrollToHash()) return

    const retryA = window.setTimeout(scrollToHash, 50)
    const retryB = window.setTimeout(scrollToHash, 200)
    return () => {
      window.clearTimeout(retryA)
      window.clearTimeout(retryB)
    }
  }, [pathname, hash])

  return null
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/credits" element={<Credits />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SpeedInsights />
    </BrowserRouter>
  )
}
