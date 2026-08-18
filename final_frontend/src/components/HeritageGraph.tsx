import React, { useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  Position,
  Handle
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { CountryHeritageData, HeritageEntry } from '@/data'
import { Sparkles, BookOpen, Heart, Shield, Landmark, ArrowUpRight, Compass } from 'lucide-react'

interface HeritageGraphProps {
  country: CountryHeritageData
  onSelectEntry: (entry: HeritageEntry) => void
}

// Custom Node for Knowledge Domains (Medicine, Folklore, Traditions, History)
function CategoryNode({
  data
}: {
  data: { label: string; icon: string; color: string; count: number; description: string }
}) {
  return (
    <div
      className="px-5 py-3.5 rounded-2xl bg-card/95 border-2 shadow-2xl backdrop-blur-xl min-w-[200px] transition-all hover:scale-105"
      style={{ borderColor: data.color }}
    >
      <Handle type="target" position={Position.Top} className="!bg-primary !w-2.5 !h-2.5" />
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ backgroundColor: `${data.color}25`, border: `1px solid ${data.color}60` }}
        >
          {data.icon}
        </div>
        <div>
          <div className="text-xs font-bold text-foreground font-serif tracking-tight">{data.label}</div>
          <div className="text-[10px] text-muted-foreground font-mono mt-0.5">{data.count} Preserved Wisdoms</div>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-primary !w-2.5 !h-2.5" />
    </div>
  )
}

// Custom Node for Specific Heritage Lore Entries
function EntryNode({
  data
}: {
  data: { entry: HeritageEntry; color: string; onSelect: () => void }
}) {
  return (
    <div
      onClick={data.onSelect}
      className="p-4 rounded-2xl bg-card/90 border border-border hover:border-primary hover:bg-muted/70 shadow-xl cursor-pointer transition-all max-w-[230px] group hover:scale-105"
      style={{ borderLeft: `4px solid ${data.color}` }}
    >
      <Handle type="target" position={Position.Top} className="!bg-primary !w-2 !h-2" />
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-primary mb-1">
        <span>{data.entry.category}</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </div>
      <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors font-serif line-clamp-1">
        {data.entry.title}
      </div>
      {data.entry.originalName && (
        <div className="text-[11px] text-primary/80 font-serif italic truncate mt-0.5">
          {data.entry.originalName}
        </div>
      )}
      <p className="text-[10px] text-muted-foreground line-clamp-2 mt-1.5 leading-relaxed">
        {data.entry.summary}
      </p>
      <div className="mt-2.5 pt-1.5 border-t border-border/50 flex items-center justify-between text-[9px] text-muted-foreground font-mono">
        <span>📍 {data.entry.region || data.entry.country}</span>
        <span className="text-primary font-semibold">Inspect Record</span>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-primary !w-2 !h-2" />
    </div>
  )
}

const nodeTypes = {
  categoryNode: CategoryNode,
  entryNode: EntryNode
}

export const HeritageGraph: React.FC<HeritageGraphProps> = ({ country, onSelectEntry }) => {
  // Construct DAG nodes and edges based on country's entries
  const { nodes, edges } = useMemo(() => {
    const nList: Node[] = []
    const eList: Edge[] = []

    // 1. Root Country Node (Apex of DAG)
    nList.push({
      id: 'root-country',
      type: 'default',
      position: { x: 420, y: 20 },
      data: {
        label: (
          <div className="flex items-center gap-3 px-5 py-2.5 font-serif font-bold text-sm text-foreground">
            <span className="text-2xl">{country.flag}</span>
            <div>
              <div className="text-sm font-bold text-foreground">{country.name} Living Matrix</div>
              <div className="text-[10px] text-primary font-mono font-normal">
                {country.region} • {country.capital}
              </div>
            </div>
          </div>
        )
      },
      style: {
        backgroundColor: '#0c2136',
        border: '2px solid #FFD700',
        borderRadius: '20px',
        boxShadow: '0 12px 30px rgba(0,0,0,0.6)',
        minWidth: '220px'
      }
    })

    // 2. Category Nodes
    const categories = [
      {
        id: 'cat-medicine',
        label: 'Traditional Medicine',
        icon: '🌿',
        color: '#2A9D8F',
        x: 80,
        y: 150,
        count: country.stats.medicines,
        description: 'Botanical cures, decoctions, and vital-point therapies'
      },
      {
        id: 'cat-folklore',
        label: 'Folklores & Oral Myths',
        icon: '📜',
        color: '#E76F51',
        x: 360,
        y: 150,
        count: country.stats.folklore,
        description: 'Cosmological legends, oral epics, and creation songs'
      },
      {
        id: 'cat-culture',
        label: 'Sacred Living Culture',
        icon: '✨',
        color: '#F4A261',
        x: 640,
        y: 150,
        count: country.stats.traditions,
        description: 'Rituals, sacred arts, dance-theatre, and artisan crafts'
      },
      {
        id: 'cat-monuments',
        label: 'Sacred Monuments',
        icon: '🏛️',
        color: '#3A86FF',
        x: 920,
        y: 150,
        count: country.stats.monuments,
        description: 'Ancient architecture, sacred groves, and stone edicts'
      }
    ]

    categories.forEach(cat => {
      nList.push({
        id: cat.id,
        type: 'categoryNode',
        position: { x: cat.x, y: cat.y },
        data: {
          label: cat.label,
          icon: cat.icon,
          color: cat.color,
          count: cat.count,
          description: cat.description
        }
      })

      eList.push({
        id: `edge-root-${cat.id}`,
        source: 'root-country',
        target: cat.id,
        animated: true,
        style: { stroke: cat.color, strokeWidth: 2 }
      })
    })

    // 3. Child Knowledge Lore Nodes
    // Distribute entries under their matching category columns
    const categoryOffsets: Record<string, { xBase: number; currentIdx: number; color: string }> = {
      'Traditional Medicine': { xBase: 60, currentIdx: 0, color: '#2A9D8F' },
      'Folklores & Myths': { xBase: 340, currentIdx: 0, color: '#E76F51' },
      'Traditional Culture': { xBase: 620, currentIdx: 0, color: '#F4A261' },
      'Regional History': { xBase: 900, currentIdx: 0, color: '#3A86FF' }
    }

    country.featuredEntries.forEach(entry => {
      let catKey = entry.category
      if (!categoryOffsets[catKey]) {
        catKey = 'Traditional Culture'
      }

      let parentCatId = 'cat-culture'
      if (entry.category === 'Traditional Medicine') parentCatId = 'cat-medicine'
      else if (entry.category === 'Folklores & Myths') parentCatId = 'cat-folklore'
      else if (entry.category === 'Regional History') parentCatId = 'cat-monuments'

      const cfg = categoryOffsets[catKey]
      const entryNodeId = `entry-${entry.id}`
      const yOffset = 300 + cfg.currentIdx * 160
      cfg.currentIdx += 1

      nList.push({
        id: entryNodeId,
        type: 'entryNode',
        position: { x: cfg.xBase, y: yOffset },
        data: {
          entry,
          color: cfg.color,
          onSelect: () => onSelectEntry(entry)
        }
      })

      eList.push({
        id: `edge-${parentCatId}-${entryNodeId}`,
        source: parentCatId,
        target: entryNodeId,
        animated: true,
        style: { stroke: cfg.color, strokeWidth: 1.5, strokeDasharray: '4,4' }
      })
    })

    // 4. Inter-Entry Cross Connections (Relational Knowledge Graph)
    country.featuredEntries.forEach((entry) => {
      if (entry.relatedEntryIds && entry.relatedEntryIds.length > 0) {
        entry.relatedEntryIds.forEach((relId) => {
          const targetExists = country.featuredEntries.some((e) => e.id === relId)
          if (targetExists && entry.id < relId) {
            eList.push({
              id: `edge-rel-${entry.id}-${relId}`,
              source: `entry-${entry.id}`,
              target: `entry-${relId}`,
              animated: false,
              style: { stroke: '#FFD700', strokeWidth: 1.5, strokeDasharray: '3,3', opacity: 0.75 }
            })
          }
        })
      }
    })

    return { nodes: nList, edges: eList }
  }, [country, onSelectEntry])

  return (
    <div className="w-full h-full min-h-[500px] rounded-3xl bg-card border border-border overflow-hidden shadow-2xl backdrop-blur-xl relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={1.6}
        className="bg-[#061424]"
      >
        <Background color="#122b47" gap={22} size={1.2} />
        <Controls className="!bg-card !border-border !text-foreground rounded-xl" />
        <MiniMap
          nodeStrokeWidth={3}
          nodeColor={(n) => (n.type === 'categoryNode' ? '#FFD700' : '#2A9D8F')}
          className="!bg-[#091829] !border-border rounded-xl overflow-hidden"
        />
      </ReactFlow>

      {/* Floating Info Tag */}
      <div className="absolute top-4 left-4 z-10 text-xs font-mono text-muted-foreground bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <span>
          Knowledge DAG • <strong className="text-foreground">{country.name}</strong>
        </span>
      </div>
    </div>
  )
}

export default HeritageGraph
