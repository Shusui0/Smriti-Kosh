import React, { useState, useEffect } from 'react'
import { ShieldCheck, Check, X, Sparkles, Clock, AlertTriangle, RefreshCw, BookOpen } from 'lucide-react'
import { ContributionItem, fetchContributions, approveAndPublishContribution, rejectContribution } from '@/lib/api'

interface AdminModerationModalProps {
  isOpen: boolean
  onClose: () => void
  onPublishSuccess?: () => void
}

export const AdminModerationModal: React.FC<AdminModerationModalProps> = ({
  isOpen,
  onClose,
  onPublishSuccess
}) => {
  const [statusFilter, setStatusFilter] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [contributions, setContributions] = useState<ContributionItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [actionMessage, setActionMessage] = useState<string | null>(null)

  const loadSubmissions = () => {
    setIsLoading(true)
    fetchContributions(statusFilter).then(res => {
      setContributions(res.items)
      setIsLoading(false)
    })
  }

  useEffect(() => {
    if (isOpen) {
      loadSubmissions()
    }
  }, [isOpen, statusFilter])

  if (!isOpen) return null

  const handleApprove = async (id: number) => {
    setActionMessage("Publishing contribution into live heritage archive...")
    const res = await approveAndPublishContribution(id)
    setActionMessage(res.message)
    loadSubmissions()
    if (onPublishSuccess) onPublishSuccess()
    setTimeout(() => setActionMessage(null), 3000)
  }

  const handleReject = async (id: number) => {
    const res = await rejectContribution(id)
    setActionMessage(res.message)
    loadSubmissions()
    setTimeout(() => setActionMessage(null), 3000)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fade-rise"
    >
      <div className="relative w-full max-w-4xl bg-card border border-border rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto custom-scrollbar flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 id="admin-title" className="text-xl sm:text-2xl font-serif font-bold text-foreground">
                Archive Moderation & Curatorial Panel
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Verify oral submissions, herbal claims, and publish approved wisdom into the permanent archive.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
            aria-label="Close moderation panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex items-center justify-between gap-4 my-6">
          <div className="flex items-center gap-2 p-1 rounded-xl bg-muted/40 border border-border">
            {(['pending', 'approved', 'rejected'] as const).map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  statusFilter === s
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {s} ({s === 'pending' ? contributions.length : ''})
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={loadSubmissions}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-muted/20 hover:bg-muted text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh Queue
          </button>
        </div>

        {/* Action notification */}
        {actionMessage && (
          <div className="p-3 mb-4 rounded-xl bg-primary/10 border border-primary/20 text-xs text-foreground font-medium flex items-center gap-2 animate-fade-rise">
            <Sparkles className="w-4 h-4 text-primary" /> {actionMessage}
          </div>
        )}

        {/* Submissions List */}
        <div className="space-y-4 flex-1">
          {isLoading ? (
            <div className="p-12 text-center text-xs text-muted-foreground animate-pulse">
              Loading moderation queue...
            </div>
          ) : contributions.length > 0 ? (
            contributions.map(item => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-muted/30 border border-border space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20">
                        {item.category}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {item.region} {item.sub_region ? `• ${item.sub_region}` : ''}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        by <strong>{item.contributor_name || 'Anonymous'}</strong>
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {item.title}
                    </h3>
                  </div>

                  {/* Status Badge */}
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase font-mono ${
                    item.status === 'approved'
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                      : item.status === 'rejected'
                      ? 'bg-red-950 text-red-300 border border-red-500/30'
                      : 'bg-amber-950 text-amber-300 border border-amber-500/30'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.content || item.summary}
                </p>

                {item.instructions_or_remedy && (
                  <div className="p-3 rounded-xl bg-card border border-border text-xs text-foreground">
                    <span className="font-semibold text-primary">Preparation Protocol: </span>
                    {item.instructions_or_remedy}
                  </div>
                )}

                {/* Moderation Actions */}
                {statusFilter === 'pending' && (
                  <div className="pt-3 border-t border-border flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => handleReject(item.id)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20 text-xs font-medium transition-colors"
                    >
                      <X className="w-3.5 h-3.5" /> Reject Submission
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApprove(item.id)}
                      className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 text-xs font-semibold transition-colors shadow-lg"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve & Publish to Archive
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="p-12 text-center bg-muted/20 border border-border rounded-2xl space-y-2">
              <BookOpen className="w-8 h-8 text-muted-foreground mx-auto opacity-50" />
              <div className="text-sm font-medium text-foreground">Moderation queue is clean!</div>
              <p className="text-xs text-muted-foreground">
                No submissions currently waiting for review in &lsquo;{statusFilter}&rsquo; status.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end pt-4 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-muted border border-border text-foreground font-medium text-xs hover:bg-muted/80 transition-colors"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  )
}
