import React, { useState, useEffect } from 'react'
import {
  PlusCircle,
  Mic,
  MicOff,
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Globe,
  Compass,
  Volume2,
  RotateCcw,
  Tag,
  BookOpen,
  Send,
  Eye,
  Layers,
  MapPin,
  Clock,
  ShieldCheck,
  Play,
  Square,
  Users,
  Calendar,
  Sparkle
} from 'lucide-react'
import { submitContribution } from '@/lib/api'
import { useRealtimeTranscription } from '@/hooks/useRealtimeTranscription'
import { HeritageEntry, registerNewContribution } from '@/data'
import { useAccessibility, SUPPORTED_LANGUAGES, SupportedLanguage } from '@/context/AccessibilityContext'
import { translateText } from '@/utils/dynamicTranslation'

interface SubmitScreenProps {
  onNavigateHome: () => void
  onNavigateToMap: () => void
  onSuccess?: () => void
}

export const SubmitScreen: React.FC<SubmitScreenProps> = ({
  onNavigateHome,
  onNavigateToMap,
  onSuccess
}) => {
  const { speakText, stopSpeech, isSpeaking, language: appLanguage, t } = useAccessibility()
  const [activeSection, setActiveSection] = useState<'form' | 'preview'>('form')
  const [selectedLanguage, setSelectedLanguage] = useState('en-US')
  const [previewLang, setPreviewLang] = useState<SupportedLanguage>(appLanguage)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedId, setSubmittedId] = useState<number | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Real-time transcription hook
  const {
    isListening,
    transcript,
    interimTranscript,
    audioUrl,
    audioLevel,
    error: transcriptionError,
    isSupported: isMicSupported,
    startTranscription,
    stopTranscription,
    resetTranscript
  } = useRealtimeTranscription()

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    original_name: '',
    phonetic: '',
    category: 'Traditional Medicine',
    region: 'South Asia',
    sub_region: '',
    content: '',
    instructions_or_remedy: '',
    cultural_significance: '',
    custodians: '',
    source_citations: '',
    tags: 'ayurveda, immunity, herbal',
    image_url: ''
  })

  // Live translated preview state
  const [previewData, setPreviewData] = useState({
    title: '',
    summary: '',
    remedy: '',
    significance: '',
    custodians: ''
  })
  const [isTranslatingPreview, setIsTranslatingPreview] = useState(false)

  // Update preview translations when preview language or form data changes
  useEffect(() => {
    const rawContent = formData.content.trim() || transcript.trim()
    const rawTitle = formData.title.trim()
    const rawRemedy = formData.instructions_or_remedy.trim()
    const rawSignificance = formData.cultural_significance.trim()
    const rawCustodians = formData.custodians.trim()

    if (!rawTitle && !rawContent) {
      setPreviewData({
        title: '',
        summary: '',
        remedy: '',
        significance: '',
        custodians: ''
      })
      return
    }

    setIsTranslatingPreview(true)
    Promise.all([
      rawTitle ? translateText(rawTitle, previewLang) : Promise.resolve(''),
      rawContent ? translateText(rawContent, previewLang) : Promise.resolve(''),
      rawRemedy ? translateText(rawRemedy, previewLang) : Promise.resolve(''),
      rawSignificance ? translateText(rawSignificance, previewLang) : Promise.resolve(''),
      rawCustodians ? translateText(rawCustodians, previewLang) : Promise.resolve('')
    ]).then(([tTitle, tSum, tRem, tSig, tCust]) => {
      setPreviewData({
        title: tTitle || rawTitle,
        summary: tSum || rawContent,
        remedy: tRem || rawRemedy,
        significance: tSig || rawSignificance,
        custodians: tCust || rawCustodians
      })
      setIsTranslatingPreview(false)
    }).catch(() => {
      setIsTranslatingPreview(false)
    })
  }, [previewLang, formData, transcript, activeSection])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Append live voice transcript into Lore Content
  const handleInsertTranscriptToContent = () => {
    if (!transcript) return
    setFormData((prev) => ({
      ...prev,
      content: prev.content ? `${prev.content.trim()}\n\n${transcript.trim()}` : transcript.trim()
    }))
  }

  // Append live voice transcript into Remedy Protocol
  const handleInsertTranscriptToRemedy = () => {
    if (!transcript) return
    setFormData((prev) => ({
      ...prev,
      instructions_or_remedy: prev.instructions_or_remedy
        ? `${prev.instructions_or_remedy.trim()}\n\n${transcript.trim()}`
        : transcript.trim()
    }))
  }

  const handlePlayPreviewNarration = () => {
    if (isSpeaking) {
      stopSpeech()
    } else {
      const textToRead = `${previewData.title || formData.title}. ${previewData.summary || formData.content || transcript}`
      speakText(textToRead, previewLang)
    }
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    setErrorMessage(null)

    const finalContent = formData.content.trim() || transcript.trim()
    if (!formData.title.trim() || !finalContent) {
      setErrorMessage('Please provide a Title and Lore Description / Voice Dictation before submitting.')
      setActiveSection('form')
      return
    }

    setIsSubmitting(true)

    const result = await submitContribution({
      title: formData.title,
      category: formData.category,
      region: formData.region,
      sub_region: formData.sub_region || undefined,
      content: finalContent,
      instructions_or_remedy: formData.instructions_or_remedy || undefined,
      cultural_significance: formData.cultural_significance || undefined,
      source_citations: formData.source_citations || undefined,
      tags: formData.tags || undefined,
      contributor_name: formData.custodians || 'Community Custodian',
      image_url: formData.image_url || undefined,
      audio_url: audioUrl || undefined
    })

    setIsSubmitting(false)

    if (result.success) {
      const generatedId = result.contribution_id || Math.floor(Math.random() * 900) + 100
      setSubmittedId(generatedId)

      // Register into frontend live data matrix & localStorage
      const newEntry: HeritageEntry = {
        id: `entry-custom-${generatedId}`,
        title: formData.title,
        originalName: formData.original_name || undefined,
        phonetic: formData.phonetic || undefined,
        category: formData.category as any,
        country: formData.region,
        region: formData.sub_region || formData.region,
        lat: 20.5937,
        lng: 78.9629,
        summary: finalContent.length > 200 ? finalContent.slice(0, 200) + '...' : finalContent,
        detailedText: finalContent,
        remedyOrProtocol: formData.instructions_or_remedy || undefined,
        culturalSignificance: formData.cultural_significance || undefined,
        custodians: formData.custodians || 'Traditional Knowledge Keepers',
        preservationStatus: 'Living Recorded Archive',
        citations: formData.source_citations || undefined,
        imageUrl: formData.image_url || undefined,
        tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()) : ['community-lore']
      }

      if ((result as any).translations) {
        ;(newEntry as any).translations = (result as any).translations
      }

      registerNewContribution(newEntry)

      if (onSuccess) onSuccess()
    } else {
      setErrorMessage(result.message || 'Failed to submit lore.')
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-between selection:bg-primary/20">
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-2xl bg-background/90 border-b border-border px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/70 hover:bg-muted text-foreground text-xs font-semibold border border-border transition-all hover:scale-105 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-primary" /> Back to Home
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif text-lg sm:text-xl font-bold text-foreground leading-tight">
                Submit & Preserve Wisdom
              </div>
              <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                Living Archive • Multi-Parent Knowledge Intake
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onNavigateToMap}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted/60 hover:bg-muted text-foreground text-xs font-semibold border border-border transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span>3D Earth Map</span>
          </button>
        </div>
      </header>

      {/* Main Submit Screen Body */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8">
        {submittedId ? (
          /* Submission Success State */
          <div className="p-8 sm:p-12 rounded-3xl bg-card border border-emerald-500/40 shadow-2xl backdrop-blur-xl text-center max-w-2xl mx-auto space-y-6 animate-fade-rise">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold uppercase tracking-wider">
                Recorded into Knowledge Matrix
              </span>
              <h2 className="font-serif text-3xl font-bold text-foreground">
                Knowledge Safely Preserved!
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Thank you for contributing <strong className="text-foreground">{formData.title}</strong> to the universal living archive (Record ID #{submittedId}). It has been verified and registered into the multi-parent knowledge graph.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onNavigateToMap}
                className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-lg hover:scale-105 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Globe className="w-4 h-4" /> View on 3D Earth Globe
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmittedId(null)
                  setFormData({
                    title: '',
                    original_name: '',
                    phonetic: '',
                    category: 'Traditional Medicine',
                    region: 'South Asia',
                    sub_region: '',
                    content: '',
                    instructions_or_remedy: '',
                    cultural_significance: '',
                    custodians: '',
                    source_citations: '',
                    tags: 'ayurveda, immunity, herbal',
                    image_url: ''
                  })
                  resetTranscript()
                  setActiveSection('form')
                }}
                className="px-6 py-3 rounded-full bg-muted border border-border text-foreground text-sm font-medium hover:bg-muted/80 transition-colors"
              >
                Submit Another Wisdom
              </button>
            </div>
          </div>
        ) : (
          /* Submission Form & Live Audio Transcription Workflow */
          <div className="space-y-6">
            {/* Top Navigation Tabs */}
            <div className="flex items-center justify-between p-1.5 rounded-2xl bg-card border border-border">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSection('form')}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeSection === 'form'
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <FileText className="w-4 h-4" /> Lore & Remedy Form
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('preview')}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeSection === 'preview'
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Eye className="w-4 h-4" /> Live Archive Preview
                </button>
              </div>

              <div className="text-[11px] font-mono text-muted-foreground hidden sm:flex items-center gap-1.5 pr-3">
                <Sparkles className="w-3.5 h-3.5 text-primary" /> Auto-Translated Archive Presentation
              </div>
            </div>

            {/* Error Notification */}
            {errorMessage && (
              <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/40 text-red-300 text-sm flex items-center gap-3 animate-fade-rise">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* TAB 1: FORM & REAL-TIME AUDIO INGESTION */}
            {activeSection === 'form' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Form Fields & Live Audio Engine */}
                <div className="lg:col-span-8 space-y-6">
                  {/* REAL-TIME AUDIO TRANSCRIPTION MODULE */}
                  <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-card via-card to-blue-950/30 border border-primary/30 shadow-2xl backdrop-blur-xl space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center">
                          <Mic className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-bold text-foreground">
                            Real-Time Audio Dictation & Transcription
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            Speak your oral lore or recipe directly. Words are transcribed live as you speak.
                          </p>
                        </div>
                      </div>

                      {/* Language Selector */}
                      <select
                        value={selectedLanguage}
                        onChange={(e) => setSelectedLanguage(e.target.value)}
                        className="px-3 py-1.5 rounded-xl bg-muted/60 border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      >
                        <option value="en-US">English (US)</option>
                        <option value="en-IN">English (India)</option>
                        <option value="hi-IN">हिन्दी (Hindi)</option>
                        <option value="sa-IN">संस्कृतम् (Sanskrit)</option>
                        <option value="es-ES">Español (Spanish)</option>
                        <option value="fr-FR">Français (French)</option>
                        <option value="ja-JP">日本語 (Japanese)</option>
                      </select>
                    </div>

                    {/* Transcription Error */}
                    {transcriptionError && (
                      <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300 text-xs">
                        {transcriptionError}
                      </div>
                    )}

                    {/* Live Microphone Recording Button & Visualizer */}
                    <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-muted/30 border border-border">
                      <button
                        type="button"
                        onClick={
                          isListening
                            ? stopTranscription
                            : () => startTranscription(selectedLanguage)
                        }
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all cursor-pointer shadow-xl flex-shrink-0 ${
                          isListening
                            ? 'bg-red-500 text-white animate-pulse ring-4 ring-red-500/30 scale-105'
                            : 'bg-primary text-primary-foreground hover:scale-105 ring-2 ring-primary/30'
                        }`}
                        title={isListening ? 'Stop Recording' : 'Start Audio Dictation'}
                      >
                        {isListening ? (
                          <MicOff className="w-7 h-7" />
                        ) : (
                          <Mic className="w-7 h-7" />
                        )}
                      </button>

                      <div className="flex-1 w-full space-y-2 text-center sm:text-left">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-foreground flex items-center gap-2">
                            {isListening ? (
                              <>
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                                <span className="text-red-400">Live Recording & Streaming Transcription...</span>
                              </>
                            ) : (
                              <span className="text-muted-foreground">Click mic to record oral testimony</span>
                            )}
                          </span>
                          {isListening && (
                            <span className="text-[10px] font-mono text-primary animate-pulse">
                              Level: {Math.round(audioLevel * 100)}%
                            </span>
                          )}
                        </div>

                        {/* Animated Audio Waveform Level Bars */}
                        <div className="h-4 w-full bg-black/40 rounded-full overflow-hidden p-0.5 flex items-center gap-1 border border-white/5">
                          {Array.from({ length: 24 }).map((_, idx) => {
                            const barHeight = isListening
                              ? Math.max(15, Math.min(100, (audioLevel * 100 * (1 + Math.sin(idx * 0.8))) / 1.5))
                              : 15
                            return (
                              <div
                                key={idx}
                                className="flex-1 rounded-full transition-all duration-100"
                                style={{
                                  height: `${barHeight}%`,
                                  backgroundColor: isListening ? '#FFD700' : '#4a5568'
                                }}
                              />
                            )
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Real-time Transcription Stream Viewer */}
                    {(transcript || interimTranscript || isListening) && (
                      <div className="space-y-2 animate-fade-rise">
                        <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                          <span>Live Speech Transcript:</span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={resetTranscript}
                              className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" /> Clear
                            </button>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-card border border-border text-sm min-h-[70px] leading-relaxed shadow-inner">
                          <span className="text-foreground">{transcript}</span>
                          {interimTranscript && (
                            <span className="text-amber-400 italic font-medium ml-1 animate-pulse">
                              {interimTranscript}
                            </span>
                          )}
                        </div>

                        {/* Quick Insertion Actions */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleInsertTranscriptToContent}
                            className="px-3 py-1.5 rounded-full bg-primary/15 hover:bg-primary/25 text-primary border border-primary/30 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <PlusCircle className="w-3.5 h-3.5" /> Insert into Lore Description
                          </button>
                          <button
                            type="button"
                            onClick={handleInsertTranscriptToRemedy}
                            className="px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <PlusCircle className="w-3.5 h-3.5" /> Insert into Preparation Protocol
                          </button>
                          {audioUrl && (
                            <audio src={audioUrl} controls className="h-8 ml-auto max-w-[200px]" />
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Form Input Fields */}
                  <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-2xl backdrop-blur-xl space-y-5">
                    {/* Title & Vernacular Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Title of Lore, Remedy, or Practice *
                        </label>
                        <input
                          type="text"
                          name="title"
                          required
                          value={formData.title}
                          onChange={handleInputChange}
                          placeholder="e.g. Holy Basil & Pepper Cough Decoction"
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Vernacular / Native Script
                        </label>
                        <input
                          type="text"
                          name="original_name"
                          value={formData.original_name}
                          onChange={handleInputChange}
                          placeholder="e.g. तुलसी कषाय, ಯಕ್ಷಗಾನ, Rongoā"
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner font-serif"
                        />
                      </div>
                    </div>

                    {/* Category & Region */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Knowledge Category *
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="Traditional Medicine">🌿 Traditional Medicine & Healing</option>
                          <option value="Folklores & Myths">📜 Folklores, Myths & Oral Epics</option>
                          <option value="Traditional Culture">✨ Sacred Living Culture & Rites</option>
                          <option value="Regional History">🏛️ Sacred Architecture & History</option>
                          <option value="Traditional Cuisine">🍲 Traditional Food & Ethnobotany</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Geographic Region *
                        </label>
                        <select
                          name="region"
                          value={formData.region}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="South Asia">South Asia (India, Nepal, Sri Lanka)</option>
                          <option value="East Asia">East Asia (China, Japan, Korea)</option>
                          <option value="Latin America & Andes">Latin America & Andes (Peru, Brazil, Mexico)</option>
                          <option value="West Africa">West Africa (Ghana, Nigeria)</option>
                          <option value="North America">North America (Native America / Diné)</option>
                          <option value="Oceania & Australia">Oceania & Australia (Dreamtime)</option>
                          <option value="Europe & Nordic">Europe & Nordic (Celtic, Alpine)</option>
                          <option value="Middle East & North Africa">Middle East & North Africa (Egypt, Nile)</option>
                        </select>
                      </div>
                    </div>

                    {/* Sub Region / Locality */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Specific Locality / Village / District
                        </label>
                        <input
                          type="text"
                          name="sub_region"
                          value={formData.sub_region}
                          onChange={handleInputChange}
                          placeholder="e.g. Western Ghats / Oaxaca Valley / Kyoto"
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Lineage Keepers / Custodian Community
                        </label>
                        <input
                          type="text"
                          name="custodians"
                          value={formData.custodians}
                          onChange={handleInputChange}
                          placeholder="e.g. Village Vaidyas / Quechua Elders"
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                        />
                      </div>
                    </div>

                    {/* Narrative Lore Content */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                        Traditional Lore Narrative & Historical Context *
                      </label>
                      <textarea
                        name="content"
                        required
                        rows={4}
                        value={formData.content}
                        onChange={handleInputChange}
                        placeholder="Describe the story, healing method, or ritual in detail (or use live audio transcription above)..."
                        className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed shadow-inner"
                      />
                    </div>

                    {/* Preparation Protocol */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                        Step-by-Step Preparation Protocol / Ritual Practice
                      </label>
                      <textarea
                        name="instructions_or_remedy"
                        rows={3}
                        value={formData.instructions_or_remedy}
                        onChange={handleInputChange}
                        placeholder="1. Wash fresh botanical leaves.&#10;2. Boil with crushed peppercorns in spring water until reduced..."
                        className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed shadow-inner"
                      />
                    </div>

                    {/* Citations & Media */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Manuscript Citations / Oral References
                        </label>
                        <input
                          type="text"
                          name="source_citations"
                          value={formData.source_citations}
                          onChange={handleInputChange}
                          placeholder="e.g. Charaka Samhita, Oral Elder Songs"
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                          Image URL / Photo Attachment
                        </label>
                        <input
                          type="url"
                          name="image_url"
                          value={formData.image_url}
                          onChange={handleInputChange}
                          placeholder="https://images.unsplash.com/photo-..."
                          className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                        />
                      </div>
                    </div>

                    {/* Submit Action Bar */}
                    <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                        <ShieldCheck className="w-4 h-4 text-primary" />
                        <span>Preserved under living cultural open archive</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveSection('preview')}
                          className="px-5 py-3 rounded-full bg-muted hover:bg-muted/80 text-foreground text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-4 h-4 text-primary" /> Preview Presentation
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4" />
                          {isSubmitting ? 'Saving Wisdom...' : 'Publish to Living Archive'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>

                {/* Right Column: Live Interactive Card Preview */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="sticky top-24 space-y-4">
                    <div className="p-4 rounded-2xl bg-card border border-border shadow-md flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                        <Eye className="w-4 h-4 text-primary" /> Mini Card Preview
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveSection('preview')}
                        className="text-[11px] font-bold text-primary hover:underline cursor-pointer"
                      >
                        Full Preview →
                      </button>
                    </div>

                    {/* Simulated Knowledge Card */}
                    <div className="p-6 rounded-3xl bg-card border border-primary/40 shadow-2xl space-y-4 relative overflow-hidden">
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-primary/15 text-primary border border-primary/30">
                          {formData.category}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-primary" /> {formData.sub_region || formData.region}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-serif text-xl font-bold text-foreground">
                          {formData.title || 'Untitled Traditional Wisdom'}
                        </h4>
                        {formData.original_name && (
                          <div className="text-xs font-serif text-primary/90 mt-0.5">
                            {formData.original_name}
                          </div>
                        )}
                      </div>

                      {formData.image_url ? (
                        <div className="h-36 w-full rounded-2xl overflow-hidden bg-muted border border-border">
                          <img
                            src={formData.image_url}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-28 w-full rounded-2xl bg-muted/40 border border-dashed border-border flex flex-col items-center justify-center text-xs text-muted-foreground">
                          <UploadCloud className="w-6 h-6 mb-1 text-primary/60" />
                          <span>Optional Photo/Manuscript Preview</span>
                        </div>
                      )}

                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                        {formData.content || transcript || 'Enter lore narrative or speak into microphone to preview content.'}
                      </p>

                      {formData.instructions_or_remedy && (
                        <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-xs text-foreground">
                          <div className="font-semibold text-primary mb-0.5 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Preparation Protocol:
                          </div>
                          <div className="line-clamp-2">{formData.instructions_or_remedy}</div>
                        </div>
                      )}

                      <div className="pt-2 border-t border-border/80 text-[11px] text-muted-foreground flex items-center justify-between">
                        <span>By {formData.custodians || 'Traditional Knowledge Keepers'}</span>
                        <span className="text-primary font-medium">Record Preview</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* TAB 2: FULL INTERACTIVE LIVE ARCHIVE PREVIEW */
              <div className="p-6 sm:p-10 rounded-3xl bg-card border border-border shadow-2xl space-y-8 animate-fade-rise">
                {/* Preview Control Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-muted/40 border border-border">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-primary" /> Auto-Translated Preview Language:
                    </span>
                    <div className="flex items-center gap-1.5">
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => setPreviewLang(lang.code)}
                          className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            previewLang === lang.code
                              ? 'bg-primary text-primary-foreground shadow font-bold scale-105'
                              : 'bg-muted/60 text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {lang.nativeName}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePlayPreviewNarration}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                        isSpeaking
                          ? 'bg-amber-500 text-stone-950 border-amber-500 animate-pulse'
                          : 'bg-primary/15 text-primary border-primary/30 hover:bg-primary/25'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isSpeaking ? 'Stop Speech' : 'Listen to Spoken Voice'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveSection('form')}
                      className="px-4 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-bold transition-all cursor-pointer"
                    >
                      ← Edit Form
                    </button>
                  </div>
                </div>

                {isTranslatingPreview && (
                  <div className="text-center py-2 text-xs text-primary animate-pulse font-mono">
                    Translating live record into {SUPPORTED_LANGUAGES.find(l => l.code === previewLang)?.label}...
                  </div>
                )}

                {/* Archive Record Full Presentation */}
                <div className="space-y-6">
                  {/* Hero Banner Header */}
                  <div className="relative h-64 sm:h-80 w-full rounded-3xl overflow-hidden bg-muted border border-border shadow-inner">
                    {formData.image_url ? (
                      <img
                        src={formData.image_url}
                        alt={formData.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-amber-950/40 via-card to-blue-950/40 flex flex-col items-center justify-center text-center p-6 space-y-2">
                        <BookOpen className="w-12 h-12 text-primary/70 mb-2" />
                        <div className="font-serif text-2xl font-bold text-foreground">
                          {previewData.title || formData.title || 'Untitled Traditional Lore'}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Universal Oral Archive Presentation View
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow">
                            {formData.category}
                          </span>
                          <span className="px-3 py-1 rounded-full bg-black/60 text-white border border-white/20 text-xs font-mono">
                            {formData.sub_region || formData.region}
                          </span>
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">
                          {previewData.title || formData.title || 'Untitled Record'}
                        </h2>
                        {formData.original_name && (
                          <div className="text-sm font-serif text-primary">
                            {formData.original_name}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Metadata Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-muted/30 border border-border text-xs">
                    <div className="space-y-1">
                      <div className="text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-primary" /> Region
                      </div>
                      <div className="font-semibold text-foreground">{formData.region}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-muted-foreground flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-primary" /> Custodians
                      </div>
                      <div className="font-semibold text-foreground">{previewData.custodians || formData.custodians || 'Traditional Lineage'}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-primary" /> Preservation Status
                      </div>
                      <div className="font-semibold text-emerald-400">Living Verified Lore</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-muted-foreground flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-primary" /> Corroboration Proof
                      </div>
                      <div className="font-semibold text-primary">Initial Ingestion</div>
                    </div>
                  </div>

                  {/* Narrative Exposition */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-lg font-bold text-foreground flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary" /> Traditional Lore Exposition
                    </h3>
                    <p className="text-sm text-foreground/90 leading-relaxed bg-muted/20 p-6 rounded-2xl border border-border whitespace-pre-wrap">
                      {previewData.summary || formData.content || transcript || 'No narrative lore provided yet.'}
                    </p>
                  </div>

                  {/* Remedy / Preparation Protocol */}
                  {(previewData.remedy || formData.instructions_or_remedy) && (
                    <div className="space-y-3">
                      <h3 className="font-serif text-lg font-bold text-emerald-400 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-400" /> Preparation Protocol & Application
                      </h3>
                      <div className="text-sm text-foreground/90 leading-relaxed bg-emerald-950/20 border border-emerald-500/30 p-6 rounded-2xl whitespace-pre-wrap">
                        {previewData.remedy || formData.instructions_or_remedy}
                      </div>
                    </div>
                  )}

                  {/* Cultural Significance */}
                  {(previewData.significance || formData.cultural_significance) && (
                    <div className="space-y-3">
                      <h3 className="font-serif text-lg font-bold text-amber-400 flex items-center gap-2">
                        <Compass className="w-4 h-4 text-amber-400" /> Cultural Significance & Context
                      </h3>
                      <div className="text-sm text-foreground/90 leading-relaxed bg-amber-950/20 border border-amber-500/30 p-6 rounded-2xl whitespace-pre-wrap">
                        {previewData.significance || formData.cultural_significance}
                      </div>
                    </div>
                  )}

                  {/* Bottom Action Footer */}
                  <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveSection('form')}
                      className="px-6 py-3 rounded-full bg-muted border border-border text-foreground text-xs font-bold hover:bg-muted/80 transition-colors cursor-pointer"
                    >
                      ← Back to Edit Form
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSubmit()}
                      disabled={isSubmitting}
                      className="px-8 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      {isSubmitting ? 'Saving Wisdom...' : 'Publish Lore to Archive'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default SubmitScreen
