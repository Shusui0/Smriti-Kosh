import React, { useState, useEffect } from 'react'
import { GitBranch, Layers, Sparkles, Network, ArrowRight, Share2, Info, CheckCircle2 } from 'lucide-react'
import { GraphNode, fetchGraphTree, fetchGraphNodeDetail, fetchCategoryLinks, CategoryLinksResponse } from '@/lib/api'

export const KnowledgeGraphView: React.FC = () => {
  const [phase, setPhase] = useState<number>(1)
  const [treeData, setTreeData] = useState<GraphNode | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ROOT')
  const [selectedNodeDetail, setSelectedNodeDetail] = useState<any>(null)
  const [categoryLinks, setCategoryLinks] = useState<CategoryLinksResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch Tree
  useEffect(() => {
    setIsLoading(true)
    fetchGraphTree(phase).then(tree => {
      setTreeData(tree)
      setIsLoading(false)
    })
  }, [phase])

  // Fetch selected node detail
  useEffect(() => {
    if (selectedNodeId) {
      fetchGraphNodeDetail(selectedNodeId, phase).then(detail => {
        setSelectedNodeDetail(detail)
      })

      if (selectedNodeId.startsWith('CAT-') || selectedNodeId.toLowerCase().includes('cat')) {
        fetchCategoryLinks(selectedNodeId, phase).then(links => {
          setCategoryLinks(links)
        })
      } else {
        setCategoryLinks(null)
      }
    }
  }, [selectedNodeId, phase])

  // Node visual layout coordinates
  const nodesLayout: Record<string, { x: number; y: number; color: string; label: string; type: string }> = {
    ROOT: { x: 350, y: 50, color: '#8B4513', label: 'Smriti-Kosh (Root)', type: 'root' },
    IN: { x: 200, y: 150, color: '#FF9933', label: 'India', type: 'country' },
    'IN-KA': { x: 100, y: 260, color: '#E07A5F', label: 'Karnataka', type: 'state' },
    'IN-KL': { x: 220, y: 260, color: '#81B29A', label: 'Kerala', type: 'state' },
    'IN-TN': { x: 340, y: 260, color: '#3D405B', label: 'Tamil Nadu', type: 'state' },
    'CAT-TRADMED': { x: 160, y: 380, color: '#2A9D8F', label: 'Traditional Medicine', type: 'category' },
    'CAT-TRADCULT': { x: 300, y: 380, color: '#F4A261', label: 'Traditional Culture', type: 'category' },
    'CAT-FOLKLORE': { x: 460, y: 260, color: '#E76F51', label: 'Folklore (Phase 2)', type: 'category' },
    'CAT-HISTORY': { x: 560, y: 380, color: '#457B9D', label: 'History (Phase 2)', type: 'category' },
  }

  // Active edges
  const edges = [
    { from: 'ROOT', to: 'IN' },
    { from: 'IN', to: 'IN-KA' },
    { from: 'IN', to: 'IN-KL' },
    { from: 'IN', to: 'IN-TN' },
    { from: 'ROOT', to: 'CAT-TRADMED' },
    { from: 'ROOT', to: 'CAT-TRADCULT' },
    { from: 'IN-KA', to: 'CAT-TRADMED' },
    { from: 'IN-KL', to: 'CAT-TRADMED' },
    { from: 'IN-TN', to: 'CAT-TRADMED' },
    { from: 'IN-KA', to: 'CAT-TRADCULT' },
    ...(phase >= 2 ? [
      { from: 'ROOT', to: 'CAT-FOLKLORE' },
      { from: 'ROOT', to: 'CAT-HISTORY' },
      { from: 'IN-TN', to: 'CAT-HISTORY' }
    ] : [])
  ]

  return (
    <section id="interview" className="relative z-10 w-full py-20 px-6 sm:px-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-border pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <Network className="w-3.5 h-3.5" /> Obsidian-Style Universal DAG
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-foreground">
            Universal Knowledge Graph & Hierarchy
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mt-2 font-light">
            Explore multi-parent relationships where traditional disciplines (like Ayurveda or folklore) transcend geographic boundaries and link universally across regions.
          </p>
        </div>

        {/* Phase Gating Selector */}
        <div className="flex items-center gap-2 p-1.5 rounded-full bg-muted/60 border border-border self-start md:self-auto">
          <span className="text-xs text-muted-foreground px-2">Gating Phase:</span>
          {[1, 2, 3].map(p => (
            <button
              key={p}
              type="button"
              onClick={() => setPhase(p)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                phase === p
                  ? 'bg-primary text-primary-foreground shadow-md font-bold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Phase {p}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: SVG Visualizer + Detail Inspector Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: SVG Knowledge Graph Canvas */}
        <div className="lg:col-span-8 bg-card border border-border rounded-3xl p-6 backdrop-blur-xl relative shadow-2xl overflow-hidden min-h-[500px]">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-border text-xs text-muted-foreground">
            <span className="flex items-center gap-1 font-mono">
              <GitBranch className="w-3.5 h-3.5 text-primary" /> Active DAG Topology (Phase {phase})
            </span>
            <span className="text-[11px] bg-muted px-2 py-0.5 rounded">
              Click any node to inspect hierarchy & universal links
            </span>
          </div>

          {/* Interactive SVG Diagram */}
          <div className="w-full overflow-x-auto custom-scrollbar flex justify-center">
            <svg viewBox="0 0 700 460" className="w-full max-w-[700px] h-[440px] select-none">
              {/* Defs for gradients & markers */}
              <defs>
                <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E7A855" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#2A9D8F" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Connecting Edges */}
              {edges.map((edge, idx) => {
                const fromNode = nodesLayout[edge.from]
                const toNode = nodesLayout[edge.to]
                if (!fromNode || !toNode) return null
                const isHighlighted = selectedNodeId === edge.from || selectedNodeId === edge.to

                return (
                  <line
                    key={idx}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke={isHighlighted ? '#FFD700' : 'rgba(255,255,255,0.15)'}
                    strokeWidth={isHighlighted ? 2.5 : 1.2}
                    strokeDasharray={edge.from.startsWith('IN') && edge.to.startsWith('CAT') ? '4 3' : 'none'}
                    className="transition-all duration-300"
                  />
                )
              })}

              {/* Render Nodes */}
              {Object.entries(nodesLayout).map(([nodeId, n]) => {
                // Filter out phase 2 nodes if phase is 1
                if (nodeId.includes('FOLKLORE') && phase < 2) return null
                if (nodeId.includes('HISTORY') && phase < 2) return null

                const isSelected = selectedNodeId === nodeId

                return (
                  <g
                    key={nodeId}
                    transform={`translate(${n.x}, ${n.y})`}
                    onClick={() => setSelectedNodeId(nodeId)}
                    className="cursor-pointer group"
                  >
                    {/* Glow ring if selected */}
                    {isSelected && (
                      <circle
                        r={28}
                        fill="none"
                        stroke="#FFD700"
                        strokeWidth={2}
                        className="animate-pulse"
                      />
                    )}

                    {/* Node circle */}
                    <circle
                      r={20}
                      fill={n.color}
                      stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.3)'}
                      strokeWidth={isSelected ? 2.5 : 1}
                      className="group-hover:scale-110 transition-transform duration-200"
                    />

                    {/* Node Icon/Letter */}
                    <text
                      textAnchor="middle"
                      dy="4.5"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="Inter, sans-serif"
                    >
                      {nodeId.length <= 4 ? nodeId : nodeId.slice(4, 7)}
                    </text>

                    {/* Node Label Below */}
                    <text
                      textAnchor="middle"
                      dy="34"
                      fill={isSelected ? '#FFD700' : '#E2E8F0'}
                      fontSize="10"
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      fontFamily="Inter, sans-serif"
                    >
                      {n.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Right: Node Detail & Universal Linking Inspector */}
        <div className="lg:col-span-4 bg-card border border-border rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Info className="w-4 h-4 text-primary" /> Node Inspector
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              {selectedNodeId}
            </span>
          </div>

          {selectedNodeDetail ? (
            <div className="space-y-5">
              <div>
                <h4 className="font-serif text-2xl font-bold text-foreground">
                  {selectedNodeDetail.node?.name || selectedNodeId}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedNodeDetail.node?.metadata?.description || 'Universal Graph Node'}
                </p>
              </div>

              {/* Breadcrumb Pathways */}
              {selectedNodeDetail.breadcrumbPaths && selectedNodeDetail.breadcrumbPaths.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase text-muted-foreground">
                    Resolved Breadcrumb Pathways:
                  </span>
                  <div className="space-y-1.5">
                    {selectedNodeDetail.breadcrumbPaths.map((path: any[], pIdx: number) => (
                      <div key={pIdx} className="p-2.5 rounded-xl bg-muted/40 border border-border text-xs flex items-center flex-wrap gap-1.5 font-mono">
                        {path.map((step, sIdx) => (
                          <React.Fragment key={step.nodeId}>
                            <span className={step.nodeId === selectedNodeId ? 'text-primary font-bold' : 'text-muted-foreground'}>
                              {step.name}
                            </span>
                            {sIdx < path.length - 1 && <ArrowRight className="w-3 h-3 text-muted-foreground opacity-60" />}
                          </React.Fragment>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Parents & Children */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-muted/20 border border-border">
                  <div className="text-[11px] font-semibold uppercase text-muted-foreground mb-1">
                    Direct Parents ({selectedNodeDetail.parents?.length || 0})
                  </div>
                  <div className="space-y-1 text-xs text-foreground font-medium">
                    {selectedNodeDetail.parents?.map((p: any) => (
                      <button
                        key={p.nodeId}
                        onClick={() => setSelectedNodeId(p.nodeId)}
                        className="block text-left hover:text-primary transition-colors truncate"
                      >
                        • {p.name}
                      </button>
                    )) || <span className="text-muted-foreground italic">None (Root)</span>}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-muted/20 border border-border">
                  <div className="text-[11px] font-semibold uppercase text-muted-foreground mb-1">
                    Direct Children ({selectedNodeDetail.children?.length || 0})
                  </div>
                  <div className="space-y-1 text-xs text-foreground font-medium">
                    {selectedNodeDetail.children?.map((c: any) => (
                      <button
                        key={c.nodeId}
                        onClick={() => setSelectedNodeId(c.nodeId)}
                        className="block text-left hover:text-primary transition-colors truncate"
                      >
                        • {c.name}
                      </button>
                    )) || <span className="text-muted-foreground italic">Leaf Node</span>}
                  </div>
                </div>
              </div>

              {/* Universal Category Linking Proof */}
              {categoryLinks && (
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Universal Multi-Parent Linking Verified
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <strong>{categoryLinks.categoryName}</strong> is linked under <strong>{categoryLinks.linkedRegionsCount}</strong> distinct regions in the graph DAG without data duplication.
                  </p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {categoryLinks.linkedRegions.map(reg => (
                      <span key={reg.nodeId} className="px-2 py-0.5 rounded text-[10px] font-medium bg-muted text-foreground border border-border">
                        {reg.name} ({reg.nodeId})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-muted-foreground">
              Select a node in the graph diagram to view properties.
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
