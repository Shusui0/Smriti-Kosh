import React, { useState, useEffect } from 'react'
import { GitBranch, Layers, Sparkles, Network, ArrowRight, Share2, Info, CheckCircle2 } from 'lucide-react'
import {
  GraphNode,
  fetchGraphTree,
  fetchGraphNodeDetail,
  fetchCategoryLinks,
  CategoryLinksResponse,
  GraphNodeDetailResponse
} from '@/lib/api'

export const KnowledgeGraphView: React.FC = () => {
  const [phase, setPhase] = useState<number>(1)
  const [treeData, setTreeData] = useState<GraphNode | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ROOT')
  const [selectedNodeDetail, setSelectedNodeDetail] = useState<GraphNodeDetailResponse | null>(null)
  const [categoryLinks, setCategoryLinks] = useState<CategoryLinksResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch Tree
  useEffect(() => {
    setIsLoading(true)
    fetchGraphTree('ROOT', phase).then((tree: GraphNode | null) => {
      setTreeData(tree)
      setIsLoading(false)
    })
  }, [phase])

  // Fetch selected node detail
  useEffect(() => {
    if (selectedNodeId) {
      fetchGraphNodeDetail(selectedNodeId, phase).then((detail: GraphNodeDetailResponse | null) => {
        setSelectedNodeDetail(detail)
      })

      if (selectedNodeId.startsWith('CAT-') || selectedNodeId.toLowerCase().includes('cat')) {
        fetchCategoryLinks(selectedNodeId, phase).then((links: CategoryLinksResponse | null) => {
          setCategoryLinks(links)
        })
      } else {
        setCategoryLinks(null)
      }
    }
  }, [selectedNodeId, phase])

  const nodesLayout: Record<string, { x: number; y: number; color: string; label: string; type: string }> = {
    ROOT: { x: 350, y: 50, color: '#8B4513', label: 'Smriti-Kosh (Root)', type: 'root' },
    IN: { x: 200, y: 150, color: '#FF9933', label: 'India', type: 'country' },
    'IN-KA': { x: 100, y: 260, color: '#E07A5F', label: 'Karnataka', type: 'state' },
    'IN-KL': { x: 220, y: 260, color: '#81B29A', label: 'Kerala', type: 'state' },
    'IN-TN': { x: 340, y: 260, color: '#3D405B', label: 'Tamil Nadu', type: 'state' },
    'CAT-TRADMED': { x: 160, y: 380, color: '#2A9D8F', label: 'Traditional Medicine', type: 'category' },
    'CAT-TRADCULT': { x: 300, y: 380, color: '#F4A261', label: 'Traditional Culture', type: 'category' },
    'CAT-FOLKLORE': { x: 460, y: 260, color: '#E76F51', label: 'Folklore (Phase 2)', type: 'category' },
    'CAT-HISTORY': { x: 560, y: 380, color: '#457B9D', label: 'History (Phase 2)', type: 'category' }
  }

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
    ...(phase >= 2
      ? [
          { from: 'ROOT', to: 'CAT-FOLKLORE' },
          { from: 'ROOT', to: 'CAT-HISTORY' },
          { from: 'IN-TN', to: 'CAT-HISTORY' }
        ]
      : [])
  ]

  return (
    <section id="interview" className="relative z-10 w-full py-20 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-border pb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <Network className="w-3.5 h-3.5" /> Obsidian-Style Universal DAG
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-foreground">
            Universal Knowledge Graph & Hierarchy
          </h2>
        </div>

        <div className="flex items-center gap-2 p-1.5 rounded-full bg-muted/60 border border-border">
          <span className="text-xs text-muted-foreground px-2">Gating Phase:</span>
          {[1, 2, 3].map((p) => (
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

      <div className="bg-card border border-border rounded-3xl p-6 shadow-2xl">
        <div className="w-full flex justify-center overflow-x-auto">
          <svg width="700" height="460" className="select-none">
            {edges.map((e, idx) => {
              const fromN = nodesLayout[e.from]
              const toN = nodesLayout[e.to]
              if (!fromN || !toN) return null
              return (
                <line
                  key={idx}
                  x1={fromN.x}
                  y1={fromN.y}
                  x2={toN.x}
                  y2={toN.y}
                  stroke="#4b5563"
                  strokeWidth="2"
                  strokeDasharray={e.to.startsWith('CAT-') ? '4,4' : undefined}
                />
              )
            })}

            {Object.entries(nodesLayout).map(([id, n]) => {
              const isSelected = selectedNodeId === id
              return (
                <g
                  key={id}
                  transform={`translate(${n.x}, ${n.y})`}
                  onClick={() => setSelectedNodeId(id)}
                  className="cursor-pointer"
                >
                  <circle
                    r={isSelected ? 22 : 18}
                    fill={n.color}
                    stroke={isSelected ? '#fff' : '#1f2937'}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <text
                    y={32}
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="11"
                    className="font-mono text-foreground font-semibold"
                  >
                    {n.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>
    </section>
  )
}

export default KnowledgeGraphView
