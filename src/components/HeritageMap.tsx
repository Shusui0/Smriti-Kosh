import React, { useState, useEffect, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import { EarthGlobe, EarthGlobeHandle } from "./heritage-map/EarthGlobe"
import { CountryPanel } from "./heritage-map/CountryPanel"
import { HeritageGraph } from "./heritage-map/HeritageGraph"
import { InfoPanel } from "./heritage-map/InfoPanel"
import { countriesList, getHeritageGraphData, GraphNode, CountryData } from "./heritage-map/data"
import { ArrowLeft } from "lucide-react"
import gsap from "gsap"

class CanvasErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(error: any, errorInfo: any) {
    console.error("[Smriti Kosha] Canvas Error Boundary caught error:", error, errorInfo)
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-[#02050f] text-white p-6 text-center">
          <p className="font-serif text-lg text-muted-foreground">Ambient orbit failed to load. You can still access regional databases.</p>
        </div>
      )
    }
    return this.props.children
  }
}

interface HeritageMapProps {
  onBackToHome?: () => void;
  active: boolean;
}

export const HeritageMap: React.FC<HeritageMapProps> = ({ onBackToHome, active }) => {
  const [activeCountry, setActiveCountry] = useState<CountryData | null>(null)
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)
  const [isZoomed, setIsZoomed] = useState(false)
  const [showGraph, setShowGraph] = useState(false)

  const earthGlobeRef = useRef<EarthGlobeHandle>(null)
  const globeContainerRef = useRef<HTMLDivElement>(null)
  const graphContainerRef = useRef<HTMLDivElement>(null)
  const uiContainerRef = useRef<HTMLDivElement>(null)

  // Handle back to globe orbit
  const handleReset = () => {
    // Fade out graph
    gsap.to(graphContainerRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        setShowGraph(false)
        setActiveCountry(null)
        setSelectedNode(null)
        setIsZoomed(false)
        
        // Fade in globe container
        gsap.to(globeContainerRef.current, {
          opacity: 1,
          duration: 0.8,
          ease: "power2.out"
        })
      }
    })
  }

  // Triggered when user clicks "Explore Memory Graph" in the Country Information Panel
  const handleExploreGraph = () => {
    if (!activeCountry) return
    if (earthGlobeRef.current) {
      earthGlobeRef.current.diveIntoGraph(activeCountry)
    }
  }

  // Triggered when the GSAP camera plunge & dissolve finishes
  const handleDiveComplete = () => {
    gsap.to(globeContainerRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: "power2.inOut",
      onComplete: () => {
        setShowGraph(true)
        gsap.fromTo(graphContainerRef.current, 
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1.2, ease: "elastic.out(1, 0.75)" }
        )
      }
    })
  }

  // Header fade-in on mount
  useEffect(() => {
    if (active) {
      gsap.fromTo(uiContainerRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" }
      )
    }
  }, [active])

  // Breadcrumbs navigation
  const getBreadcrumbs = () => {
    const crumbs = ["World"]
    if (activeCountry) {
      crumbs.push(activeCountry.name)
    }
    if (selectedNode && selectedNode.type !== "country") {
      crumbs.push(selectedNode.label)
    }
    return crumbs
  }

  if (!active) return null

  return (
    <div className="fixed inset-0 w-full h-full bg-[#02050f] z-30 flex flex-col overflow-hidden select-none font-body">
      {/* Background Starless Cinematic Dark Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#010206] pointer-events-none z-10" />

      {/* Top Header Overlay */}
      <div 
        ref={uiContainerRef}
        className="absolute top-0 left-0 w-full z-40 px-8 py-6 flex justify-between items-center pointer-events-none"
      >
        <div className="flex items-center gap-6 pointer-events-auto">
          <button
            onClick={showGraph ? handleReset : onBackToHome}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-white transition-colors duration-300 liquid-glass border border-white/5 px-4 py-2 rounded-full cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {showGraph ? "Back to Orbit" : "Home"}
          </button>

          {/* Room status */}
          <div className="hidden sm:flex items-center gap-2 text-xs tracking-widest text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Museum Room: {showGraph ? `${activeCountry?.name} Living Archive` : activeCountry ? `${activeCountry.name} Briefing` : "Global Scan"}</span>
          </div>
        </div>

        {/* Dynamic Navigation Indicator */}
        <div className="text-[10px] sm:text-xs text-muted-foreground tracking-[0.2em] uppercase font-light">
          {getBreadcrumbs().join("  >  ")}
        </div>
      </div>

      {/* View 1: 3D Earth Globe Canvas (Occupies ~45% of viewport and left-centered) */}
      <div 
        ref={globeContainerRef}
        className="w-full h-full absolute inset-0 z-20"
      >
        <CanvasErrorBoundary>
          <Canvas
            shadows
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            dpr={[1, 2]}
            camera={{ fov: 42 }}
          >
            <Suspense fallback={null}>
              <EarthGlobe 
                ref={earthGlobeRef}
                onSelectCountry={setActiveCountry}
                activeCountry={activeCountry}
                isZoomed={isZoomed}
                setIsZoomed={setIsZoomed}
                onDiveComplete={handleDiveComplete}
              />
            </Suspense>
          </Canvas>
        </CanvasErrorBoundary>
        
        {/* Subtle instructions overlay when no country is actively selected */}
        {!isZoomed && !activeCountry && (
          <div className="absolute bottom-10 left-12 text-left pointer-events-none z-30 space-y-1.5 animate-fade-rise">
            <h3 className="font-serif text-2xl font-light text-white tracking-wide">
              Explore Living Memory
            </h3>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-light">
              Rotate the globe & click an illuminated region to inspect
            </p>
          </div>
        )}
      </div>

      {/* Stage 1 Information Panel: Country Summary on the Right */}
      {!showGraph && activeCountry && (
        <CountryPanel
          country={activeCountry}
          onClose={() => setActiveCountry(null)}
          onExploreGraph={handleExploreGraph}
        />
      )}

      {/* Stage 2: Heritage Knowledge Graph (React Flow) */}
      {showGraph && (
        <div 
          ref={graphContainerRef}
          className="w-full h-full absolute inset-0 z-20"
        >
          <HeritageGraph
            countryId={activeCountry?.id || "india"}
            onSelectNode={setSelectedNode}
            selectedNode={selectedNode}
          />
        </div>
      )}

      {/* Stage 2 Node Detail Panel */}
      {showGraph && selectedNode && (
        <InfoPanel
          node={selectedNode}
          countryColor={activeCountry?.color || "#ffffff"}
          breadcrumbs={getBreadcrumbs()}
          onClose={() => setSelectedNode(null)}
        />
      )}
    </div>
  )
}

export default HeritageMap
