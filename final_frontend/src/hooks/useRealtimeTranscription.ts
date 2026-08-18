import { useState, useEffect, useRef, useCallback } from 'react'

export interface RealtimeTranscriptionResult {
  isListening: boolean
  isRecordingAudio: boolean
  transcript: string
  interimTranscript: string
  audioUrl: string | null
  audioBlob: Blob | null
  audioLevel: number // 0 to 1 for visualizer
  error: string | null
  isSupported: boolean
  startTranscription: (lang?: string) => Promise<void>
  stopTranscription: () => void
  resetTranscript: () => void
  setTranscript: React.Dispatch<React.SetStateAction<string>>
}

/**
 * Custom Hook for Live Real-Time Speech-to-Text Transcription & Audio Waveform Analysis.
 * Leverages Web Speech Recognition API with interim streaming results + Web Audio AnalyserNode.
 */
export function useRealtimeTranscription(): RealtimeTranscriptionResult {
  const [isListening, setIsListening] = useState(false)
  const [isRecordingAudio, setIsRecordingAudio] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [audioLevel, setAudioLevel] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [isSupported, setIsSupported] = useState(true)

  const recognitionRef = useRef<any>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const animFrameRef = useRef<number | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      setIsSupported(false)
    }
  }, [])

  // Audio frequency analyzer loop for visualizer
  const analyzeAudioLevels = useCallback(() => {
    if (!analyserRef.current) return
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount)
    analyserRef.current.getByteFrequencyData(dataArray)

    // Calculate average amplitude
    let sum = 0
    for (let i = 0; i < dataArray.length; i++) {
      sum += dataArray[i]
    }
    const avg = sum / dataArray.length
    const normalized = Math.min(1, avg / 128)
    setAudioLevel(normalized)

    animFrameRef.current = requestAnimationFrame(analyzeAudioLevels)
  }, [])

  const startTranscription = useCallback(
    async (lang = 'en-US') => {
      setError(null)
      setInterimTranscript('')

      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

      if (!SpeechRecognition) {
        setError('Speech Recognition is not natively supported in this browser. Please use Chrome/Edge or type manually.')
        return
      }

      try {
        // 1. Initialize Microphone Stream for Audio Recording & Visualizer
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
        streamRef.current = stream

        // Web Audio Analyser
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
        audioContextRef.current = audioCtx
        const source = audioCtx.createMediaStreamSource(stream)
        const analyser = audioCtx.createAnalyser()
        analyser.fftSize = 64
        source.connect(analyser)
        analyserRef.current = analyser

        analyzeAudioLevels()

        // MediaRecorder for capturing audio file
        audioChunksRef.current = []
        const mediaRecorder = new MediaRecorder(stream)
        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunksRef.current.push(e.data)
        }
        mediaRecorder.onstop = () => {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' })
          const url = URL.createObjectURL(blob)
          setAudioBlob(blob)
          setAudioUrl(url)
          setIsRecordingAudio(false)
        }
        mediaRecorder.start(250)
        mediaRecorderRef.current = mediaRecorder
        setIsRecordingAudio(true)

        // 2. Initialize Continuous Real-time Speech Recognition
        const recognition = new SpeechRecognition()
        recognition.continuous = true
        recognition.interimResults = true
        recognition.lang = lang
        recognition.maxAlternatives = 1

        recognition.onstart = () => {
          setIsListening(true)
        }

        recognition.onresult = (event: any) => {
          let currentFinal = ''
          let currentInterim = ''

          for (let i = event.resultIndex; i < event.results.length; i++) {
            const res = event.results[i]
            const text = res[0].transcript
            if (res.isFinal) {
              currentFinal += text + ' '
            } else {
              currentInterim += text
            }
          }

          if (currentFinal) {
            setTranscript((prev) => (prev ? prev.trim() + ' ' + currentFinal.trim() : currentFinal.trim()))
          }
          setInterimTranscript(currentInterim)
        }

        recognition.onerror = (event: any) => {
          console.warn('[SpeechRecognition Notice]', event.error)
          if (event.error === 'not-allowed') {
            setError('Microphone permission denied. Please allow microphone access in browser settings.')
          }
        }

        recognition.onend = () => {
          setIsListening(false)
          setInterimTranscript('')
        }

        recognition.start()
        recognitionRef.current = recognition
      } catch (err: any) {
        console.error('Failed to initialize audio transcription', err)
        setError(err.message || 'Could not access microphone.')
        setIsListening(false)
        setIsRecordingAudio(false)
      }
    },
    [analyzeAudioLevels]
  )

  const stopTranscription = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch (e) {
        // Ignore
      }
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current)
      animFrameRef.current = null
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close()
    }
    setIsListening(false)
    setInterimTranscript('')
    setAudioLevel(0)
  }, [])

  const resetTranscript = useCallback(() => {
    setTranscript('')
    setInterimTranscript('')
    setAudioUrl(null)
    setAudioBlob(null)
  }, [])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTranscription()
    }
  }, [stopTranscription])

  return {
    isListening,
    isRecordingAudio,
    transcript,
    interimTranscript,
    audioUrl,
    audioBlob,
    audioLevel,
    error,
    isSupported,
    startTranscription,
    stopTranscription,
    resetTranscript,
    setTranscript
  }
}
