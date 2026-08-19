import React, { useEffect, useRef, useState } from "react";
import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  SphereGeometry,
  MeshBasicMaterial,
  Color,
  Mesh,
  Group,
  InstancedMesh,
  Matrix4,
  Vector3,
  RingGeometry,
  DoubleSide
} from "three";

interface Marker {
  lat: number;
  lng: number;
  name?: string;
}

interface MarkerConfig {
  markers: Marker[];
  color?: string;
  size?: number;
}

interface GlobeProps {
  speed?: number;
  scale?: number;
  oceanColor?: string;
  outlineColor?: string;
  graticuleColor?: string;
  dots?: { color: string; size: number; density: number; allDots: boolean };
  markerConfig?: MarkerConfig;
  onMarkerClick?: (marker: Marker) => void;
}

function latLngToVector3(lat: number, lng: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new Vector3(x, y, z);
}

// Built-in simplified land coordinates to avoid fetching external raw GitHub URLs
const BUILTIN_LAND_SAMPLES: [number, number][] = [
  // India & South Asia
  [20.59, 78.96], [28.61, 77.20], [13.08, 80.27], [12.97, 77.59], [19.07, 72.87], [15.31, 75.71], [10.85, 76.27], [11.12, 78.65], [22.57, 88.36], [26.91, 75.78], [7.87, 80.77], [27.71, 85.32],
  // East Asia
  [39.90, 116.40], [31.23, 121.47], [35.67, 139.65], [37.56, 126.97], [22.31, 114.16], [30.57, 104.06], [34.34, 108.93],
  // West & Central Africa
  [5.60, -0.18], [6.68, -1.62], [9.08, 7.53], [6.52, 3.37], [14.71, -17.46], [4.05, 9.70], [-1.29, 36.82], [-4.44, 15.26],
  // Oceania & Australia
  [-25.27, 133.77], [-12.46, 130.84], [-33.86, 151.20], [-37.81, 144.96], [-31.95, 115.86], [-41.28, 174.77], [-9.44, 147.18],
  // Europe
  [51.50, -0.12], [48.85, 2.35], [52.52, 13.40], [41.90, 12.49], [40.41, -3.70], [59.32, 18.06], [60.16, 24.93], [53.34, -6.26],
  // Americas
  [37.09, -95.71], [40.71, -74.00], [34.05, -118.24], [45.50, -73.56], [19.43, -99.13], [-13.33, -72.04], [-12.04, -77.04], [-23.55, -46.63], [-34.60, -58.38]
];

export default function Globe({
  speed = 1.0,
  scale = 1.0,
  oceanColor = "#081018",
  outlineColor = "#E7A855",
  dots = { color: "#E7A855", size: 4, density: 6, allDots: false },
  markerConfig = { markers: [] },
  onMarkerClick
}: GlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 350;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      console.warn('[Globe] WebGL not supported, falling back', e);
      setHasWebGL(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.innerHTML = "";
    container.appendChild(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 3.2);

    const globeGroup = new Group();
    scene.add(globeGroup);

    const radius = 1.0 * scale;

    // 1. Ocean base sphere
    const oceanGeo = new SphereGeometry(radius, 48, 48);
    const oceanMat = new MeshBasicMaterial({
      color: new Color(oceanColor),
      transparent: true,
      opacity: 0.85
    });
    const oceanMesh = new Mesh(oceanGeo, oceanMat);
    globeGroup.add(oceanMesh);

    // 2. Graticule / Wireframe ring
    const wireMat = new MeshBasicMaterial({
      color: new Color(outlineColor),
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });
    const wireMesh = new Mesh(new SphereGeometry(radius * 1.001, 24, 16), wireMat);
    globeGroup.add(wireMesh);

    // 3. Land Dots (InstancedMesh)
    const dotCoords: [number, number][] = [];
    
    // Add grid dots
    const step = 8;
    for (let lat = -80; lat <= 80; lat += step) {
      for (let lng = -180; lng < 180; lng += step * 1.6) {
        dotCoords.push([lat, lng]);
      }
    }
    // Add denser land clusters
    BUILTIN_LAND_SAMPLES.forEach(([lat, lng]) => {
      for (let dLat = -4; dLat <= 4; dLat += 2) {
        for (let dLng = -4; dLng <= 4; dLng += 2) {
          dotCoords.push([lat + dLat, lng + dLng]);
        }
      }
    });

    const dotGeo = new SphereGeometry(0.012 * (dots.size / 4), 6, 6);
    const dotMat = new MeshBasicMaterial({
      color: new Color(dots.color),
      transparent: true,
      opacity: 0.65
    });
    const dotMesh = new InstancedMesh(dotGeo, dotMat, dotCoords.length);
    const dummy = new Matrix4();

    dotCoords.forEach(([lat, lng], idx) => {
      const pos = latLngToVector3(lat, lng, radius * 1.002);
      dummy.setPosition(pos);
      dotMesh.setMatrixAt(idx, dummy);
    });
    dotMesh.instanceMatrix.needsUpdate = true;
    globeGroup.add(dotMesh);

    // 4. Markers
    const markerGroup = new Group();
    globeGroup.add(markerGroup);

    if (markerConfig.markers && markerConfig.markers.length > 0) {
      const pinGeo = new SphereGeometry(0.035, 8, 8);
      const pinMat = new MeshBasicMaterial({ color: new Color("#FFD700") });
      const pulseGeo = new RingGeometry(0.04, 0.06, 16);
      const pulseMat = new MeshBasicMaterial({
        color: new Color("#FFD700"),
        side: DoubleSide,
        transparent: true,
        opacity: 0.8
      });

      markerConfig.markers.forEach(m => {
        const pos = latLngToVector3(m.lat, m.lng, radius * 1.01);
        const pin = new Mesh(pinGeo, pinMat);
        pin.position.copy(pos);
        markerGroup.add(pin);

        const ring = new Mesh(pulseGeo, pulseMat);
        ring.position.copy(pos);
        ring.lookAt(new Vector3(0, 0, 0));
        markerGroup.add(ring);
      });
    }

    // Interactive Drag / Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.005;
      globeGroup.rotation.x += deltaY * 0.005;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isDragging && speed > 0) {
        globeGroup.rotation.y += 0.002 * speed;
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w && h) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, [speed, scale, oceanColor, outlineColor, dots.color, dots.size, markerConfig.markers]);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs text-muted-foreground bg-card/60 rounded-2xl border border-border">
        Interactive 3D Matrix ready (2D view active)
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full relative cursor-grab active:cursor-grabbing" />;
}