import React, { useRef, useState, useEffect, useCallback, Suspense, Component, ErrorInfo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useTexture } from '@react-three/drei'
import {
  Mesh,
  Group,
  Vector3,
  Color,
  AdditiveBlending,
  DoubleSide
} from 'three'
import gsap from 'gsap'
import { COUNTRIES_DATA, CountryHeritageData } from '@/data'

export const GLOBE_RADIUS = 2.0

/**
 * Convert geographic latitude and longitude to 3D Cartesian coordinates
 * aligned with Three.js SphereGeometry and standard equirectangular NASA textures.
 */
export function latLngToVector3(lat: number, lng: number, radius = GLOBE_RADIUS): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  return new Vector3(x, y, z)
}

// Fallback error boundary for texture loading
interface GlobeErrorBoundaryProps {
  children: React.ReactNode
}

interface GlobeErrorBoundaryState {
  hasError: boolean
}

export class GlobeErrorBoundary extends Component<GlobeErrorBoundaryProps, GlobeErrorBoundaryState> {
  public state: GlobeErrorBoundaryState = { hasError: false }

  public static getDerivedStateFromError(): GlobeErrorBoundaryState {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('[GlobeErrorBoundary] Falling back to procedural earth:', error, errorInfo)
  }

  public render() {
    if (this.state.hasError) {
      return <FallbackEarthSphere />
    }
    return this.props.children
  }
}

// Procedural fallback earth sphere if network/WebGL texture fails
function FallbackEarthSphere() {
  return (
    <mesh>
      <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
      <meshStandardMaterial
        color="#0e3a6c"
        roughness={0.6}
        metalness={0.1}
        emissive="#061a33"
        emissiveIntensity={0.4}
      />
    </mesh>
  )
}

// Photorealistic Textured Earth Sphere using authentic NASA Blue Marble 2048x1024 textures
function TexturedEarthSphere() {
  const [dayMap, normalMap, specMap, nightMap, cloudsMap] = useTexture([
    '/textures/earth_day.jpg',
    '/textures/earth_normal.jpg',
    '/textures/earth_specular.jpg',
    '/textures/earth_night.jpg',
    '/textures/earth_clouds.png'
  ])

  const earthRef = useRef<Mesh>(null)
  const cloudsRef = useRef<Mesh>(null)

  // Subtle atmospheric cloud drift
  useFrame((_, delta) => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.02
      cloudsRef.current.rotation.x += delta * 0.001
    }
  })

  return (
    <group>
      {/* 1. Main Textured Earth Sphere */}
      <mesh ref={earthRef} castShadow receiveShadow>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshStandardMaterial
          map={dayMap}
          normalMap={normalMap}
          normalScale={new Vector3(0.85, 0.85, 0.85) as any}
          roughnessMap={specMap}
          roughness={0.7}
          metalness={0.1}
          emissiveMap={nightMap}
          emissive={new Color('#ffd166')}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* 2. Atmospheric Cloud Layer */}
      <mesh ref={cloudsRef} scale={1.015}>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshBasicMaterial
          alphaMap={cloudsMap}
          transparent={true}
          opacity={0.38}
          blending={AdditiveBlending}
          side={DoubleSide}
        />
      </mesh>

      {/* 3. Outer Atmospheric Blue Glow Halo */}
      <mesh scale={1.045}>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <meshBasicMaterial
          color={new Color('#38bdf8')}
          transparent={true}
          opacity={0.15}
          blending={AdditiveBlending}
          side={DoubleSide}
        />
      </mesh>
    </group>
  )
}

// Interactive Cultural Beacon Marker on Globe Surface
interface BeaconProps {
  country: CountryHeritageData
  isSelected: boolean
  onClick: (country: CountryHeritageData) => void
}

function CountryBeacon({ country, isSelected, onClick }: BeaconProps) {
  const pos = latLngToVector3(country.lat, country.lng, GLOBE_RADIUS * 1.012)
  const pinRef = useRef<Group>(null)
  const [isHovered, setIsHovered] = useState(false)

  useFrame(({ clock }) => {
    if (pinRef.current) {
      const t = clock.getElapsedTime()
      const scale = isSelected
        ? 1.5 + Math.sin(t * 4) * 0.25
        : isHovered
        ? 1.3
        : 1.0 + Math.sin(t * 2) * 0.12
      pinRef.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <group ref={pinRef} position={pos}>
      {/* Central Interactive Sphere */}
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          onClick(country)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setIsHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setIsHovered(false)
          document.body.style.cursor = 'default'
        }}
      >
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color={isSelected ? '#FFD700' : isHovered ? '#F4A261' : '#E76F51'} />
      </mesh>

      {/* Pulsing Outer Concentric Ring */}
      <mesh>
        <ringGeometry args={[0.055, 0.08, 24]} />
        <meshBasicMaterial
          color={isSelected ? '#FFD700' : '#F4A261'}
          side={DoubleSide}
          transparent={true}
          opacity={isSelected ? 0.95 : 0.65}
        />
      </mesh>
    </group>
  )
}

// Scene Inner Manager with GSAP Camera Animation & OrbitControls
interface GlobeSceneProps {
  selectedCountry: CountryHeritageData | null
  onSelectCountry: (country: CountryHeritageData) => void
}

function GlobeScene({ selectedCountry, onSelectCountry }: GlobeSceneProps) {
  const { camera } = useThree()
  const controlsRef = useRef<any>(null)
  const autoRotateTimer = useRef<number | null>(null)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const isAnimating = useRef(false)

  const handleInteractionStart = useCallback(() => {
    setIsAutoRotating(false)
    if (autoRotateTimer.current) clearTimeout(autoRotateTimer.current)
    autoRotateTimer.current = window.setTimeout(() => {
      if (!selectedCountry) {
        setIsAutoRotating(true)
      }
    }, 4000)
  }, [selectedCountry])

  // Camera GSAP Transition to Selected Country (zoom and smooth orbit facing normal)
  const animateCameraToCountry = useCallback((country: CountryHeritageData) => {
    if (!controlsRef.current || isAnimating.current) return

    isAnimating.current = true
    setIsAutoRotating(false)
    controlsRef.current.enabled = false

    // Normal vector from globe center toward country coordinates
    const surfacePos = latLngToVector3(country.lat, country.lng, 1.0)
    const targetZoomDistance = 3.65
    const targetCamPos = surfacePos.clone().multiplyScalar(targetZoomDistance)

    // Smooth tween using GSAP power3.inOut
    gsap.to(camera.position, {
      x: targetCamPos.x,
      y: targetCamPos.y,
      z: targetCamPos.z,
      duration: 1.4,
      ease: 'power3.inOut',
      onUpdate: () => {
        camera.lookAt(0, 0, 0)
        if (controlsRef.current) {
          controlsRef.current.target.set(0, 0, 0)
          controlsRef.current.update()
        }
      },
      onComplete: () => {
        isAnimating.current = false
        if (controlsRef.current) {
          controlsRef.current.enabled = true
          controlsRef.current.target.set(0, 0, 0)
          controlsRef.current.update()
        }
      }
    })
  }, [camera])

  // Smooth tween back to global overview
  const resetCameraToGlobal = useCallback(() => {
    if (!controlsRef.current || isAnimating.current) return

    isAnimating.current = true
    controlsRef.current.enabled = false

    gsap.to(camera.position, {
      x: 0,
      y: 0.8,
      z: 5.2,
      duration: 1.2,
      ease: 'power2.out',
      onUpdate: () => {
        camera.lookAt(0, 0, 0)
        if (controlsRef.current) {
          controlsRef.current.target.set(0, 0, 0)
          controlsRef.current.update()
        }
      },
      onComplete: () => {
        isAnimating.current = false
        setIsAutoRotating(true)
        if (controlsRef.current) {
          controlsRef.current.enabled = true
          controlsRef.current.target.set(0, 0, 0)
          controlsRef.current.update()
        }
      }
    })
  }, [camera])

  // Watch for selectedCountry changes (triggered via top ribbon, search, or globe beacon)
  useEffect(() => {
    if (selectedCountry) {
      animateCameraToCountry(selectedCountry)
    } else {
      resetCameraToGlobal()
    }
  }, [selectedCountry, animateCameraToCountry, resetCameraToGlobal])

  const handleBeaconClick = (country: CountryHeritageData) => {
    onSelectCountry(country)
  }

  return (
    <>
      {/* Realistic Sunlight and Rim Lighting */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[6, 4, 6]} intensity={2.5} />
      <directionalLight position={[-6, -3, -4]} intensity={1.4} color="#3a86ff" />
      <pointLight position={[0, 8, 0]} intensity={0.6} color="#ffd166" />

      {/* Textured 3D Earth with ErrorBoundary Fallback */}
      <GlobeErrorBoundary>
        <Suspense fallback={<FallbackEarthSphere />}>
          <TexturedEarthSphere />
        </Suspense>
      </GlobeErrorBoundary>

      {/* Country Beacon Markers */}
      {(Object.values(COUNTRIES_DATA) as CountryHeritageData[]).map((c: CountryHeritageData) => (
        <CountryBeacon
          key={c.id}
          country={c}
          isSelected={selectedCountry?.id === c.id}
          onClick={handleBeaconClick}
        />
      ))}

      {/* OrbitControls */}
      <OrbitControls
        ref={controlsRef}
        enableRotate={true}
        enableZoom={true}
        enablePan={false}
        enableDamping={true}
        dampingFactor={0.08}
        rotateSpeed={0.7}
        zoomSpeed={0.8}
        minDistance={2.2}
        maxDistance={7.5}
        autoRotate={isAutoRotating && !selectedCountry}
        autoRotateSpeed={0.65}
        onStart={handleInteractionStart}
      />
    </>
  )
}

// Exported Root Canvas Component
export interface EarthGlobeProps {
  selectedCountry: CountryHeritageData | null
  onSelectCountry: (country: CountryHeritageData) => void
  className?: string
}

export const EarthGlobe: React.FC<EarthGlobeProps> = ({
  selectedCountry,
  onSelectCountry,
  className = ''
}) => {
  return (
    <div className={`w-full h-full relative cursor-grab active:cursor-grabbing select-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0.8, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <GlobeScene
          selectedCountry={selectedCountry}
          onSelectCountry={onSelectCountry}
        />
      </Canvas>
    </div>
  )
}

export default EarthGlobe
