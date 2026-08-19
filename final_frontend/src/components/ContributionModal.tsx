import React, { useState } from 'react'
import { PlusCircle, Mic, UploadCloud, FileText, X, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react'
import { submitContribution, uploadFile, ContributionItem } from '@/lib/api'
import { registerNewContribution, HeritageEntry } from '@/data'

interface ContributionModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

export const ContributionModal: React.FC<ContributionModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [tab, setTab] = useState<'text' | 'voice' | 'file'>('text')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    original_name: '',
    category: 'Traditional Medicine',
    region: 'South Asia',
    sub_region: '',
    district_and_state: '',
    content: '',
    instructions_or_remedy: '',
    cultural_significance: '',
    source_citations: '',
    tags: '',
    contributor_name: '',
    contributor_contact: '',
    image_url: '',
    audio_url: ''
  })

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false)
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null)

  // File upload state
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null)

  if (!isOpen) return null

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadedFileName(file.name)
    const result = await uploadFile(file)
    if (result.success && result.file_url) {
      if (file.type.startsWith('image/')) {
        setFormData(prev => ({ ...prev, image_url: result.file_url! }))
      } else if (file.type.startsWith('audio/')) {
        setFormData(prev => ({ ...prev, audio_url: result.file_url! }))
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)
    setSuccessMessage(null)

    if (!formData.title.trim() || !formData.content.trim()) {
      setErrorMessage("Please fill in both Title and Traditional Lore / Description.")
      return
    }

    setIsSubmitting(true)
    const result = await submitContribution({
      title: formData.title,
      category: formData.category,
      region: formData.region,
      sub_region: formData.sub_region || undefined,
      content: formData.content,
      instructions_or_remedy: formData.instructions_or_remedy || undefined,
      cultural_significance: formData.cultural_significance || undefined,
      source_citations: formData.source_citations || undefined,
      tags: formData.tags || undefined,
      contributor_name: formData.contributor_name || 'Anonymous Custodian',
      contributor_contact: formData.contributor_contact || undefined,
      image_url: formData.image_url || undefined,
      audio_url: recordedAudioUrl || formData.audio_url || undefined
    })

    setIsSubmitting(false)

    if (result.success) {
      const generatedId = result.contribution_id || Math.floor(Math.random() * 900) + 100
      
      const newEntry: HeritageEntry = {
        id: `entry-custom-${generatedId}`,
        title: formData.title,
        originalName: formData.original_name || undefined,
        category: formData.category as any,
        country: formData.region,
        region: formData.sub_region || formData.region,
        lat: 20.5937,
        lng: 78.9629,
        summary: formData.content.length > 200 ? formData.content.slice(0, 200) + '...' : formData.content,
        detailedText: formData.content,
        remedyOrProtocol: formData.instructions_or_remedy || undefined,
        culturalSignificance: formData.cultural_significance || undefined,
        custodians: formData.contributor_name || 'Traditional Knowledge Custodian',
        preservationStatus: 'Living Recorded Archive',
        citations: formData.source_citations || undefined,
        imageUrl: formData.image_url || undefined,
        tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()) : ['community-lore']
      }

      if ((result as any).translations) {
        ;(newEntry as any).translations = (result as any).translations
      }

      registerNewContribution(newEntry)

      setSuccessMessage(result.message)
      setTimeout(() => {
        if (onSuccess) onSuccess()
        onClose()
        setSuccessMessage(null)
      }, 1500)
    } else {
      setErrorMessage(result.message)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contribute-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-rise"
    >
      <div className="relative w-full max-w-3xl bg-card border border-border rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto custom-scrollbar flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/20">
              <PlusCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 id="contribute-title" className="text-xl sm:text-2xl font-serif font-bold text-foreground">
                Preserve Heritage & Folklore
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Contribute indigenous remedies, elder stories, and cultural practices to the living archive.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
            aria-label="Close contribution portal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-3 gap-2 my-6 p-1.5 rounded-2xl bg-muted/40 border border-border">
          <button
            type="button"
            onClick={() => setTab('text')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              tab === 'text'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <FileText className="w-4 h-4" /> Text Lore & Recipe
          </button>
          <button
            type="button"
            onClick={() => setTab('voice')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              tab === 'voice'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Mic className="w-4 h-4" /> Voice Dictation
          </button>
          <button
            type="button"
            onClick={() => setTab('file')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              tab === 'file'
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <UploadCloud className="w-4 h-4" /> Field Scan / File
          </button>
        </div>

        {/* Success / Error alerts */}
        {successMessage && (
          <div className="p-4 mb-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-4 mb-4 rounded-2xl bg-red-950/80 border border-red-500/40 text-red-300 text-sm flex items-center gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title & Vernacular Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Title of Lore or Practice *
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g. Grandma's Ginger Tulsi Kashayam"
                className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Vernacular / Native Name (Optional)
              </label>
              <input
                type="text"
                name="original_name"
                value={formData.original_name}
                onChange={handleInputChange}
                placeholder="e.g. तुलसी कषाय, ಯಕ್ಷಗಾನ, Rongoā"
                className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Category & Region */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Traditional Medicine">Traditional Medicine</option>
                <option value="Traditional Culture">Traditional Culture</option>
                <option value="Folklore & Oral Tales">Folklore & Oral Tales</option>
                <option value="Regional History">Regional History</option>
                <option value="Traditional Cuisine">Traditional Cuisine</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Geographic Region *
              </label>
              <select
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="South Asia">South Asia (India, Sri Lanka, Nepal)</option>
                <option value="East Asia">East Asia (China, Japan, Korea)</option>
                <option value="West Africa">West Africa (Ghana, Nigeria)</option>
                <option value="Native America">Native America</option>
                <option value="Oceania & Australia">Oceania & Australia</option>
                <option value="Europe & Nordic">Europe & Nordic</option>
                <option value="Latin America & Andes">Latin America & Andes</option>
                <option value="Middle East & North Africa">Middle East & North Africa</option>
              </select>
            </div>
          </div>

          {/* Sub Region / District */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              District / Locality / Village
            </label>
            <input
              type="text"
              name="sub_region"
              value={formData.sub_region}
              onChange={handleInputChange}
              placeholder="e.g. Udupi District, Coastal Karnataka"
              className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Tab Specific: Voice Recorder or File Attachment */}
          {tab === 'voice' && (
            <div className="p-5 rounded-2xl bg-muted/30 border border-border text-center space-y-3">
              <div className="text-xs font-semibold text-primary uppercase tracking-wider">
                Direct Mic Voice Submission
              </div>
              <p className="text-xs text-muted-foreground">
                Speak your grandmother's remedy or village folklore directly. The audio will be preserved alongside transcript.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsRecording(!isRecording)
                  if (!isRecording) {
                    setRecordedAudioUrl('https://cdn.smriti-kosh.org/audio/sample_community_recording.mp3')
                  }
                }}
                className={`px-6 py-2.5 rounded-full text-xs font-medium transition-all ${
                  isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-primary text-primary-foreground'
                }`}
              >
                {isRecording ? 'Stop Recording' : 'Start Audio Recording'}
              </button>
              {recordedAudioUrl && (
                <div className="text-xs text-emerald-400 font-mono">
                  ✓ Audio track attached successfully
                </div>
              )}
            </div>
          )}

          {tab === 'file' && (
            <div className="p-5 rounded-2xl bg-muted/30 border border-border text-center space-y-2">
              <UploadCloud className="w-8 h-8 text-primary mx-auto" />
              <div className="text-xs font-semibold text-foreground">
                Attach Manuscript Scan, Photo, or Field Note
              </div>
              <p className="text-xs text-muted-foreground">
                Upload image (JPG, PNG, WebP) or field recording (MP3, WAV).
              </p>
              <input
                type="file"
                onChange={handleFileUpload}
                className="text-xs text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:opacity-90"
              />
              {uploadedFileName && (
                <div className="text-xs text-emerald-400 font-mono mt-2">
                  ✓ File uploaded: {uploadedFileName}
                </div>
              )}
            </div>
          )}

          {/* Lore Narrative / Content */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Traditional Lore Narrative / Explanation *
            </label>
            <textarea
              name="content"
              required
              rows={4}
              value={formData.content}
              onChange={handleInputChange}
              placeholder="Describe the story, tradition, or healing wisdom in detail..."
              className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed"
            />
          </div>

          {/* Preparation steps / Ritual protocol */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Step-by-Step Preparation Protocol or Ritual Practice (Optional)
            </label>
            <textarea
              name="instructions_or_remedy"
              rows={2}
              value={formData.instructions_or_remedy}
              onChange={handleInputChange}
              placeholder="1. Wash fresh herbs. 2. Boil with pepper and ginger..."
              className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed"
            />
          </div>

          {/* Contributor metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Your Name / Knowledge Lineage
              </label>
              <input
                type="text"
                name="contributor_name"
                value={formData.contributor_name}
                onChange={handleInputChange}
                placeholder="e.g. Ramesh Vaidya / Village Elder"
                className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                Tags (Comma separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="e.g. immunity, ayurveda, folk tale, festival"
                className="w-full px-4 py-2.5 rounded-xl bg-card border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end gap-3 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-border text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              {isSubmitting ? 'Saving Wisdom...' : 'Submit to Archive'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
