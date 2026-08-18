import React, { Component, ReactNode, useRef, useState, useEffect, useMemo, forwardRef, useImperativeHandle } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { useTexture, Html, OrbitControls } from "@react-three/drei"
import * as THREE from "three"
import gsap from "gsap"
import { feature, mesh } from "topojson-client"
import { geoCentroid } from "d3-geo"
import worldAtlasData from "world-atlas/countries-110m.json"
import { countriesList, CountryData } from "./data"
import { CountryBuildings } from "./CountryBuildings"

const GLOBE_RADIUS = 2.25

/**
 * Standard Three.js Sphere Coordinate Converter:
 * Aligns equirectangular textures with spherical vertex coordinates.
 */
export function latLngToVector3(lat: number, lng: number, radius: number = GLOBE_RADIUS): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const y = radius * Math.cos(phi)
  const z = radius * Math.sin(phi) * Math.sin(theta)
  return new THREE.Vector3(x, y, z)
}

// Atmospheric Fresnel Glow Shader
const AtmosphereShader = {
  vertexShader: `
    varying vec3 vNormal;
    void main() {
      vNormal = normalize(normalMatrix * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    varying vec3 vNormal;
    void main() {
      // Fresnel edge glow visible only near silhouette
      float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
      gl_FragColor = vec4(0.38, 0.68, 1.0, 1.0) * intensity * 0.9;
    }
  `
}

export interface EarthGlobeHandle {
  diveIntoGraph: (country: CountryData) => void;
}

interface EarthGlobeProps {
  onSelectCountry: (country: CountryData) => void;
  activeCountry: CountryData | null;
  isZoomed: boolean;
  setIsZoomed: (zoomed: boolean) => void;
  onDiveComplete: () => void;
}

// Inner Error Boundary for mesh textures
class GlobeErrorBoundary extends Component<{ fallback: ReactNode; onError: (error: any) => void; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  
  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: any) {
    this.props.onError(error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

// Detailed textured Earth rendering
const TexturedGlobeMesh: React.FC<{
  earthRef: React.RefObject<THREE.Mesh | null>;
  cloudsRef: React.RefObject<THREE.Mesh | null>;
}> = ({ earthRef, cloudsRef }) => {
  const map = useTexture("/textures/earth_day.jpg")
  const bumpMap = useTexture("/textures/earth_bump.jpg")
  const specularMap = useTexture("/textures/earth_specular.jpg")
  const emissiveMap = useTexture("/textures/earth_night.jpg")
  const clouds = useTexture("/textures/earth_clouds.png")

  return (
    <>
      {/* Cloud sphere with soft opacity and independent movement */}
      <mesh ref={cloudsRef} scale={[1.018, 1.018, 1.018]}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshStandardMaterial
          alphaMap={clouds}
          transparent
          color="#ffffff"
          depthWrite={false}
          opacity={0.32}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Earth sphere with multi-texture mapping */}
      <mesh ref={earthRef} receiveShadow castShadow>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshStandardMaterial
          map={map}
          bumpMap={bumpMap}
          bumpScale={0.04}
          roughnessMap={specularMap}
          roughness={0.65}
          metalness={0.1}
          emissiveMap={emissiveMap}
          emissive={new THREE.Color("#fff2a3")}
          emissiveIntensity={1.1}
        />
      </mesh>
    </>
  )
}

// Procedural fallback sphere
const FallbackGlobeMesh: React.FC<{
  earthRef: React.RefObject<THREE.Mesh | null>;
}> = ({ earthRef }) => {
  return (
    <mesh ref={earthRef}>
      <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      <meshStandardMaterial
        color="#0a1e3b"
        roughness={0.4}
        metalness={0.25}
        emissive={new THREE.Color("#0c2547")}
        emissiveIntensity={0.5}
      />
    </mesh>
  )
}

export const EarthGlobe = forwardRef<EarthGlobeHandle, EarthGlobeProps>(({
  onSelectCountry,
  activeCountry,
  isZoomed,
  setIsZoomed,
  onDiveComplete
}, ref) => {
  const { camera } = useThree()
  const controlsRef = useRef<any>(null)
  const globeGroupRef = useRef<THREE.Group>(null)
  const earthRef = useRef<THREE.Mesh>(null)
  const cloudsRef = useRef<THREE.Mesh>(null)
  
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null)
  const [isInteracting, setIsInteracting] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [pulseTime, setPulseTime] = useState(0)

  const idleTimeoutRef = useRef<any>(null)

  // Verify local texture assets on mount
  useEffect(() => {
    const texturePaths = [
      "/textures/earth_day.jpg",
      "/textures/earth_bump.jpg",
      "/textures/earth_specular.jpg",
      "/textures/earth_night.jpg",
      "/textures/earth_clouds.png"
    ]
    texturePaths.forEach(path => {
      const img = new Image()
      img.src = path
      img.onerror = () => {
        console.warn(`[Smriti Kosha] Missing local texture asset: ${path}`)
      }
    })
  }, [])

  // 1. Process Global World Country Borders from Natural Earth TopoJSON
  const globalBordersGeometry = useMemo(() => {
    const borders = mesh(worldAtlasData as any, (worldAtlasData as any).objects.countries, (a: any, b: any) => a !== b)
    const points: THREE.Vector3[] = []
    const lines = (borders as any).coordinates || []
    
    lines.forEach((line: [number, number][]) => {
      for (let i = 0; i < line.length - 1; i++) {
        const p1 = line[i]
        const p2 = line[i + 1]
        points.push(latLngToVector3(p1[1], p1[0], GLOBE_RADIUS + 0.01))
        points.push(latLngToVector3(p2[1], p2[0], GLOBE_RADIUS + 0.01))
      }
    })

    const geom = new THREE.BufferGeometry()
    if (points.length > 0) {
      geom.setFromPoints(points)
    }
    return geom
  }, [])

  // 2. Process Real Country Features, Exact Centroids, and Highlight Outlines
  const countryPolygonsData = useMemo(() => {
    const featCollection = feature(worldAtlasData as any, (worldAtlasData as any).objects.countries) as any
    const features: any[] = featCollection?.features || []

    return countriesList.map(country => {
      const matchedFeature = features.find((f: any) => {
        if (country.isoCode && String(Number(f.id)) === String(Number(country.isoCode))) {
          return true
        }
        return false
      })

      let centroidLng = country.lng
      let centroidLat = country.lat

      if (matchedFeature) {
        try {
          const calculatedCentroid = geoCentroid(matchedFeature)
          if (calculatedCentroid && !isNaN(calculatedCentroid[0]) && !isNaN(calculatedCentroid[1])) {
            centroidLng = calculatedCentroid[0]
            centroidLat = calculatedCentroid[1]
          }
        } catch (err) {
          console.warn("Centroid computation fallback:", err)
        }
      }

      const position = latLngToVector3(centroidLat, centroidLng, GLOBE_RADIUS + 0.02)

      const countryLinePoints: THREE.Vector3[] = []
      if (matchedFeature && matchedFeature.geometry) {
        const { type, coordinates } = matchedFeature.geometry
        const rings: [number, number][][] = 
          type === "Polygon" 
            ? coordinates 
            : type === "MultiPolygon" 
              ? coordinates.flat(1) 
              : []

        rings.forEach(ring => {
          for (let i = 0; i < ring.length - 1; i++) {
            const p1 = ring[i]
            const p2 = ring[i + 1]
            countryLinePoints.push(latLngToVector3(p1[1], p1[0], GLOBE_RADIUS + 0.016))
            countryLinePoints.push(latLngToVector3(p2[1], p2[0], GLOBE_RADIUS + 0.016))
          }
        })
      }

      const borderGeom = new THREE.BufferGeometry()
      if (countryLinePoints.length > 0) {
        borderGeom.setFromPoints(countryLinePoints)
      }

      return {
        ...country,
        centroidLat,
        centroidLng,
        position,
        borderGeometry: borderGeom,
        hasRealBorders: countryLinePoints.length > 0
      }
    })
  }, [])

  // Setup cinematic camera perspective
  useEffect(() => {
    if (!isZoomed) {
      camera.position.set(0, 0.3, 5.2)
      camera.lookAt(-0.6, 0, 0)
    }
  }, [camera, isZoomed])

  // Animation frame loop with idle auto-rotation & smooth damping
  useFrame((state, delta) => {
    setPulseTime(state.clock.getElapsedTime())

    if (!isZoomed) {
      // Auto-rotation runs when user is not interacting
      if (!isInteracting && globeGroupRef.current) {
        globeGroupRef.current.rotation.y += delta * 0.024
      }
      
      // Independent cloud movement
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += delta * 0.038
        cloudsRef.current.rotation.x += delta * 0.002
      }
    } else {
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += delta * 0.01
      }
    }
  })

  // Selection Animation: focus country, rotate to camera, slightly zoom, and slide panel in
  const handleCountrySelect = (country: typeof countryPolygonsData[0]) => {
    if (isZoomed) return

    onSelectCountry(country)

    if (controlsRef.current) {
      controlsRef.current.enabled = false
    }

    // Calculate rotation to make the exact country centroid face the camera
    const targetRotY = -((country.centroidLng * Math.PI) / 180) - Math.PI / 2
    const targetRotX = (country.centroidLat * Math.PI) / 180

    const tl = gsap.timeline({
      onComplete: () => {
        if (controlsRef.current && !isZoomed) {
          controlsRef.current.enabled = true
        }
      }
    })

    if (globeGroupRef.current) {
      tl.to(globeGroupRef.current.rotation, {
        x: targetRotX,
        y: targetRotY,
        z: 0,
        duration: 1.4,
        ease: "power2.inOut"
      })
    }

    tl.to(camera.position, {
      z: 4.5,
      y: 0.2,
      duration: 1.4,
      ease: "power2.inOut"
    }, "-=1.2")
  }

  // Final dive transition when user clicks "Explore Memory Graph" in the panel
  useImperativeHandle(ref, () => ({
    diveIntoGraph: (country: CountryData) => {
      setIsZoomed(true)

      if (controlsRef.current) {
        controlsRef.current.enabled = false
      }

      const tl = gsap.timeline({
        onComplete: () => {
          onDiveComplete()
        }
      })

      // Plunge camera deeply into the country
      tl.to(camera.position, {
        z: 2.35,
        x: -0.6,
        y: 0,
        duration: 1.8,
        ease: "power3.inOut"
      })

      // Dissolve globe and cloud layers
      if (earthRef.current) {
        const earthMat = earthRef.current.material as THREE.Material
        earthMat.transparent = true
        tl.to(earthMat, {
          opacity: 0,
          duration: 1.2,
          ease: "power2.out"
        }, "-=0.8")
      }

      if (cloudsRef.current) {
        const cloudsMat = cloudsRef.current.material as THREE.Material
        cloudsMat.transparent = true
        tl.to(cloudsMat, {
          opacity: 0,
          duration: 1.2,
          ease: "power2.out"
        }, "-=0.8")
      }
    }
  }))

  // Dynamic cursor states
  useEffect(() => {
    if (isZoomed) {
      document.body.style.cursor = "default"
    } else if (hoveredCountry) {
      document.body.style.cursor = "pointer"
    } else if (isDragging) {
      document.body.style.cursor = "grabbing"
    } else {
      document.body.style.cursor = "grab"
    }
    return () => {
      document.body.style.cursor = "default"
    }
  }, [hoveredCountry, isDragging, isZoomed])

  return (
    <group>
      {/* Heavy, smooth museum-grade OrbitControls */}
      <OrbitControls
        ref={controlsRef}
        enabled={!isZoomed}
        enableRotate={!isZoomed}
        enableZoom={!isZoomed}
        enablePan={false}
        enableDamping={true}
        dampingFactor={0.06}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
        minDistance={2.6}
        maxDistance={7.5}
        minPolarAngle={Math.PI * 0.15}
        maxPolarAngle={Math.PI * 0.85}
        target={[-0.6, 0, 0]}
        onStart={() => {
          setIsInteracting(true)
          setIsDragging(true)
          if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current)
        }}
        onEnd={() => {
          setIsDragging(false)
          if (idleTimeoutRef.current) clearTimeout(idleTimeoutRef.current)
          idleTimeoutRef.current = setTimeout(() => {
            setIsInteracting(false)
          }, 3000)
        }}
      />

      {/* Main directional Sunlight with dramatic terminator */}
      <directionalLight 
        position={[-12, 6, 12]} 
        intensity={3.0} 
        castShadow 
      />
      
      {/* Subtle blue rim back-lighting */}
      <directionalLight
        position={[10, -5, -8]}
        intensity={0.6}
        color="#70a6ff"
      />

      <ambientLight intensity={0.14} />

      {/* Centered slightly left to leave room for the right-side information panel */}
      <group ref={globeGroupRef} position={[-0.6, 0, 0]}>
        {/* Atmospheric glowing rim */}
        <mesh scale={[1.045, 1.045, 1.045]}>
          <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
          <shaderMaterial
            vertexShader={AtmosphereShader.vertexShader}
            fragmentShader={AtmosphereShader.fragmentShader}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            transparent
            depthWrite={false}
          />
        </mesh>

        {/* Textured Earth with failover boundary */}
        <GlobeErrorBoundary 
          fallback={<FallbackGlobeMesh earthRef={earthRef} />}
          onError={(err) => {
            console.error("[Smriti Kosha] Local textures fallback applied.", err)
          }}
        >
          <TexturedGlobeMesh earthRef={earthRef} cloudsRef={cloudsRef} />
        </GlobeErrorBoundary>

        {/* Global Real Country Borders from Natural Earth (World-Atlas) */}
        {!isZoomed && (
          <lineSegments geometry={globalBordersGeometry}>
            <lineBasicMaterial 
              color="#ffffff" 
              transparent 
              opacity={0.16} 
              depthTest={true}
            />
          </lineSegments>
        )}

        {/* 3D Architectural / Monument Buildings for focused country */}
        <CountryBuildings country={!isZoomed ? activeCountry : null} />

        {/* Render Specific Real Country Highlight Outlines and Glowing Beacons */}
        {!isZoomed && countryPolygonsData.map((country) => {
          const isHovered = hoveredCountry === country.id
          const isActive = activeCountry?.id === country.id

          // Breathing beacon animation scale
          const pulseScale = 1.0 + 0.18 * Math.sin(pulseTime * 3.5 + country.lat)
          const ringPulse = 1.0 + 0.35 * Math.sin(pulseTime * 2.5)

          return (
            <group key={country.id}>
              {/* Highlighted Real Country Polygon Borders */}
              {country.hasRealBorders && (
                <lineSegments geometry={country.borderGeometry}>
                  <lineBasicMaterial 
                    color={isActive ? country.color : isHovered ? "#ffffff" : country.color} 
                    transparent 
                    opacity={isActive ? 1.0 : isHovered ? 0.9 : 0.28} 
                    depthTest={true}
                  />
                </lineSegments>
              )}

              {/* Glowing Beacon Marker attached to sphere surface */}
              <group
                position={country.position}
                onClick={(e) => {
                  e.stopPropagation()
                  handleCountrySelect(country)
                }}
                onPointerOver={(e) => {
                  e.stopPropagation()
                  setHoveredCountry(country.id)
                }}
                onPointerOut={(e) => {
                  e.stopPropagation()
                  setHoveredCountry(null)
                }}
              >
                {/* Core Glowing Beacon Point */}
                <mesh scale={isHovered || isActive ? [1.5, 1.5, 1.5] : [pulseScale, pulseScale, pulseScale]}>
                  <sphereGeometry args={[0.045, 16, 16]} />
                  <meshBasicMaterial color={country.color} toneMapped={false} />
                </mesh>

                {/* Outer Pulsing Beacon Halo Ring */}
                <mesh scale={isHovered || isActive ? [3.0, 3.0, 3.0] : [2.0 * ringPulse, 2.0 * ringPulse, 2.0 * ringPulse]}>
                  <ringGeometry args={[0.035, 0.058, 32]} />
                  <meshBasicMaterial
                    color={country.color}
                    side={THREE.DoubleSide}
                    transparent
                    opacity={isHovered || isActive ? 0.95 : 0.4}
                    toneMapped={false}
                  />
                </mesh>

                {/* Subtle vertical light pillar effect */}
                <mesh position={[0, 0.08, 0]}>
                  <cylinderGeometry args={[0.005, 0.015, 0.16, 8]} />
                  <meshBasicMaterial 
                    color={country.color} 
                    transparent 
                    opacity={isHovered || isActive ? 0.85 : 0.35} 
                    toneMapped={false}
                  />
                </mesh>

                {/* Wider invisible hit area for responsive clicking */}
                <mesh>
                  <sphereGeometry args={[0.18, 8, 8]} />
                  <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                </mesh>

                {/* Glassmorphic floating tooltip */}
                {(isHovered || isActive) && (
                  <Html distanceFactor={4.5} center position={[0, 0.26, 0]}>
                    <div className="px-3 py-1.5 rounded-md border border-white/10 bg-slate-950/85 backdrop-blur-md text-white text-[10px] uppercase tracking-widest whitespace-nowrap shadow-2xl flex items-center gap-2 animate-fade-rise select-none pointer-events-none">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: country.color }} />
                      <span className="font-semibold">{country.name}</span>
                    </div>
                  </Html>
                )}
              </group>
            </group>
          )
        })}
      </group>
    </group>
  )
})
