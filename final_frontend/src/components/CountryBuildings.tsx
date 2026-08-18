import React, { useEffect, useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import {
  Group,
  Vector3,
  Color,
  Mesh,
  BoxGeometry,
  CylinderGeometry,
  MeshStandardMaterial,
  DoubleSide
} from 'three'
import { CountryHeritageData } from '@/data'
import { GLOBE_RADIUS, latLngToVector3 } from '@/components/EarthGlobe'

interface BuildingFeature {
  name: string
  lat: number
  lng: number
  height: number
  type: string
}

interface CountryBuildingsProps {
  country: CountryHeritageData | null
}

export const CountryBuildings: React.FC<CountryBuildingsProps> = ({ country }) => {
  const [buildings, setBuildings] = useState<BuildingFeature[]>([])
  const [scaleSpring, setScaleSpring] = useState(0)
  const groupRef = useRef<Group>(null)

  useEffect(() => {
    if (!country) {
      setBuildings([])
      setScaleSpring(0)
      return
    }

    let isMounted = true
    const countryName = country.name

    // Fetch GeoJSON footprints from public/data/buildings/{Country}.geojson
    fetch(`/data/buildings/${countryName}.geojson`)
      .then(res => {
        if (!res.ok) throw new Error('GeoJSON missing')
        return res.json()
      })
      .then(geojson => {
        if (!isMounted) return
        if (geojson && geojson.features && geojson.features.length > 0) {
          const list: BuildingFeature[] = geojson.features.map((f: any) => {
            const coords = f.geometry.coordinates[0][0] // [lng, lat]
            return {
              name: f.properties?.name || 'Heritage Monument',
              lat: coords[1],
              lng: coords[0],
              height: f.properties?.height || 30,
              type: f.properties?.type || 'monument'
            }
          })
          setBuildings(list)
        } else {
          // Fallback procedural cluster
          generateProceduralCluster(country)
        }
      })
      .catch(() => {
        // Fallback procedural cluster of stylized low-poly architectural prisms
        if (isMounted) {
          generateProceduralCluster(country)
        }
      })

    return () => {
      isMounted = false
    }
  }, [country])

  // Procedural low-poly architectural cluster fallback
  const generateProceduralCluster = (c: CountryHeritageData) => {
    const list: BuildingFeature[] = [
      { name: `${c.name} Heritage Spire`, lat: c.lat + 0.5, lng: c.lng - 0.4, height: 40, type: 'spire' },
      { name: `${c.name} Ancient Sanctuary`, lat: c.lat - 0.3, lng: c.lng + 0.5, height: 28, type: 'sanctuary' },
      { name: `${c.name} Citadel Gateway`, lat: c.lat + 0.2, lng: c.lng + 0.3, height: 35, type: 'gateway' },
      { name: `${c.name} Monolithic Pillar`, lat: c.lat - 0.4, lng: c.lng - 0.3, height: 22, type: 'pillar' }
    ]
    setBuildings(list)
  }

  // Animate in with spring scaling
  useFrame((_, delta) => {
    if (country && scaleSpring < 1.0) {
      setScaleSpring(prev => Math.min(1.0, prev + delta * 2.8))
    }
  })

  if (!country || buildings.length === 0) return null

  return (
    <group ref={groupRef}>
      {buildings.map((b, idx) => {
        const surfacePos = latLngToVector3(b.lat, b.lng, GLOBE_RADIUS)
        const normal = surfacePos.clone().normalize()
        const extrusionHeight = (b.height / 100) * 0.12 * scaleSpring
        const buildingPos = surfacePos.clone().add(normal.clone().multiplyScalar(extrusionHeight / 2))

        return (
          <group key={idx} position={buildingPos}>
            {/* 3D Extruded Architectural Prism */}
            <mesh>
              {b.type.includes('temple') || b.type.includes('pyramid') ? (
                <cylinderGeometry args={[0.015, 0.035, Math.max(0.02, extrusionHeight), 4]} />
              ) : b.type.includes('dome') || b.type.includes('rotunda') ? (
                <cylinderGeometry args={[0.025, 0.025, Math.max(0.02, extrusionHeight), 16]} />
              ) : (
                <boxGeometry args={[0.03, Math.max(0.02, extrusionHeight), 0.03]} />
              )}
              <meshStandardMaterial
                color={new Color('#FFD700')}
                roughness={0.3}
                metalness={0.7}
                emissive={new Color('#E7A855')}
                emissiveIntensity={0.6}
                side={DoubleSide}
              />
            </mesh>

            {/* Glowing Base Halo */}
            <mesh position={[0, -extrusionHeight / 2, 0]}>
              <ringGeometry args={[0.02, 0.04, 16]} />
              <meshStandardMaterial
                color="#F4A261"
                emissive="#FFD700"
                emissiveIntensity={0.8}
                transparent={true}
                opacity={0.7}
                side={DoubleSide}
              />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

export default CountryBuildings
