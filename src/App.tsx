import React, { useState, useEffect } from "react"
import { VideoBackground } from "@/components/VideoBackground"
import { Navigation } from "@/components/Navigation"
import { HeroSection } from "@/components/HeroSection"
import { HeritageMap } from "@/components/HeritageMap"
import gsap from "gsap"

export function App() {
  const [route, setRoute] = useState<'home' | 'map'>(() => {
    // Check path or hash initially
    return window.location.pathname === '/heritage-map' || window.location.hash === '#map' ? 'map' : 'home'
  })

  // Synchronize history back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const isMap = window.location.pathname === '/heritage-map' || window.location.hash === '#map'
      setRoute(isMap ? 'map' : 'home')
    }
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
    }
  }, [])

  // Smooth cinematic transition trigger
  const navigateToMap = () => {
    const mainEl = document.querySelector('main')
    const navEl = document.querySelector('header')
    
    // Fade out landing page
    gsap.timeline()
      .to([mainEl, navEl], {
        opacity: 0,
        y: -10,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          // Change route
          window.history.pushState({}, '', '/heritage-map')
          setRoute('map')
          
          // Re-fade main element back in for the new route
          gsap.to(mainEl, { opacity: 1, y: 0, duration: 0.1 })
        }
      })
  }

  const navigateToHome = () => {
    window.history.pushState({}, '', '/')
    setRoute('home')
    
    // Fade home page back in
    setTimeout(() => {
      const mainEl = document.querySelector('main')
      const navEl = document.querySelector('header')
      gsap.fromTo([mainEl, navEl], 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
      )
    }, 100)
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background select-none flex flex-col justify-between">
      {route === 'home' && (
        <>
          {/* Cinematic Fullscreen Video with Parallax */}
          <VideoBackground />

          {/* Top Navigation */}
          <Navigation onNavigateToMap={navigateToMap} />

          {/* Main Content Sections */}
          <main className="flex-1 flex flex-col justify-center">
            <HeroSection onExplore={navigateToMap} />
          </main>
        </>
      )}

      {route === 'map' && (
        <HeritageMap active={true} onBackToHome={navigateToHome} />
      )}
    </div>
  )
}

export default App
