import React, { useState, useEffect } from 'react'
import {
  ShieldCheck,
  Check,
  X,
  Sparkles,
  Clock,
  AlertTriangle,
  RefreshCw,
  BookOpen,
  Lock,
  KeyRound,
  ArrowRight,
  Eye,
  EyeOff,
  Trash2,
  Database,
  Layers
} from 'lucide-react'
import {
  ContributionItem,
  HeritageItem,
  fetchContributions,
  fetchHeritage,
  approveAndPublishContribution,
  rejectContribution,
  deleteContribution,
  deleteHeritageItem,
  verifyHostKey,
  getStoredHostKey
} from '@/lib/api'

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
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('smriti_host_authenticated') === 'true'
  })
  const [passcode, setPasscode] = useState('')
  const [passcodeError, setPasscodeError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)

  const [activeTab, setActiveTab] = useState<'submissions' | 'archive'>('submissions')
  const [statusFilter, setStatusFilter] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [contributions, setContributions] = useState<ContributionItem[]>([])
  const [archiveItems, setArchiveItems] = useState<HeritageItem[]>([])
  const [archiveSearch, setArchiveSearch] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [actionMessage, setActionMessage] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<{ type: 'contribution' | 'heritage'; id: number; title: string } | null>(null)

  const loadSubmissions = () => {
    setIsLoading(true)
    fetchContributions(statusFilter).then((res) => {
      setContributions(res.items)
      setIsLoading(false)
    })
  }

  const loadArchiveItems = () => {
    setIsLoading(true)
    fetchHeritage({ search: archiveSearch || undefined, limit: 50 }).then((res) => {
      setArchiveItems(res.items)
      setIsLoading(false)
    })
  }

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      if (activeTab === 'submissions') {
        loadSubmissions()
      } else {
        loadArchiveItems()
      }
    }
  }, [isOpen, statusFilter, activeTab, isAuthenticated, archiveSearch])

  if (!isOpen) return null

  const handleVerifyPasscode = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasscodeError(null)
    setIsVerifying(true)

    const res = await verifyHostKey(passcode.trim())
    setIsVerifying(false)

    if (res.success) {
      setIsAuthenticated(true)
      sessionStorage.setItem('smriti_host_authenticated', 'true')
    } else {
      setPasscodeError('Invalid Host Security Key. Access denied.')
    }
  }

  const handleApprove = async (id: number) => {
    setActionMessage('Confirming and publishing wisdom into live heritage archive...')
    const res = await approveAndPublishContribution(id)
    setActionMessage(res.message)
    loadSubmissions()
    if (onPublishSuccess) onPublishSuccess()
    setTimeout(() => setActionMessage(null), 4000)
  }

  const handleReject = async (id: number) => {
    const res = await rejectContribution(id)
    setActionMessage(res.message)
    loadSubmissions()
    setTimeout(() => setActionMessage(null), 3000)
  }

  const handleDeleteRecord = async () => {
    if (!confirmDeleteId) return
    const { type, id, title } = confirmDeleteId
    setConfirmDeleteId(null)

    if (type === 'contribution') {
      const res = await deleteContribution(id)
      setActionMessage(res.message || `Submission "${title}" permanently deleted.`)
      loadSubmissions()
    } else {
      const res = await deleteHeritageItem(id)
      setActionMessage(res.message || `Heritage item "${title}" permanently deleted from archive.`)
      loadArchiveItems()
      if (onPublishSuccess) onPublishSuccess()
    }
    setTimeout(() => setActionMessage(null), 4000)
  }

  const handleLogoutHost = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem('smriti_host_authenticated')
    setPasscode('')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-rise"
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
                Host Moderation & Curatorial Panel
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Protected host portal for reviewing lore, managing living records, and removing obsolete entries.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors cursor-pointer"
            aria-label="Close moderation panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AUTHENTICATION LOCK SCREEN */}
        {!isAuthenticated ? (
          <div className="my-10 flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-6">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-8 h-8 animate-pulse" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-foreground">
                Host Authentication Required
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                To keep the living database pristine, only verified hosts can review submissions and manage archive records. Enter your host authorization key.
              </p>
            </div>

            <form onSubmit={handleVerifyPasscode} className="w-full space-y-4">
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter secure host authorization key..."
                  className="w-full pl-10 pr-10 py-3 rounded-2xl bg-muted/40 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary shadow-inner"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {passcodeError && (
                <div className="text-xs text-rose-400 font-medium flex items-center justify-center gap-1.5 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
                  <AlertTriangle className="w-4 h-4" /> {passcodeError}
                </div>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-3 rounded-2xl bg-primary text-primary-foreground text-sm font-bold shadow-lg hover:scale-102 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isVerifying ? 'Authenticating...' : 'Unlock Host Panel'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED CURATOR DASHBOARD */
          <>
            {/* Top Mode Tabs: Submissions Queue vs Live Archive Records */}
            <div className="flex flex-wrap items-center justify-between gap-4 my-5 pb-3 border-b border-border/60">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('submissions')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'submissions'
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'bg-muted/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" /> Submissions Queue
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('archive')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'archive'
                      ? 'bg-primary text-primary-foreground shadow-md'
                      : 'bg-muted/50 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" /> Live Archive Records
                </button>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={activeTab === 'submissions' ? loadSubmissions : loadArchiveItems}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-medium transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} /> Refresh
                </button>
                <button
                  type="button"
                  onClick={handleLogoutHost}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/20 text-xs font-medium transition-colors cursor-pointer"
                >
                  Lock Host Panel
                </button>
              </div>
            </div>

            {/* Sub-Filters / Search */}
            {activeTab === 'submissions' ? (
              <div className="flex items-center gap-2 p-1 rounded-xl bg-muted/40 border border-border w-fit mb-4">
                {(['pending', 'approved', 'rejected'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                      statusFilter === s
                        ? 'bg-primary text-primary-foreground shadow-sm font-bold'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {s} ({s === statusFilter ? contributions.length : ''})
                  </button>
                ))}
              </div>
            ) : (
              <div className="mb-4">
                <input
                  type="text"
                  value={archiveSearch}
                  onChange={(e) => setArchiveSearch(e.target.value)}
                  placeholder="Search archive records to manage or delete..."
                  className="w-full max-w-md px-4 py-2 rounded-xl bg-muted/40 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary shadow-inner"
                />
              </div>
            )}

            {/* Action Alert Message */}
            {actionMessage && (
              <div className="mb-4 p-3 rounded-2xl bg-primary/10 border border-primary/30 text-primary text-xs font-medium flex items-center gap-2 animate-fade-rise">
                <Sparkles className="w-4 h-4" />
                <span>{actionMessage}</span>
              </div>
            )}

            {/* Permanent Deletion Confirmation Modal Overlay */}
            {confirmDeleteId && (
              <div className="mb-4 p-4 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs space-y-3 animate-fade-rise">
                <div className="font-bold flex items-center gap-2 text-rose-300 text-sm">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  Permanently Delete Record?
                </div>
                <p>
                  Are you sure you want to permanently delete <strong>&ldquo;{confirmDeleteId.title}&rdquo;</strong> (#{confirmDeleteId.id})? This action cannot be undone.
                </p>
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleDeleteRecord}
                    className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold transition-colors cursor-pointer shadow"
                  >
                    Yes, Delete Permanently
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-4 py-1.5 rounded-lg bg-muted text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Main Content List (Submissions Queue or Live Archive Records) */}
            <div className="flex-1 space-y-4 my-2 overflow-y-auto max-h-[48vh] pr-2">
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground text-sm flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-primary" /> Loading records...
                </div>
              ) : activeTab === 'submissions' ? (
                contributions.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-border rounded-3xl p-8 space-y-3">
                    <BookOpen className="w-10 h-10 text-muted-foreground mx-auto opacity-50" />
                    <div className="font-serif text-lg font-bold text-foreground">
                      No {statusFilter} traditions found
                    </div>
                    <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                      {statusFilter === 'pending'
                        ? 'All oral folklore and medical submissions have been reviewed.'
                        : `No contributions marked as ${statusFilter}.`}
                    </p>
                  </div>
                ) : (
                  contributions.map((c) => (
                    <div
                      key={c.id}
                      className="p-5 rounded-2xl bg-card border border-border/80 hover:border-border transition-all space-y-3 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-base font-bold text-foreground">
                              {c.title}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono uppercase">
                              {c.category}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                            <span>{c.region}</span>
                            <span>•</span>
                            <span>By {c.contributor_name || 'Anonymous Custodian'}</span>
                            {c.created_at && (
                              <>
                                <span>•</span>
                                <span className="flex items-center gap-1 font-mono text-[10px]">
                                  <Clock className="w-3 h-3" /> {new Date(c.created_at).toLocaleDateString()}
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider font-bold ${
                              c.status === 'approved'
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : c.status === 'rejected'
                                ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            }`}
                          >
                            {c.status}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-xs text-foreground/90 leading-relaxed bg-muted/30 p-3 rounded-xl border border-border/40">
                        {c.content || c.summary}
                      </p>

                      {c.instructions_or_remedy && (
                        <div className="text-xs text-emerald-400 bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-500/20">
                          <strong>Remedy / Protocol: </strong> {c.instructions_or_remedy}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-2 border-t border-border/50">
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId({ type: 'contribution', id: c.id, title: c.title })}
                          className="px-3 py-1.5 rounded-xl text-rose-400 hover:bg-rose-500/15 border border-rose-500/20 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                          title="Permanently delete from database"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" /> Delete Permanently
                        </button>

                        <div className="flex items-center gap-2">
                          {statusFilter === 'pending' && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleReject(c.id)}
                                className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" /> Reject
                              </button>
                              <button
                                type="button"
                                onClick={() => handleApprove(c.id)}
                                className="px-4 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" /> Confirm & Publish
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )
              ) : (
                /* LIVE ARCHIVE RECORDS TAB */
                archiveItems.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-border rounded-3xl p-8 space-y-3">
                    <Database className="w-10 h-10 text-muted-foreground mx-auto opacity-50" />
                    <div className="font-serif text-lg font-bold text-foreground">
                      No archive records found
                    </div>
                  </div>
                ) : (
                  archiveItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 rounded-2xl bg-card border border-border/80 hover:border-border transition-all space-y-3 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-base font-bold text-foreground">
                              {item.title}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono uppercase">
                              {item.category}
                            </span>
                            <span className="text-[10px] font-mono text-muted-foreground">
                              ID #{item.id}
                            </span>
                          </div>
                          <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                            <span>{item.region}</span>
                            {item.sub_region && <span>({item.sub_region})</span>}
                            <span>•</span>
                            <span>Proof: Corroborated {item.submission_count || 1}x</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId({ type: 'heritage', id: item.id, title: item.title })}
                          className="px-3 py-1.5 rounded-xl text-rose-400 hover:bg-rose-500/15 border border-rose-500/20 text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                          title="Permanently remove record from living archive"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-rose-400" /> Delete Permanently
                        </button>
                      </div>

                      <p className="text-xs text-foreground/90 leading-relaxed bg-muted/30 p-3 rounded-xl border border-border/40 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                  ))
                )
              )}
            </div>

            {/* Footer Notice */}
            <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Host Guard Mode Active
              </div>
              <p className="text-[11px] text-muted-foreground text-center sm:text-right">
                Deleting records removes them permanently from the SQLite database and all search indexes.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default AdminModerationModal
