import React, { useState, useMemo } from 'react'
import {
  MapPin,
  Volume2,
  ArrowRight,
  Sparkles,
  Globe,
  Compass,
  Layers,
  Info
} from 'lucide-react'
import { HeritageEntry, getAllHeritageEntries } from '@/data'
import { useAccessibility } from '@/context/AccessibilityContext'
import {
  translateHeritageEntry,
  REGION_TRANSLATIONS,
  CATEGORY_TRANSLATIONS
} from '@/utils/dynamicTranslation'

interface SimpleMapProps {
  onSelectRegionStories: (continentId: string, regionName: string) => void
  onOpenEntryModal?: (entry: HeritageEntry) => void
}

interface MapRegionPin {
  id: string
  name: string
  continentId: string
  continentName: string
  lat: number
  lng: number
  representativeStory: string
  category: string
  loreCount: number
  country: string
}

export const SimpleMap: React.FC<SimpleMapProps> = ({
  onSelectRegionStories,
  onOpenEntryModal
}) => {
  const { t, language, speakText, stopSpeech, isSpeaking, eyeCareTheme } = useAccessibility()
  const [selectedContinent, setSelectedContinent] = useState<string>('all')
  const [selectedPin, setSelectedPin] = useState<MapRegionPin | null>(null)
  const [mapViewType, setMapViewType] = useState<'physical' | 'atlas'>('physical')

  // Real geographic pins mapped to exact GPS latitude and longitude coordinates
  const regionPins: MapRegionPin[] = useMemo(() => [
    {
      id: 'south_asia',
      name: REGION_TRANSLATIONS[language]?.['South Asia'] || 'South Asia',
      continentId: 'asia',
      continentName: t('continent_asia', 'Asia'),
      lat: 16.5,
      lng: 76.5,
      representativeStory: REGION_TRANSLATIONS[language]?.['Tulsi Kashaya & Samudra Manthan Lore'] || 'Tulsi Kashaya & Samudra Manthan Lore',
      category: CATEGORY_TRANSLATIONS[language]?.['Traditional Medicine'] || 'Traditional Medicine',
      loreCount: 28,
      country: REGION_TRANSLATIONS[language]?.['Western Ghats, India'] || 'Western Ghats, India'
    },
    {
      id: 'east_asia',
      name: REGION_TRANSLATIONS[language]?.['East Asia'] || 'East Asia',
      continentId: 'asia',
      continentName: t('continent_asia', 'Asia'),
      lat: 35.2,
      lng: 136.0,
      representativeStory: REGION_TRANSLATIONS[language]?.['Kampo Kakkonto & Kintsugi Philosophy'] || 'Kampo Kakkonto & Kintsugi Philosophy',
      category: CATEGORY_TRANSLATIONS[language]?.['Traditional Medicine'] || 'Traditional Medicine',
      loreCount: 22,
      country: REGION_TRANSLATIONS[language]?.['Nara & Kyoto, Japan'] || 'Nara & Kyoto, Japan'
    },
    {
      id: 'middle_east_north_africa',
      name: REGION_TRANSLATIONS[language]?.['Middle East & North Africa'] || 'Middle East & North Africa',
      continentId: 'africa',
      continentName: t('continent_africa', 'Africa'),
      lat: 26.8,
      lng: 31.5,
      representativeStory: REGION_TRANSLATIONS[language]?.['Black Seed (Nigella Sativa) & Ebers Papyrus'] || 'Black Seed (Nigella Sativa) & Ebers Papyrus',
      category: CATEGORY_TRANSLATIONS[language]?.['Traditional Medicine'] || 'Traditional Medicine',
      loreCount: 18,
      country: REGION_TRANSLATIONS[language]?.['Nile Delta & Luxor, Egypt'] || 'Nile Delta & Luxor, Egypt'
    },
    {
      id: 'west_africa',
      name: REGION_TRANSLATIONS[language]?.['West Africa'] || 'West Africa',
      continentId: 'africa',
      continentName: t('continent_africa', 'Africa'),
      lat: 6.8,
      lng: -1.6,
      representativeStory: REGION_TRANSLATIONS[language]?.['Anansi the Spider & Ashanti Sky Stories'] || 'Anansi the Spider & Ashanti Sky Stories',
      category: CATEGORY_TRANSLATIONS[language]?.['Folklores & Myths'] || 'Folklores & Myths',
      loreCount: 16,
      country: REGION_TRANSLATIONS[language]?.['Ashanti Kingdom, Ghana'] || 'Ashanti Kingdom, Ghana'
    },
    {
      id: 'southern_africa',
      name: REGION_TRANSLATIONS[language]?.['Southern Africa'] || 'Southern Africa',
      continentId: 'africa',
      continentName: t('continent_africa', 'Africa'),
      lat: -31.5,
      lng: 22.0,
      representativeStory: 'Khoisan Rooibos & Buchu Healing Infusions',
      category: CATEGORY_TRANSLATIONS[language]?.['Traditional Medicine'] || 'Traditional Medicine',
      loreCount: 12,
      country: 'Cederberg Mountains, South Africa'
    },
    {
      id: 'europe_nordic',
      name: REGION_TRANSLATIONS[language]?.['Europe & Nordic'] || 'Europe & Nordic',
      continentId: 'europe',
      continentName: t('continent_europe', 'Europe'),
      lat: 53.5,
      lng: -8.0,
      representativeStory: 'Celtic Hawthorn Heart Elixir & Tuatha Dé Danann',
      category: CATEGORY_TRANSLATIONS[language]?.['Folklores & Myths'] || 'Folklores & Myths',
      loreCount: 20,
      country: REGION_TRANSLATIONS[language]?.['Scandinavia & Celtic Isles'] || 'Scandinavia & Celtic Isles'
    },
    {
      id: 'north_america',
      name: REGION_TRANSLATIONS[language]?.['Native America'] || 'Native America',
      continentId: 'americas',
      continentName: t('continent_americas', 'Americas'),
      lat: 36.5,
      lng: -108.5,
      representativeStory: 'Navajo Juniper Ash & Piñon Healing Salve',
      category: CATEGORY_TRANSLATIONS[language]?.['Traditional Medicine'] || 'Traditional Medicine',
      loreCount: 21,
      country: REGION_TRANSLATIONS[language]?.['Great Lakes & Plains (Ojibwe Nation)'] || 'Great Lakes & Plains (Ojibwe Nation)'
    },
    {
      id: 'south_america',
      name: REGION_TRANSLATIONS[language]?.['Latin America & Andes'] || 'Latin America & Andes',
      continentId: 'americas',
      continentName: t('continent_americas', 'Americas'),
      lat: -13.5,
      lng: -72.0,
      representativeStory: 'Inca Pachamama Ritual & Quinoa Microclimate Terraces',
      category: CATEGORY_TRANSLATIONS[language]?.['Traditional Culture'] || 'Traditional Culture',
      loreCount: 25,
      country: REGION_TRANSLATIONS[language]?.['Sacred Valley & Cusco, Peru'] || 'Sacred Valley & Cusco, Peru'
    },
    {
      id: 'oceania_australia',
      name: REGION_TRANSLATIONS[language]?.['Oceania & Australia'] || 'Oceania & Australia',
      continentId: 'oceania',
      continentName: t('continent_oceania', 'Oceania'),
      lat: -13.5,
      lng: 134.5,
      representativeStory: REGION_TRANSLATIONS[language]?.['The Rainbow Serpent & Dreamtime Springs'] || 'The Rainbow Serpent & Dreamtime Springs',
      category: CATEGORY_TRANSLATIONS[language]?.['Folklores & Myths'] || 'Folklores & Myths',
      loreCount: 15,
      country: REGION_TRANSLATIONS[language]?.['Arnhem Land, Indigenous Australia'] || 'Arnhem Land, Indigenous Australia'
    }
  ], [language, t])

  /**
   * Transforms real GPS (lat, lng) to percentage positions on the authentic 2:1 equirectangular world map
   */
  const projectCoordinates = (lat: number, lng: number): { xPercent: number; yPercent: number } => {
    // Equirectangular longitude mapping: -180 (west) to +180 (east) -> 0% to 100%
    const xPercent = ((lng + 180) / 360) * 100
    // Equirectangular latitude mapping: +90 (north) to -90 (south) -> 0% to 100%
    const yPercent = ((90 - lat) / 180) * 100
    return { xPercent, yPercent }
  }

  const filteredPins = useMemo(() => {
    return regionPins.filter(
      (pin) => selectedContinent === 'all' || pin.continentId === selectedContinent
    )
  }, [regionPins, selectedContinent])

  const handlePinClick = (pin: MapRegionPin) => {
    setSelectedPin(pin)
    if (isSpeaking) stopSpeech()
    speakText(`${pin.name}, ${pin.continentName}. ${pin.representativeStory}`, language)
  }

  const allEntries = getAllHeritageEntries()
  const activePinEntries = selectedPin
    ? allEntries.filter((e) => {
        const pinTerm = selectedPin.name.toLowerCase().split(' ')[0]
        const countryTerm = selectedPin.country.toLowerCase().split(' ')[0]
        return (
          e.region.toLowerCase().includes(pinTerm) ||
          e.country.toLowerCase().includes(countryTerm) ||
          e.category === selectedPin.category
        )
      })
    : []

  // Dynamic filter styling based on user eye-care theme
  const getMapThemeFilter = () => {
    switch (eyeCareTheme) {
      case 'sepia':
        return 'sepia(0.85) contrast(1.1) brightness(0.9)'
      case 'soft-parchment':
        return 'sepia(0.55) contrast(0.95) brightness(1.05)'
      case 'high-contrast':
        return 'grayscale(1) contrast(2.2) brightness(0.85)'
      case 'warm-slate':
      default:
        return 'contrast(1.15) brightness(0.95)'
    }
  }

  return (
    <div className="space-y-6">
      {/* Map Header & Controls */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
            <Globe className="w-3.5 h-3.5" />
            <span>{t('interactive_world_map', 'Authentic Geographic World Map')}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-foreground">
            {t('click_to_explore_region', 'Explore Living Folklore Beacons Across the Continents')}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {t(
              'select_continent_map',
              'Real-world distribution of indigenous healing treatises, sacred myths, and oral lore:'
            )}
          </p>
        </div>

        {/* View Toggle & Continent Filter Chips */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 flex-wrap">
          {/* Map Layer Switcher */}
          <div className="flex items-center p-1 rounded-full bg-muted/60 border border-border text-xs font-medium">
            <button
              type="button"
              onClick={() => setMapViewType('physical')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                mapViewType === 'physical'
                  ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Satellite Earth
            </button>
            <button
              type="button"
              onClick={() => setMapViewType('atlas')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                mapViewType === 'atlas'
                  ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Cartographic Atlas
            </button>
          </div>

          {/* Continent Chips */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: 'all', label: t('all_continents', 'All Continents') },
              { id: 'asia', label: t('continent_asia', 'Asia') },
              { id: 'africa', label: t('continent_africa', 'Africa') },
              { id: 'europe', label: t('continent_europe', 'Europe') },
              { id: 'americas', label: t('continent_americas', 'Americas') },
              { id: 'oceania', label: t('continent_oceania', 'Oceania') }
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedContinent(c.id)
                  setSelectedPin(null)
                }}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                  selectedContinent === c.id
                    ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md font-bold scale-105'
                    : 'bg-muted/40 text-muted-foreground border-border hover:bg-muted hover:text-foreground'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ACTUAL REAL-WORLD MAP IMAGE CONTAINER WITH OVERLAID BEACONS */}
      <div className="relative w-full rounded-3xl bg-stone-950 border border-border/80 overflow-hidden shadow-2xl aspect-[2/1] min-h-[380px] sm:min-h-[520px] select-none flex items-center justify-center">
        {/* Real World Map Image (Satellite Relief or Cartographic Atlas) */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          {mapViewType === 'physical' ? (
            <img
              src="/textures/earth_day.jpg"
              alt="NASA Real Physical Earth World Map"
              className="w-full h-full object-fill pointer-events-none transition-all duration-500"
              style={{ filter: getMapThemeFilter() }}
            />
          ) : (
            <img
              src="/world_map_simple.svg"
              alt="Cartographic World Atlas Map"
              className="w-full h-full object-fill pointer-events-none transition-all duration-500 opacity-90"
              style={{ filter: getMapThemeFilter(), backgroundColor: '#0c1626' }}
            />
          )}

          {/* Semi-transparent Vignette & Grid Overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/40 pointer-events-none" />
          
          {/* Latitude & Longitude Graticule Reference */}
          <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
            <line x1="0" y1="125" x2="1000" y2="125" stroke="#ffffff" strokeDasharray="4,4" strokeWidth="0.8" />
            <line x1="0" y1="250" x2="1000" y2="250" stroke="#f59e0b" strokeWidth="1.2" /> {/* Equator */}
            <line x1="0" y1="375" x2="1000" y2="375" stroke="#ffffff" strokeDasharray="4,4" strokeWidth="0.8" />
            <line x1="250" y1="0" x2="250" y2="500" stroke="#ffffff" strokeDasharray="4,4" strokeWidth="0.8" />
            <line x1="500" y1="0" x2="500" y2="500" stroke="#ffffff" strokeWidth="1.2" /> {/* Prime Meridian */}
            <line x1="750" y1="0" x2="750" y2="500" stroke="#ffffff" strokeDasharray="4,4" strokeWidth="0.8" />
          </svg>

          {/* Compass Indicator */}
          <div className="absolute bottom-4 right-4 pointer-events-none opacity-60 flex items-center gap-1.5 text-xs text-amber-300 font-serif">
            <Compass className="w-5 h-5 text-amber-400 animate-spin-slow" />
            <span className="tracking-widest uppercase text-[10px] font-bold">Equirectangular World Grid</span>
          </div>
        </div>

        {/* REAL-WORLD GEOGRAPHIC BEACONS (Placed on true GPS coordinates) */}
        {filteredPins.map((pin) => {
          const { xPercent, yPercent } = projectCoordinates(pin.lat, pin.lng)
          const isSelected = selectedPin?.id === pin.id

          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => handlePinClick(pin)}
              style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group flex flex-col items-center cursor-pointer transition-all duration-300 ${
                isSelected ? 'scale-125 z-30' : 'hover:scale-115'
              }`}
              title={`${pin.name} - ${pin.representativeStory}`}
            >
              {/* Radar Pulsing Rings */}
              <div className="relative flex items-center justify-center">
                {/* Outer animated radar pulse beacon */}
                <div
                  className={`absolute -inset-2.5 rounded-full animate-ping opacity-60 ${
                    isSelected ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                />

                {/* Inner Glowing Badge Icon */}
                <div
                  className={`relative flex items-center justify-center p-2 sm:p-2.5 rounded-full shadow-2xl transition-all ${
                    isSelected
                      ? 'bg-amber-400 text-stone-950 ring-4 ring-amber-400/60 shadow-amber-400/60'
                      : 'bg-stone-950/95 text-amber-400 border border-amber-400/80 hover:bg-amber-400 hover:text-stone-950 shadow-lg'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                  <span className="absolute -top-1 -right-1 px-1.5 py-0.2 rounded-full text-[8px] sm:text-[9px] font-bold bg-amber-400 text-stone-950 font-mono border border-stone-900 shadow">
                    {pin.loreCount}
                  </span>
                </div>
              </div>

              {/* Territory Name Tooltip Tag */}
              <div
                className={`mt-1.5 px-2.5 py-0.5 rounded-lg text-[10px] sm:text-[11px] font-bold whitespace-nowrap shadow-2xl backdrop-blur-md transition-all ${
                  isSelected
                    ? 'bg-amber-400 text-stone-950 scale-105 font-extrabold'
                    : 'bg-stone-950/90 text-stone-100 border border-stone-700/80 group-hover:border-amber-400 group-hover:text-amber-300'
                }`}
              >
                {pin.name}
              </div>
            </button>
          )
        })}

        {/* Selected Territory Focus Card Banner (Docked at bottom of map) */}
        {selectedPin && (
          <div className="absolute bottom-4 left-4 right-4 z-30 p-4 rounded-2xl bg-stone-950/95 border border-amber-500/50 shadow-2xl backdrop-blur-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-rise">
            <div className="space-y-1 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {selectedPin.continentName}
                </span>
                <span className="text-xs font-semibold text-stone-400">{selectedPin.country}</span>
              </div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-stone-100 truncate">
                {selectedPin.name}: {selectedPin.representativeStory}
              </h3>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (isSpeaking) stopSpeech()
                  else speakText(`${selectedPin.name}. ${selectedPin.representativeStory}`, language)
                }}
                className="p-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 border border-stone-700 cursor-pointer transition-colors"
                title="Read aloud in active language"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectRegionStories(selectedPin.continentId, selectedPin.name)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                <span>{t('view_region_stories', 'View Regional Stories')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Selected Region Stories Spotlight Cards */}
      {selectedPin && activePinEntries.length > 0 && (
        <div className="space-y-3 animate-fade-rise">
          <div className="flex items-center justify-between">
            <h4 className="font-serif text-lg font-bold text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>{t('living_lore_from', 'Living Lore from')} {selectedPin.name}</span>
            </h4>
            <span className="text-xs text-muted-foreground font-mono">
              {activePinEntries.length} {t('records_available', 'records available')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activePinEntries.slice(0, 3).map((entry) => {
              const translated = translateHeritageEntry(entry, language)

              return (
                <article
                  key={entry.id}
                  onClick={() => {
                    if (onOpenEntryModal) onOpenEntryModal(entry)
                  }}
                  className="p-4 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-md cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {translated.category}
                    </span>
                    <h5 className="font-serif text-base font-bold text-foreground hover:text-primary transition-colors">
                      {translated.title}
                    </h5>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {translated.summary}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-border flex items-center justify-between text-xs text-primary font-semibold">
                    <span>{t('explore', 'Explore Record')}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default SimpleMap
