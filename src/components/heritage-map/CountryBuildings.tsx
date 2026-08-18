import React, { useEffect, useState, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import gsap from "gsap"
import { CountryData } from "./data"
import { latLngToVector3 } from "./EarthGlobe"

const GLOBE_RADIUS = 2.25

interface BuildingData {
  id: string;
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scaleY: number;
  width: number;
  depth: number;
  name: string;
}

interface CountryBuildingsProps {
  country: CountryData | null;
}

export const CountryBuildings: React.FC<CountryBuildingsProps> = ({ country }) => {
  const groupRef = useRef<THREE.Group>(null)
  const [buildings, setBuildings] = useState<BuildingData[]>([])

  useEffect(() => {
    if (!country) {
      setBuildings([])
      return
    }

    let isMounted = true

    const loadBuildings = async () => {
      try {
        const res = await fetch(`/data/buildings/${country.name}.geojson`)
        if (res.ok) {
          const geojson = await res.json()
          if (geojson && geojson.features && geojson.features.length > 0) {
            const parsed: BuildingData[] = []
            
            geojson.features.forEach((feat: any, idx: number) => {
              if (feat.geometry && feat.geometry.type === "Polygon") {
                const coords = feat.geometry.coordinates[0] || []
                // Compute centroid of the building polygon
                let avgLng = 0
                let avgLat = 0
                coords.forEach((pt: [number, number]) => {
                  avgLng += pt[0]
                  avgLat += pt[1]
                })
                avgLng /= coords.length
                avgLat /= coords.length

                const pos = latLngToVector3(avgLat, avgLng, GLOBE_RADIUS + 0.005)
                
                // Normal orientation vector
                const normal = pos.clone().normalize()
                const up = new THREE.Vector3(0, 1, 0)
                const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal)
                const euler = new THREE.Euler().setFromQuaternion(quaternion)

                const height = feat.properties?.height || (0.04 + (idx % 3) * 0.02)
                
                parsed.push({
                  id: `bld-${country.id}-${idx}`,
                  position: pos,
                  rotation: euler,
                  scaleY: height,
                  width: 0.035,
                  depth: 0.035,
                  name: feat.properties?.name || `Heritage Structure ${idx + 1}`
                })
              }
            })

            if (isMounted && parsed.length > 0) {
              setBuildings(parsed)
              return
            }
          }
        }
      } catch (err) {
        // Fall through to procedural generation
      }

      // Procedural fallback: Generate stylized architectural cluster around centroid
      if (isMounted) {
        const proceduralList: BuildingData[] = []
        const count = 8
        const baseLng = country.lng
        const baseLat = country.lat

        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2
          const dist = 0.4 + (i % 3) * 0.25
          const bLat = baseLat + dist * Math.sin(angle)
          const bLng = baseLng + dist * Math.cos(angle)

          const pos = latLngToVector3(bLat, bLng, GLOBE_RADIUS + 0.005)
          const normal = pos.clone().normalize()
          const up = new THREE.Vector3(0, 1, 0)
          const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal)
          const euler = new THREE.Euler().setFromQuaternion(quaternion)

          proceduralList.push({
            id: `proc-bld-${country.id}-${i}`,
            position: pos,
            rotation: euler,
            scaleY: 0.03 + (i % 4) * 0.018,
            width: 0.028 + (i % 2) * 0.012,
            depth: 0.028 + ((i + 1) % 2) * 0.012,
            name: `${country.name} Architectural Monument ${i + 1}`
          })
        }
        setBuildings(proceduralList)
      }
    }

    loadBuildings()

    return () => {
      isMounted = false
    }
  }, [country])

  // Spring scale entrance animation
  useEffect(() => {
    if (groupRef.current && buildings.length > 0) {
      gsap.fromTo(groupRef.current.scale,
        { x: 0, y: 0, z: 0 },
        { x: 1, y: 1, z: 1, duration: 1.0, ease: "back.out(1.5)" }
      )
    }
  }, [buildings])

  if (!country || buildings.length === 0) return null

  const themeColor = country.color || "#ffffff"

  return (
    <group ref={groupRef}>
      {buildings.map((b) => (
        <group key={b.id} position={b.position} rotation={b.rotation}>
          {/* Base structure block */}
          <mesh position={[0, b.scaleY / 2, 0]}>
            <boxGeometry args={[b.width, b.scaleY, b.depth]} />
            <meshStandardMaterial
              color={themeColor}
              roughness={0.3}
              metalness={0.5}
              emissive={new THREE.Color(themeColor)}
              emissiveIntensity={0.6}
              transparent
              opacity={0.88}
            />
          </mesh>

          {/* Stepped roof cornice */}
          <mesh position={[0, b.scaleY + 0.005, 0]}>
            <boxGeometry args={[b.width * 1.15, 0.006, b.depth * 1.15]} />
            <meshStandardMaterial
              color="#ffffff"
              roughness={0.2}
              metalness={0.8}
              emissive={new THREE.Color(themeColor)}
              emissiveIntensity={0.9}
            />
          </mesh>

          {/* Roof spire or pagoda peak */}
          <mesh position={[0, b.scaleY + 0.016, 0]}>
            <coneGeometry args={[b.width * 0.5, 0.016, 4]} />
            <meshStandardMaterial
              color={themeColor}
              emissive={new THREE.Color(themeColor)}
              emissiveIntensity={1.0}
            />
          </mesh>

          {/* Subtle glowing ground ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 0]}>
            <ringGeometry args={[b.width * 0.8, b.width * 1.1, 16]} />
            <meshBasicMaterial
              color={themeColor}
              transparent
              opacity={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}
