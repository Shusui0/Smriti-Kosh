import React, { useEffect, useRef, useState, useCallback } from 'react'
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  SphereGeometry,
  MeshBasicMaterial,
  MeshStandardMaterial,
  DirectionalLight,
  AmbientLight,
  Color,
  Mesh,
  Group,
  RingGeometry,
  DoubleSide,
  Vector3,
  CanvasTexture,
  AdditiveBlending,
  Raycaster,
  Vector2
} from 'three'

export interface GlobeMarker {
  id: string
  name: string
  country: string
  region: string
  lat: number
  lng: number
  categorySummary: {
    medicine: number
    folklore: number
    culture: number
    history: number
  }
  description: string
}

export const CULTURAL_REGIONS: GlobeMarker[] = [
  {
    id: 'IN-KA',
    name: 'Karnataka & Western Ghats',
    country: 'India',
    region: 'South Asia',
    lat: 15.3173,
    lng: 75.7139,
    categorySummary: { medicine: 18, folklore: 14, culture: 22, history: 16 },
    description: 'Western Ghats biodiversity hotspot, sacred Tulsi Kashayam decoctions, and Yakshagana folk dance-theatre.'
  },
  {
    id: 'IN-KL',
    name: 'Kerala (Malabar Coast)',
    country: 'India',
    region: 'South Asia',
    lat: 10.8505,
    lng: 76.2711,
    categorySummary: { medicine: 26, folklore: 12, culture: 19, history: 11 },
    description: 'Cradle of Ashtanga Ayurveda, Kalaripayattu vital-point Marma healing, and spice route epigraphs.'
  },
  {
    id: 'IN-TN',
    name: 'Tamil Nadu (Coromandel)',
    country: 'India',
    region: 'South Asia',
    lat: 11.1271,
    lng: 78.6569,
    categorySummary: { medicine: 24, folklore: 15, culture: 28, history: 20 },
    description: 'Agathiyar Siddha palm-leaf medical treatises, Nilavembu cures, and ancient Sangam epics.'
  },
  {
    id: 'GH-AS',
    name: 'Ashanti & Kumasi',
    country: 'Ghana',
    region: 'West Africa',
    lat: 6.6885,
    lng: -1.6244,
    categorySummary: { medicine: 12, folklore: 28, culture: 16, history: 14 },
    description: 'Kwaku Anansi spider trickster tales, Nyame sky lore, and Akan goldweight oral traditions.'
  },
  {
    id: 'AU-NT',
    name: 'Arnhem Land & Red Centre',
    country: 'Australia',
    region: 'Oceania & Australia',
    lat: -12.8000,
    lng: 134.5000,
    categorySummary: { medicine: 15, folklore: 32, culture: 24, history: 9 },
    description: 'Ngalyod Rainbow Serpent water custodianship and 60,000-year Dreamtime songlines.'
  },
  {
    id: 'PE-AN',
    name: 'Sacred Valley of Cusco',
    country: 'Peru',
    region: 'Latin America & Andes',
    lat: -13.3300,
    lng: -72.0400,
    categorySummary: { medicine: 20, folklore: 18, culture: 21, history: 19 },
    description: 'Incan high-altitude ethnobotany, Quechua Pachamama earth rituals, and Andean terrace ecology.'
  },
  {
    id: 'CN-HZ',
    name: 'Hangzhou & Yangtze Basin',
    country: 'China',
    region: 'East Asia',
    lat: 30.2741,
    lng: 120.1551,
    categorySummary: { medicine: 25, folklore: 19, culture: 26, history: 22 },
    description: 'Traditional Chinese Herbal Decoctions (TCM), Shennong pharmacopoeia, and silk road dragon lore.'
  },
  {
    id: 'US-SW',
    name: 'Four Corners / Diné Bikeyah',
    country: 'United States',
    region: 'Native America',
    lat: 36.9990,
    lng: -109.0452,
    categorySummary: { medicine: 14, folklore: 22, culture: 18, history: 10 },
    description: 'Navajo pollen healing rites, sacred mountain sand paintings, and oral creation histories.'
  },
  {
    id: 'EU-ND',
    name: 'Caledonian & Nordic Wilds',
    country: 'Europe',
    region: 'Europe & Nordic',
    lat: 56.4907,
    lng: -4.2026,
    categorySummary: { medicine: 11, folklore: 24, culture: 15, history: 18 },
    description: 'Druidic botanical herbalism, Celtic fairy lore, and Yggdrasil Nordic cosmological sagas.'
  },
  {
    id: 'ME-OM',
    name: 'Dhofar & Mesopotamia',
    country: 'Oman / Middle East',
    region: 'Middle East & North Africa',
    lat: 17.0151,
    lng: 54.0924,
    categorySummary: { medicine: 16, folklore: 20, culture: 17, history: 25 },
    description: 'Sacred Frankincense resin harvest, ancient Sumerian clay medical tablets, and Gilgamesh lore.'
  }
]

interface Realistic3DGlobeProps {
  selectedRegionId?: string | null
  onSelectRegion?: (region: GlobeMarker) => void
  reducedMotion?: boolean
}

// Convert geographic latitude/longitude to 3D Sphere coordinates
function latLngToSphere(lat: number, lng: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  const x = -(radius * Math.sin(phi) * Math.cos(theta))
  const z = radius * Math.sin(phi) * Math.sin(theta)
  const y = radius * Math.cos(phi)
  return new Vector3(x, y, z)
}

/**
 * Creates high-detail procedural blue Earth canvas texture with
 * ocean depth gradients, continents, and glowing land textures.
 */
function createPhotorealisticEarthTexture(): CanvasTexture {
  const width = 2048
  const height = 1024
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!

  // 1. Deep Ocean Base with Radial Depth
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height)
  oceanGrad.addColorStop(0, '#0b1d3a')    // Polar deep navy
  oceanGrad.addColorStop(0.3, '#0e3a6c')  // Deep ocean blue
  oceanGrad.addColorStop(0.5, '#134e8a')  // Tropical azure blue
  oceanGrad.addColorStop(0.7, '#0e3a6c')
  oceanGrad.addColorStop(1, '#0b1d3a')
  ctx.fillStyle = oceanGrad
  ctx.fillRect(0, 0, width, height)

  // 2. Continental Landmass Drawing
  ctx.fillStyle = '#2d6a4f' // Forest green
  ctx.strokeStyle = '#52b788' // Coastline emerald glow
  ctx.lineWidth = 2.5

  const drawContinentBlob = (cx: number, cy: number, rx: number, ry: number, color = '#2d6a4f') => {
    ctx.beginPath()
    ctx.fillStyle = color
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }

  // Draw World Continents:
  // Eurasia & India
  drawContinentBlob(width * 0.72, height * 0.42, 140, 90, '#2d6a4f')
  drawContinentBlob(width * 0.70, height * 0.30, 220, 110, '#386641')
  // India Subcontinent (Distinct wedge)
  ctx.beginPath()
  ctx.fillStyle = '#40916c'
  ctx.moveTo(width * 0.70, height * 0.38)
  ctx.lineTo(width * 0.74, height * 0.42)
  ctx.lineTo(width * 0.71, height * 0.54)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()

  // Africa
  drawContinentBlob(width * 0.52, height * 0.52, 120, 150, '#588157')
  drawContinentBlob(width * 0.49, height * 0.45, 90, 80, '#606c38')

  // Australia
  drawContinentBlob(width * 0.86, height * 0.70, 90, 70, '#bc6c25')

  // North America
  drawContinentBlob(width * 0.25, height * 0.32, 160, 110, '#386641')
  drawContinentBlob(width * 0.28, height * 0.44, 70, 60, '#2d6a4f')

  // South America
  drawContinentBlob(width * 0.32, height * 0.65, 80, 140, '#2d6a4f')

  // East Asia & Japan Archipelago
  drawContinentBlob(width * 0.82, height * 0.36, 40, 70, '#52b788')
  drawContinentBlob(width * 0.87, height * 0.34, 18, 50, '#74c69d')

  // 3. Polar Ice Caps
  ctx.fillStyle = 'rgba(230, 245, 255, 0.85)'
  ctx.fillRect(0, 0, width, 55)
  ctx.fillRect(0, height - 60, width, 60)

  // 4. Subtle Atmospheric Swirls / Clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)'
  for (let i = 0; i < 40; i++) {
    const x = (Math.sin(i * 1.7) * 0.5 + 0.5) * width
    const y = (Math.cos(i * 1.3) * 0.4 + 0.5) * height
    ctx.beginPath()
    ctx.arc(x, y, 40 + (i % 30), 0, Math.PI * 2)
    ctx.fill()
  }

  const texture = new CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

export const Realistic3DGlobe: React.FC<Realistic3DGlobeProps> = ({
  selectedRegionId,
  onSelectRegion,
  reducedMotion = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const globeGroupRef = useRef<Group | null>(null)
  const cameraRef = useRef<PerspectiveCamera | null>(null)
  const rendererRef = useRef<WebGLRenderer | null>(null)
  const markersRef = useRef<{ id: string; mesh: Group; marker: GlobeMarker }[]>([])
  
  // Camera target interpolation state
  const targetRotation = useRef({ x: 0.3, y: -1.4 })
  const currentRotation = useRef({ x: 0.3, y: -1.4 })
  const targetDistance = useRef(3.0)
  const currentDistance = useRef(3.0)
  const isInteracting = useRef(false)

  // Zoom to target latitude/longitude smoothly
  const zoomToCoordinates = useCallback((lat: number, lng: number, zoomDist = 2.0) => {
    const phi = (lat * Math.PI) / 180
    const theta = -(lng * Math.PI) / 180 - Math.PI / 2
    targetRotation.current = {
      x: Math.max(-1.2, Math.min(1.2, phi * 0.8)),
      y: theta
    }
    targetDistance.current = zoomDist
  }, [])

  // When selectedRegionId changes, trigger smooth camera transition
  useEffect(() => {
    if (selectedRegionId) {
      const found = CULTURAL_REGIONS.find(r => r.id === selectedRegionId)
      if (found) {
        zoomToCoordinates(found.lat, found.lng, 2.05)
      }
    } else {
      // Zoom out to global perspective
      targetDistance.current = 3.0
    }
  }, [selectedRegionId, zoomToCoordinates])

  useEffect(() => {
    if (!containerRef.current) return
    const container = containerRef.current
    const width = container.clientWidth || 800
    const height = container.clientHeight || 600

    // Scene & Camera
    const scene = new Scene()
    const camera = new PerspectiveCamera(42, width / height, 0.1, 1000)
    camera.position.set(0, 0, currentDistance.current)
    cameraRef.current = camera

    // Renderer
    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch (e) {
      console.warn('WebGL init notice:', e)
      return
    }

    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    rendererRef.current = renderer

    const canvas = renderer.domElement
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.display = 'block'
    container.innerHTML = ''
    container.appendChild(canvas)

    // Lighting
    const ambientLight = new AmbientLight(0xffffff, 1.2)
    scene.add(ambientLight)

    const sunLight = new DirectionalLight(0xfffaed, 2.0)
    sunLight.position.set(5, 3, 5)
    scene.add(sunLight)

    const blueRimLight = new DirectionalLight(0x3a86ff, 1.4)
    blueRimLight.position.set(-5, -2, -3)
    scene.add(blueRimLight)

    // Globe Group
    const globeGroup = new Group()
    scene.add(globeGroup)
    globeGroupRef.current = globeGroup

    const radius = 1.0

    // 1. Realistic Blue Earth Sphere
    const earthTexture = createPhotorealisticEarthTexture()
    const earthGeo = new SphereGeometry(radius, 64, 64)
    const earthMat = new MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.65,
      metalness: 0.15
    })
    const earthMesh = new Mesh(earthGeo, earthMat)
    globeGroup.add(earthMesh)

    // 2. Atmospheric Outer Glow Halo
    const atmosphereGeo = new SphereGeometry(radius * 1.06, 48, 48)
    const atmosphereMat = new MeshBasicMaterial({
      color: new Color(0x38bdf8),
      transparent: true,
      opacity: 0.18,
      blending: AdditiveBlending,
      side: DoubleSide
    })
    const atmosphereMesh = new Mesh(atmosphereGeo, atmosphereMat)
    scene.add(atmosphereMesh)

    // 3. Cultural 3D Pins & Beacons
    const markersList: { id: string; mesh: Group; marker: GlobeMarker }[] = []

    CULTURAL_REGIONS.forEach(region => {
      const markerGroup = new Group()
      const pos = latLngToSphere(region.lat, region.lng, radius * 1.006)
      markerGroup.position.copy(pos)

      // Golden Beacon Pin
      const pinGeo = new SphereGeometry(0.024, 12, 12)
      const pinMat = new MeshBasicMaterial({ color: new Color('#FFD700') })
      const pinMesh = new Mesh(pinGeo, pinMat)
      markerGroup.add(pinMesh)

      // Glowing Ground Ring
      const ringGeo = new RingGeometry(0.03, 0.045, 16)
      const ringMat = new MeshBasicMaterial({
        color: new Color('#F4A261'),
        side: DoubleSide,
        transparent: true,
        opacity: 0.9
      })
      const ringMesh = new Mesh(ringGeo, ringMat)
      ringMesh.lookAt(new Vector3(0, 0, 0))
      markerGroup.add(ringMesh)

      // Secondary Pulse Ring
      const pulseGeo = new RingGeometry(0.048, 0.06, 16)
      const pulseMat = new MeshBasicMaterial({
        color: new Color('#FFD700'),
        side: DoubleSide,
        transparent: true,
        opacity: 0.5
      })
      const pulseMesh = new Mesh(pulseGeo, pulseMat)
      pulseMesh.lookAt(new Vector3(0, 0, 0))
      markerGroup.add(pulseMesh)

      globeGroup.add(markerGroup)
      markersList.push({ id: region.id, mesh: markerGroup, marker: region })
    })

    markersRef.current = markersList

    // 4. Mouse Raycasting for Pin Clicking
    const raycaster = new Raycaster()
    const mouse = new Vector2()

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const clickableObjects: Mesh[] = []
      markersList.forEach(m => {
        m.mesh.traverse(child => {
          if (child instanceof Mesh) clickableObjects.push(child)
        })
      })

      const intersects = raycaster.intersectObjects(clickableObjects, false)
      if (intersects.length > 0) {
        const hitMesh = intersects[0].object
        const hitRecord = markersList.find(m => {
          let found = false
          m.mesh.traverse(c => {
            if (c === hitMesh) found = true
          })
          return found
        })
        if (hitRecord && onSelectRegion) {
          onSelectRegion(hitRecord.marker)
        }
      }
    }

    canvas.addEventListener('click', handleCanvasClick)

    // 5. Interactive Dragging Controls
    let isMouseDown = false
    let prevMouse = { x: 0, y: 0 }

    const onMouseDown = (e: MouseEvent) => {
      isMouseDown = true
      isInteracting.current = true
      prevMouse = { x: e.clientX, y: e.clientY }
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!isMouseDown) return
      const dx = e.clientX - prevMouse.x
      const dy = e.clientY - prevMouse.y

      targetRotation.current.y += dx * 0.006
      targetRotation.current.x = Math.max(-1.3, Math.min(1.3, targetRotation.current.x + dy * 0.006))

      prevMouse = { x: e.clientX, y: e.clientY }
    }

    const onMouseUp = () => {
      isMouseDown = false
      setTimeout(() => { isInteracting.current = false }, 2000)
    }

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      targetDistance.current = Math.max(1.8, Math.min(4.2, targetDistance.current + e.deltaY * 0.002))
    }

    container.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    container.addEventListener('wheel', onWheel, { passive: false })

    // 6. Animation Loop with Smooth Spherical Lerping
    let animId: number
    let clock = 0

    const animate = () => {
      animId = requestAnimationFrame(animate)
      clock += 0.02

      // Gentle auto-rotation when user is not actively inspecting
      if (!isInteracting.current && !selectedRegionId && !reducedMotion) {
        targetRotation.current.y += 0.0015
      }

      // Smooth interpolation for rotation & distance
      const lerpSpeed = 0.06
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * lerpSpeed
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * lerpSpeed
      currentDistance.current += (targetDistance.current - currentDistance.current) * lerpSpeed

      globeGroup.rotation.x = currentRotation.current.x
      globeGroup.rotation.y = currentRotation.current.y
      camera.position.z = currentDistance.current

      // Pulsing Pin Beacons
      markersList.forEach((m, idx) => {
        const isSelected = selectedRegionId === m.id
        const scalePulse = isSelected ? 1.4 + Math.sin(clock * 3 + idx) * 0.3 : 1.0 + Math.sin(clock * 2 + idx) * 0.15
        m.mesh.scale.set(scalePulse, scalePulse, scalePulse)
      })

      renderer.render(scene, camera)
    }

    animate()

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      if (w && h) {
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }
    }

    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      canvas.removeEventListener('click', handleCanvasClick)
      container.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      container.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [reducedMotion, onSelectRegion, selectedRegionId])

  return (
    <div className="relative w-full h-full min-h-[500px] flex items-center justify-center select-none">
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      
      {/* 3D Atmospheric Compass Overlay */}
      <div className="absolute bottom-4 right-4 z-10 pointer-events-none text-right text-[11px] font-mono text-muted-foreground/80 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
        <div>3D Digital Earth • Spatial Cartography</div>
        <div className="text-amber-400">Drag to rotate • Scroll to zoom • Click pins</div>
      </div>
    </div>
  )
}
