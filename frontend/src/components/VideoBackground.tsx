import React, { useEffect, useRef } from 'react'
import { useAccessibility } from '@/context/AccessibilityContext'

export const VideoBackground: React.FC = () => {
  const { reducedMotion } = useAccessibility()
  const videoRef = useRef<HTMLVideoElement>(null)
  const targetOffset = useRef({ x: 0, y: 0 })
  const currentOffset = useRef({ x: 0, y: 0 })
  const rafId = useRef<number | null>(null)
  const lastTime = useRef<number>(0)

  useEffect(() => {
    if (reducedMotion) {
      if (videoRef.current) {
        videoRef.current.style.transform = 'none'
        videoRef.current.pause()
      }
      return
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay may be restricted in some browsers
      })
    }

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
      if (document.hidden) {
        rafId.current = requestAnimationFrame(animate)
        return
      }

      if (!lastTime.current) lastTime.current = timestamp

      const cycleDuration = 28000
      const progress = (timestamp % cycleDuration) / cycleDuration
      const sinWave = Math.sin(progress * 2 * Math.PI)
      const normalizedWave = (sinWave + 1) / 2
      const kbScale = 1.03 + normalizedWave * 0.03

      currentOffset.current.x += (targetOffset.current.x - currentOffset.current.x) * 0.08
      currentOffset.current.y += (targetOffset.current.y - currentOffset.current.y) * 0.08

      if (videoRef.current) {
        videoRef.current.style.transform = `translate3d(${currentOffset.current.x.toFixed(3)}px, ${currentOffset.current.y.toFixed(3)}px, 0px) scale(${kbScale.toFixed(4)})`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (rafId.current) {
        cancelAnimationFrame(rafId.current)
      }
    }
  }, [reducedMotion])

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <video
        ref={videoRef}
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover will-change-transform opacity-30"
        style={{
          transform: 'translate3d(0px, 0px, 0px) scale(1.03)',
          transition: 'opacity 1s ease',
        }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Atmospheric darkening and vignette overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-background/40 to-background z-10" />
    </div>
  )
}
