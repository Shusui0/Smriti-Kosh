import React from 'react'
import { Sparkles, BookOpen, Layers } from 'lucide-react'
import { useAccessibility } from '@/context/AccessibilityContext'

export const FloatingSimpleWidget: React.FC = () => {
  const { uiMode, toggleUiMode, t } = useAccessibility()

  return (
    <aside
      aria-label="Simple Version Mode Navigator"
      className="fixed bottom-6 left-6 z-50 flex items-center group pointer-events-auto"
    >
      {/* Pulsing Aura Rings */}
      <div className="absolute inset-0 rounded-full bg-amber-500/20 animate-ping opacity-60 pointer-events-none" />
      <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-amber-500/40 via-yellow-400/40 to-amber-600/40 blur-md opacity-75 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Pure Circle Button (Just a circle for users to explore Simple Version) */}
      <button
        type="button"
        onClick={toggleUiMode}
        aria-label="Explore Simple Version"
        title={uiMode === 'simple' ? 'Switch to Standard UI' : 'Explore Simple Version'}
        className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-amber-700 via-amber-500 to-yellow-300 border border-amber-400/60 shadow-2xl backdrop-blur-2xl text-stone-950 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer flex items-center justify-center ring-2 ring-white/20 overflow-hidden"
      >
        <BookOpen className="w-6 h-6 text-stone-950 drop-shadow-sm group-hover:rotate-6 transition-transform" />
        <div className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-stone-900 animate-pulse" />
      </button>
    </aside>
  )
}

export default FloatingSimpleWidget
