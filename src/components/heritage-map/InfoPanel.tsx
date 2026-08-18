import React, { useRef, useState, useEffect } from "react"
import { Play, Pause, X, Music, Volume2, ArrowRight } from "lucide-react"
import { getNodeColor } from "./HeritageGraph"
import { GraphNode } from "./data"


interface InfoPanelProps {
  node: GraphNode | null;
  countryColor: string;
  onClose: () => void;
  breadcrumbs: string[];
}

export const InfoPanel: React.FC<InfoPanelProps> = ({
  node,
  countryColor,
  onClose,
  breadcrumbs
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  // Reset audio player when node selection changes
  useEffect(() => {
    setIsPlaying(false)
    setProgress(0)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [node])

  if (!node) return null

  const details = node.details
  const color = countryColor

  const toggleAudio = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const handleTimeUpdate = () => {
    if (!audioRef.current) return
    const current = audioRef.current.currentTime
    const duration = audioRef.current.duration || 1
    setProgress((current / duration) * 100)
  }

  const handleAudioEnded = () => {
    setIsPlaying(false)
    setProgress(0)
  }

  return (
    <div className="absolute top-6 right-6 bottom-6 w-[420px] max-w-[calc(100vw-3rem)] z-40 liquid-glass border border-white/10 rounded-2xl flex flex-col shadow-2xl text-white select-text">
      {/* Panel Header */}
      <div className="p-6 border-b border-white/10 flex justify-between items-start gap-4">
        <div>
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-muted-foreground uppercase tracking-widest mb-2 font-medium">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb}>
                {idx > 0 && <span className="text-[8px] opacity-40">/</span>}
                <span className={idx === breadcrumbs.length - 1 ? "text-white/80" : ""}>{crumb}</span>
              </React.Fragment>
            ))}
          </div>

          <h2 className="font-serif text-3xl font-normal leading-tight tracking-tight">
            {node.label}
          </h2>
          <span 
            className="inline-block mt-2 px-3 py-1 rounded-full text-[9px] font-semibold tracking-widest uppercase"
            style={{
              backgroundColor: `${color}18`,
              border: `1px solid ${color}44`,
              color: color
            }}
          >
            {node.type}
          </span>
        </div>

        <button 
          onClick={onClose}
          className="text-muted-foreground hover:text-white p-2 rounded-full hover:bg-white/5 transition-all duration-300 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Panel Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
        {/* Main Image with Premium Vignette */}
        {details?.image && (
          <div className="relative w-full h-48 rounded-xl overflow-hidden group shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent z-10" />
            <img 
              src={details.image} 
              alt={node.label}
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        )}

        {/* Narrative Description */}
        <div className="space-y-2">
          <h4 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Narrative</h4>
          <p className="text-sm text-foreground/90 font-light leading-relaxed">
            {node.description}
          </p>
        </div>

        {/* Custom Premium Audio Player */}
        {details?.audioUrl && (
          <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] space-y-3">
            <h4 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Music className="w-3.5 h-3.5 text-purple-400" />
              Living Oral Audio
            </h4>
            
            <audio 
              ref={audioRef} 
              src={details.audioUrl} 
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleAudioEnded}
            />

            <div className="flex items-center gap-4">
              <button 
                onClick={toggleAudio}
                className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 15px ${color}44`
                }}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-black fill-black" />
                ) : (
                  <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                )}
              </button>

              <div className="flex-1 space-y-1">
                {/* Progress bar container */}
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden relative">
                  <div 
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                      width: `${progress}%`,
                      backgroundColor: color
                    }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                  <span>{audioRef.current ? Math.floor(audioRef.current.currentTime) : 0}s</span>
                  <span className="flex items-center gap-1">
                    <Volume2 className="w-3 h-3" /> Field Recording
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transcript (for interviews/recipes) */}
        {details?.transcript && (
          <div className="p-4 rounded-xl border border-white/5 bg-amber-500/[0.01] space-y-2">
            <h4 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Transcript Testimony</h4>
            <p className="text-xs text-foreground/80 font-serif italic leading-relaxed pl-3 border-l-2 border-amber-400/40">
              &ldquo;{details.transcript}&rdquo;
            </p>
          </div>
        )}

        {/* Heritage Timeline */}
        {details?.timeline && (
          <div className="space-y-1.5">
            <h4 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Timeline Epoch</h4>
            <p className="text-xs text-foreground/80 font-medium tracking-wide">{details.timeline}</p>
          </div>
        )}

        {/* Contributors */}
        {details?.contributors && details.contributors.length > 0 && (
          <div className="space-y-1.5">
            <h4 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Archivists & Contributors</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              {details.contributors.map((c: string) => (
                <li key={c} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* UNESCO Heritage Info */}
        {details?.unescoRef && (
          <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/[0.02] space-y-2">
            <h4 className="text-[10px] text-blue-300 uppercase tracking-widest font-semibold">UNESCO Classification</h4>
            <p className="text-xs text-blue-200/90 font-light">
              {details.unescoRef}
            </p>
          </div>
        )}
      </div>

      {/* Panel Footer */}
      <div className="p-6 border-t border-white/10 bg-white/[0.01] text-center">
        <button
          onClick={onClose}
          className="text-xs text-muted-foreground hover:text-white transition-colors duration-300 inline-flex items-center gap-1.5 group cursor-pointer"
        >
          Return to Knowledge Orbit
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )
}
