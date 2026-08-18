import React, { useEffect, useRef } from "react"

export const VideoBackground: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const targetOffset = useRef({ x: 0, y: 0 })
  const currentOffset = useRef({ x: 0, y: 0 })
  const rafId = useRef<number | null>(null)
  const lastTime = useRef<number>(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      if (!innerWidth || !innerHeight) return

      const normX = (e.clientX / innerWidth - 0.5) * 2
      const normY = (e.clientY / innerHeight - 0.5) * 2

      targetOffset.current = {
        x: normX * 6,
        y: normY * 6,
      }
    }

    const animate = (timestamp: number) => {
      // Pause animations when tab is hidden
      if (document.hidden) {
        rafId.current = requestAnimationFrame(animate)
        return
      }

      if (!lastTime.current) lastTime.current = timestamp

      // Ken Burns scale over a 28s cycle (28000ms) from 1.03 to 1.06
      const cycleDuration = 28000
      const progress = (timestamp % cycleDuration) / cycleDuration
      const sinWave = Math.sin(progress * 2 * Math.PI) // -1 to 1
      const normalizedWave = (sinWave + 1) / 2 // 0 to 1
      const kbScale = 1.03 + normalizedWave * 0.03

      // Smooth linear interpolation for mouse parallax
      currentOffset.current.x += (targetOffset.current.x - currentOffset.current.x) * 0.08
      currentOffset.current.y += (targetOffset.current.y - currentOffset.current.y) * 0.08

      if (videoRef.current) {
        // Apply GPU-accelerated combined scale and translate3d transform
        videoRef.current.style.transform = `translate3d(${currentOffset.current.x.toFixed(3)}px, ${currentOffset.current.y.toFixed(3)}px, 0px) scale(${kbScale.toFixed(4)})`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
    }
  }, [])

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none will-change-transform"
      style={{
        transform: "translate3d(0px, 0px, 0px) scale(1.03)",
        transition: "opacity 1s ease",
      }}
    >
      <source
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
        type="video/mp4"
      />
    </video>
  )
}
