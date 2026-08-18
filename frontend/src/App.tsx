import React from "react"
import { VideoBackground } from "@/components/VideoBackground"
import { Navigation } from "@/components/Navigation"
import { HeroSection } from "@/components/HeroSection"
import { HeritageMap } from "@/components/HeritageMap"

export function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background select-none flex flex-col justify-between">
      {/* Cinematic Fullscreen Video with Parallax */}
      <VideoBackground />

      {/* Top Navigation */}
      <Navigation />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col justify-center">
        <HeroSection />
        <HeritageMap />
      </main>
    </div>
  )
}

export default App

