import React, { useEffect, useMemo, useState } from "react"
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
  Position,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { getHeritageGraphData, GraphNode, countriesList } from "./data"

// Helper function to layout nodes radially by hierarchy level
const generateLayout = (nodes: GraphNode[], edges: any[], countryColor: string) => {
  const nodeMap = new Map(nodes.map(n => [n.id, n]))
  const adjList = new Map<string, string[]>()
  const parentMap = new Map<string, string>()

  edges.forEach(e => {
    if (!adjList.has(e.source)) adjList.set(e.source, [])
    adjList.get(e.source)!.push(e.target)
    parentMap.set(e.target, e.source)
  })

  // Find root
  const root = nodes.find(n => !parentMap.has(n.id))?.id || nodes[0]?.id

  const positions = new Map<string, { x: number; y: number }>()

  // Position nodes layer-by-layer
  const layoutNode = (nodeId: string, depth: number, angleStart: number, angleEnd: number, parentX: number, parentY: number) => {
    const radius = 220 + depth * 40
    const children = adjList.get(nodeId) || []
    
    let x = parentX
    let y = parentY

    if (depth > 0) {
      const midAngle = (angleStart + angleEnd) / 2
      x = parentX + radius * Math.cos(midAngle)
      y = parentY + radius * Math.sin(midAngle)
    } else {
      x = 0
      y = 0
    }

    positions.set(nodeId, { x, y })

    if (children.length > 0) {
      const angleStep = (angleEnd - angleStart) / children.length
      children.forEach((childId, idx) => {
        const childStart = angleStart + idx * angleStep
        const childEnd = childStart + angleStep
        layoutNode(childId, depth + 1, childStart, childEnd, x, y)
      })
    }
  }

  layoutNode(root, 0, 0, Math.PI * 2, 0, 0)

  // Map to React Flow Nodes
  const formattedNodes: Node[] = nodes.map(n => {
    const pos = positions.get(n.id) || { x: 0, y: 0 }
    return {
      id: n.id,
      type: "heritageNode",
      position: pos,
      data: { 
        label: n.label, 
        type: n.type, 
        description: n.description,
        countryColor 
      },
      style: {
        width: 140,
        background: "transparent",
        border: "none"
      }
    }
  })

  // Map to React Flow Edges
  const formattedEdges: Edge[] = edges.map(e => ({
    id: e.id,
    source: e.source,
    target: e.target,
    type: "straight",
    animated: true,
    style: {
      stroke: countryColor,
      strokeWidth: 1.5,
      opacity: 0.35
    }
  }))

  return { nodes: formattedNodes, edges: formattedEdges }
}

// Colors based on hierarchy levels
export const getNodeColor = (type: string, countryColor: string): string => {
  switch (type) {
    case "country":
      return countryColor
    case "state":
      return countryColor + "cc" // 80% opacity
    case "district":
      return countryColor + "99" // 60% opacity
    case "village":
      return "#e2e8f0" // Soft neutral slate
    case "tradition":
      return "#d4af37" // Premium Gold
    case "story":
      return "#fbfaf5" // Warm Ivory
    case "interview":
      return "#ff7a00" // Vibrant Orange
    case "audio":
      return "#a855f7" // Purple
    case "photo":
      return "#3b82f6" // Blue
    case "recipe":
      return "#10b981" // Green
    case "festival":
      return "#ef4444" // Red
    default:
      return "#ffffff"
  }
}

// Custom Node Component to fit Awwwards museum-like interface
const CustomHeritageNode = ({ data }: any) => {
  const color = getNodeColor(data.type, data.countryColor)
  const isCircle = ["country", "state", "district"].includes(data.type)

  return (
    <div className="flex flex-col items-center group cursor-pointer">
      {/* Node Shape */}
      <div 
        className="transition-all duration-300 relative flex items-center justify-center border"
        style={{
          width: isCircle ? "48px" : "36px",
          height: isCircle ? "48px" : "36px",
          borderRadius: "50%",
          backgroundColor: color,
          borderColor: color,
          boxShadow: `0 0 12px ${color}55`,
        }}
      >
        {/* Glow halo */}
        <div 
          className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none scale-150 animate-pulse"
          style={{
            border: `1px solid ${color}`,
            boxShadow: `0 0 20px ${color}aa`
          }}
        />
        {/* Level symbol */}
        <span className="text-[10px] text-background font-bold uppercase select-none">
          {data.type.slice(0, 2)}
        </span>
      </div>

      {/* Label and Info */}
      <div className="mt-2 text-center">
        <div className="text-xs font-semibold text-white tracking-wide group-hover:text-amber-200 transition-colors duration-300 truncate max-w-[130px]">
          {data.label}
        </div>
        <div className="text-[9px] text-muted-foreground uppercase tracking-widest mt-0.5 scale-90">
          {data.type}
        </div>
      </div>
    </div>
  )
}

interface HeritageGraphProps {
  countryId: string;
  onSelectNode: (node: GraphNode) => void;
  selectedNode: GraphNode | null;
}

export const HeritageGraph: React.FC<HeritageGraphProps> = ({
  countryId,
  onSelectNode,
  selectedNode
}) => {
  const rawData = useMemo(() => getHeritageGraphData(countryId), [countryId])
  const countryColor = useMemo(() => {
    return countriesList.find(c => c.id === countryId)?.color || "#ffffff"
  }, [countryId])

  const initialLayout = useMemo(() => {
    return generateLayout(rawData.nodes, rawData.edges, countryColor)
  }, [rawData, countryColor])

  const [nodes, setNodes, onNodesChange] = useNodesState(initialLayout.nodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialLayout.edges)

  // Re-layout when country selection changes
  useEffect(() => {
    const layout = generateLayout(rawData.nodes, rawData.edges, countryColor)
    setNodes(layout.nodes)
    setEdges(layout.edges)
  }, [countryId, rawData, countryColor])

  // Custom node types registry
  const nodeTypes = useMemo(() => ({ heritageNode: CustomHeritageNode }), [])

  // Node selection triggers parent state
  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    const match = rawData.nodes.find(n => n.id === node.id)
    if (match) {
      onSelectNode(match)

      // Highlight connections: dim unrelated, highlight neighbors
      const connectedNodeIds = new Set<string>([node.id])
      rawData.edges.forEach(e => {
        if (e.source === node.id) connectedNodeIds.add(e.target)
        if (e.target === node.id) connectedNodeIds.add(e.source)
      })

      // Dim unrelated nodes
      setNodes(prev => prev.map(n => ({
        ...n,
        style: {
          ...n.style,
          opacity: connectedNodeIds.has(n.id) ? 1.0 : 0.25
        }
      })))

      // Highlight connected edges
      setEdges(prev => prev.map(e => ({
        ...e,
        style: {
          ...e.style,
          stroke: countryColor,
          opacity: (e.source === node.id || e.target === node.id) ? 1.0 : 0.15,
          strokeWidth: (e.source === node.id || e.target === node.id) ? 2.5 : 1.0
        }
      })))
    }
  }

  // Restore graph visuals when clicking background
  const handlePaneClick = () => {
    setNodes(prev => prev.map(n => ({
      ...n,
      style: {
        ...n.style,
        opacity: 1.0
      }
    })))
    setEdges(prev => prev.map(e => ({
      ...e,
      style: {
        ...e.style,
        stroke: countryColor,
        opacity: 0.35,
        strokeWidth: 1.5
      }
    })))
  }

  return (
    <div className="w-full h-full relative" style={{ background: "radial-gradient(circle, rgba(10,25,40,0.4) 0%, rgba(2,5,15,0.9) 100%)" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.2}
        maxZoom={2.0}
        defaultEdgeOptions={{
          style: { stroke: countryColor, strokeWidth: 1.5, opacity: 0.35 }
        }}
      >
        {/* Custom transparent controllers */}
        <Controls className="bg-slate-900/60 border border-slate-700/50 rounded-lg text-white" />
        <Background color="#1e293b" gap={16} size={1} />
      </ReactFlow>
    </div>
  )
}
