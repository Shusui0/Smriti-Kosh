import React from "react"
import { X, ArrowRight, BookOpen, Sparkles, Languages, Landmark, Globe2 } from "lucide-react"
import { CountryData } from "./data"

interface CountryPanelProps {
  country: CountryData | null;
  onClose: () => void;
  onExploreGraph: () => void;
}

export const CountryPanel: React.FC<CountryPanelProps> = ({
  country,
  onClose,
  onExploreGraph
}) => {
  if (!country) return null

  return (
    <div className="absolute top-6 right-6 bottom-6 w-[400px] max-w-[calc(100vw-3rem)] z-40 liquid-glass border border-white/10 rounded-2xl flex flex-col shadow-2xl text-white select-none animate-fade-rise backdrop-blur-xl bg-slate-950/70">
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase tracking-widest mb-1.5 font-medium">
            <span 
              className="w-2 h-2 rounded-full animate-pulse" 
              style={{ backgroundColor: country.color }}
            />
            <span>Living National Archive</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal leading-tight tracking-tight text-white">
            {country.name}
          </h2>
        </div>

        <button 
          onClick={onClose}
          className="text-muted-foreground hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
          aria-label="Close overview"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
        {/* Preview Image */}
        {country.previewImage && (
          <div className="relative w-full h-44 rounded-xl overflow-hidden shadow-lg group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
            <img 
              src={country.previewImage} 
              alt={country.name} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute bottom-3 left-3 z-20 text-[10px] tracking-wider uppercase text-white/80 font-medium bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-sm border border-white/10">
              {country.timeline || "Living Heritage"}
            </div>
          </div>
        )}

        {/* Dynamic Statistics Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-300">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg text-white font-normal">
                {country.storiesCount?.toLocaleString() || "2,450+"}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Stories</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg text-white font-normal">
                {country.traditionsCount?.toLocaleString() || "740+"}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Traditions</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-300">
              <Languages className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg text-white font-normal">
                {country.languagesCount?.toLocaleString() || "190+"}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Languages</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-300">
              <Landmark className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg text-white font-normal">
                {country.villagesCount?.toLocaleString() || "130+"}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Villages</div>
            </div>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="space-y-2">
          <h4 className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
            Cultural Summary
          </h4>
          <p className="text-sm text-foreground/90 font-light leading-relaxed">
            {country.description}
          </p>
        </div>

        {/* UNESCO Reference Tag */}
        {country.unescoRef && (
          <div className="p-3.5 rounded-xl border border-blue-500/20 bg-blue-500/[0.03] space-y-1">
            <div className="text-[10px] text-blue-300 uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5" />
              UNESCO Registry
            </div>
            <p className="text-xs text-blue-200/90 font-light">
              {country.unescoRef}
            </p>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="p-6 border-t border-white/10 bg-white/[0.01]">
        <button
          onClick={onExploreGraph}
          className="w-full py-4 px-6 rounded-full font-medium text-sm text-slate-950 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 shadow-xl group"
          style={{
            backgroundColor: country.color,
            boxShadow: `0 0 25px ${country.color}55`
          }}
        >
          <span>Explore Memory Graph</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )
}
