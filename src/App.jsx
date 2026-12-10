import React, { lazy, Suspense, useEffect, useState } from 'react'
import HeroSection from './components/HeroSection'
import StagesSection from './components/StagesSection'
import ApproachSection from './components/ApproachSection'
import AICapabilitiesSection from './components/AICapabilitiesSection'
import SyllabusSection from './components/SyllabusSection'
import FooterSection from './components/FooterSection'
import CursorBot from './components/CursorBot'

const LandingPageForAds = lazy(() => import('./pages/LandingPageForAds'))
const LandingPage2forAds = lazy(() => import('./pages/LandingPage2forAds'))
const KodeFaber2ndAd = lazy(() => import('./pages/KodeFaber2ndAd'))

function isLandingPageRoute(pathname) {
  return pathname.replace(/\/+$/, '').toLowerCase() === '/landingpageforads'
}

function isLandingPage2Route(pathname) {
  return pathname.replace(/\/+$/, '').toLowerCase() === '/landingpage2forads'
}

function isKodeFaber2ndAdRoute(pathname) {
  return pathname.replace(/\/+$/, '').toLowerCase() === '/kodefaber2ndad'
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

  if (isLandingPage2Route(pathname)) {
    return (
      <Suspense fallback={null}>
        <LandingPage2forAds />
      </Suspense>
    )
  }

  if (isKodeFaber2ndAdRoute(pathname)) {
    return (
      <Suspense fallback={null}>
        <KodeFaber2ndAd />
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
