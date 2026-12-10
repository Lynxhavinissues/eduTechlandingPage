import React, { lazy, Suspense, useEffect, useState } from 'react'
import HeroSection from './components/HeroSection'
import StagesSection from './components/StagesSection'
import ApproachSection from './components/ApproachSection'
import AICapabilitiesSection from './components/AICapabilitiesSection'
import SyllabusSection from './components/SyllabusSection'
import FooterSection from './components/FooterSection'
import CursorBot from './components/CursorBot'

const LandingPageForAds = lazy(() => import('./pages/LandingPageForAds'))

function isLandingPageRoute(pathname) {
  return pathname.replace(/\/+$/, '').toLowerCase() === '/landingpageforads'
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  if (isLandingPageRoute(pathname)) {
    return (
      <Suspense fallback={null}>
        <LandingPageForAds />
      </Suspense>
    )
  }

  return (
    <main>
      <CursorBot />
      <HeroSection />
      <StagesSection />
      <ApproachSection />
      <AICapabilitiesSection />
      <SyllabusSection />
      <FooterSection />
    </main>
  )
}
