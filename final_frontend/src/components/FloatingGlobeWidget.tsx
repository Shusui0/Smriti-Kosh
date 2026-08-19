import React, { useEffect } from 'react'
import { Globe } from 'lucide-react'

interface FloatingGlobeWidgetProps {
  onOpenGlobe: () => void
}

export const FloatingGlobeWidget: React.FC<FloatingGlobeWidgetProps> = ({ onOpenGlobe }) => {
  // Keyboard shortcut: Alt + G opens 3D Globe
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'g' || e.key === 'G')) {
        e.preventDefault()
        onOpenGlobe()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onOpenGlobe])

  return (
    <aside
      aria-label="3D Globe Navigator"
      className="fixed bottom-6 right-6 z-50 flex items-center group pointer-events-auto"
    >
      {/* Pulsing Aura Rings */}
      <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping opacity-60 pointer-events-none" />
      <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500/40 via-cyan-400/40 to-indigo-500/40 blur-md opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Pure Globe Icon Button (Zero characters/text) */}
      <button
        type="button"
        onClick={onOpenGlobe}
        aria-label="Open 3D Earth Globe (Alt+G)"
        title="Open 3D Earth Globe"
        className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-blue-900 via-blue-600 to-cyan-400 border border-blue-400/40 shadow-2xl backdrop-blur-2xl text-white hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center ring-2 ring-white/20 overflow-hidden"
      >
        <Globe className="w-7 h-7 animate-spin-slow text-white drop-shadow-md" />
        <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-blue-950 animate-pulse" />
      </button>
    </aside>
  )
}

export default FloatingGlobeWidget
