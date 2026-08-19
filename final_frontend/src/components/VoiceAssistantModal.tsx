import React, { useState } from 'react'
import {
  Mic,
  MicOff,
  Volume2,
  Square,
  Sparkles,
  X,
  Compass,
  Tag,
  MapPin,
  ArrowRight,
  RotateCcw,
  Globe
} from 'lucide-react'
import { processVoiceQuery, HeritageItem } from '@/lib/api'
import {
  useAccessibility,
  SUPPORTED_LANGUAGES,
  SupportedLanguage
} from '@/context/AccessibilityContext'
import { useRealtimeTranscription } from '@/hooks/useRealtimeTranscription'

interface VoiceAssistantModalProps {
  isOpen: boolean
  onClose: () => void
  onOpenItem: (item: HeritageItem) => void
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  isOpen,
  onClose,
  onOpenItem
}) => {
  const { speakText, stopSpeech, isSpeaking, language, setLanguage, t } = useAccessibility()
  const [isProcessing, setIsProcessing] = useState(false)
  const [lastResponse, setLastResponse] = useState<any>(null)

  // Real-time speech-to-text hook
  const {
    isListening,
    transcript,
    interimTranscript,
    audioLevel,
    error: transcriptionError,
    startTranscription,
    stopTranscription,
    resetTranscript,
    setTranscript
  } = useRealtimeTranscription()

  if (!isOpen) return null

  const currentLangOption = SUPPORTED_LANGUAGES.find((l) => l.code === language)
  const currentSpeechLocale = currentLangOption?.speechLocale || 'en-IN'

  const handleStartListening = () => {
    stopSpeech()
    resetTranscript()
    setLastResponse(null)
    startTranscription(currentSpeechLocale)
  }

  const handleStopListening = () => {
    stopTranscription()
    if (transcript.trim()) {
      handleProcessQuery(transcript)
    }
  }

  const handleProcessQuery = async (queryText: string) => {
    if (!queryText.trim()) return
    setIsProcessing(true)
    const result = await processVoiceQuery(queryText)
    setLastResponse(result)
    setIsProcessing(false)

    // Voice narration in the selected audio language
    if (result.spokenResponseText) {
      speakText(result.spokenResponseText, language)
    }
  }

  const handleExamplePrompt = (promptText: string) => {
    setTranscript(promptText)
    handleProcessQuery(promptText)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-rise"
    >
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20 animate-pulse-glow">
              <Mic className="w-6 h-6" />
            </div>
            <div>
              <h2
                id="voice-modal-title"
                className="text-xl sm:text-2xl font-serif font-bold text-foreground"
              >
                Smriti Vani — Spoken Folklore Keeper
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Oral inquiry into ancient remedies and folklores with native accents.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              stopTranscription()
              stopSpeech()
              onClose()
            }}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors cursor-pointer"
            aria-label="Close voice assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Audio Language Quick Bar */}
        <div className="my-3 p-3 rounded-2xl bg-muted/40 border border-border flex items-center justify-between gap-3 flex-wrap">
          <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span>Spoken Voice Language:</span>
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {SUPPORTED_LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all border cursor-pointer ${
                  language === l.code
                    ? 'bg-primary text-primary-foreground border-primary font-bold shadow-sm'
                    : 'bg-card border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {l.nativeName}
              </button>
            ))}
          </div>
        </div>

        {/* Central Audio Microphone Interface with Live Waveform */}
        <div className="my-4 flex flex-col items-center justify-center text-center space-y-4">
          <button
            type="button"
            onClick={isListening ? handleStopListening : handleStartListening}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-2xl ${
              isListening
                ? 'bg-red-500 text-white animate-pulse ring-8 ring-red-500/30 scale-110'
                : 'bg-primary text-primary-foreground hover:scale-105 ring-4 ring-primary/20'
            }`}
            aria-label={isListening ? 'Stop voice listening' : 'Start speaking'}
          >
            {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
          </button>

          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {isListening ? (
                <span className="text-red-400 font-bold flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  Transcribing Voice ({currentSpeechLocale})... (Click mic to query)
                </span>
              ) : isProcessing ? (
                'Searching knowledge DAG for answers...'
              ) : (
                'Tap microphone to speak your question in real-time'
              )}
            </div>

            {/* Waveform Bar Level */}
            {isListening && (
              <div className="h-3 w-48 mx-auto bg-black/40 rounded-full overflow-hidden p-0.5 flex items-center gap-1 border border-white/5 mt-2">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-red-500 to-amber-400 rounded-full transition-all duration-75"
                    style={{
                      height: `${Math.min(100, Math.max(15, (audioLevel * 100 * (idx + 1)) % 100))}%`
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Real-time transcribed text box */}
          <div className="w-full min-h-16 p-4 rounded-2xl bg-card border border-border text-left shadow-inner flex flex-col justify-between">
            <div className="text-xs text-muted-foreground flex items-center justify-between">
              <span>Your Spoken Voice Inquiry:</span>
              {transcript && (
                <button
                  onClick={resetTranscript}
                  className="text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Clear
                </button>
              )}
            </div>
            <p className="text-sm font-medium text-foreground mt-1 min-h-6">
              {transcript || interimTranscript || (
                <span className="text-muted-foreground/60 italic font-light">
                  &ldquo;Ask about Ayurveda Triphala, Popol Vuh creation myth, or Australian Dreamtime
                  reminders...&rdquo;
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Processed Results & Knowledge Graph Extraction */}
        {lastResponse && (
          <div className="space-y-4 my-2 p-4 rounded-2xl bg-muted/20 border border-border/80 text-left animate-fade-rise">
            {/* Intent Badge */}
            <div className="flex items-center gap-2 flex-wrap text-xs">
              {lastResponse.intent?.detected_region && (
                <span className="px-2.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-medium">
                  Region: {lastResponse.intent.detected_region}
                </span>
              )}
              {lastResponse.intent?.detected_category && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 font-medium">
                  Category: {lastResponse.intent.detected_category}
                </span>
              )}
            </div>

            {/* Spoken Voice Answer Summary */}
            <div className="p-4 rounded-xl bg-card border border-border space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5" /> Lore Keeper Narration
                </span>
                <button
                  type="button"
                  onClick={() =>
                    isSpeaking
                      ? stopSpeech()
                      : speakText(lastResponse.spokenResponseText, language)
                  }
                  className="text-xs text-muted-foreground hover:text-foreground underline flex items-center gap-1 cursor-pointer"
                >
                  {isSpeaking ? (
                    <Square className="w-3 h-3 fill-current" />
                  ) : (
                    <Volume2 className="w-3 h-3" />
                  )}
                  {isSpeaking ? 'Mute' : 'Replay Voice'}
                </button>
              </div>
              <p className="text-sm text-foreground leading-relaxed font-light">
                {lastResponse.spokenResponseText}
              </p>
            </div>

            {/* Found Items Carousel / List */}
            {lastResponse.results && lastResponse.results.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase text-muted-foreground">
                  Found Archive Records:
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                  {lastResponse.results.map((item: HeritageItem) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        onClose()
                        onOpenItem(item)
                      }}
                      className="p-3 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-muted/40 cursor-pointer transition-all flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-xs text-primary font-medium">
                          {item.category} • {item.region}
                        </div>
                        <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                          {item.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Example Questions */}
        {!lastResponse && (
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Try asking questions like:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                'Tell me about Holy Basil tea remedy in South Asia',
                'Stories about Anansi the spider in West Africa',
                'Aboriginal Dreamtime water lore in Australia',
                'Classical martial healing therapies in Kerala'
              ].map((ex, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleExamplePrompt(ex)}
                  className="p-2.5 rounded-xl border border-border bg-muted/20 hover:bg-muted text-left text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  &ldquo;{ex}&rdquo;
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 flex justify-end pt-4 border-t border-border">
          <button
            type="button"
            onClick={() => {
              stopTranscription()
              stopSpeech()
              onClose()
            }}
            className="px-6 py-2 rounded-full bg-muted border border-border text-foreground font-medium text-xs hover:bg-muted/80 transition-colors cursor-pointer"
          >
            Close Voice Assistant
          </button>
        </div>
      </div>
    </div>
  )
}

export default VoiceAssistantModal
