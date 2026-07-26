import React, { useState } from 'react';
import { Share2, Users, Car, Smartphone, Building2, MapPin, FileText, Plus, ShieldAlert, Sparkles, ChevronRight, Eye } from 'lucide-react';
import { NodeType, GraphNode } from '../types';
import { INITIAL_GRAPH_NODES, INITIAL_GRAPH_EDGES } from '../data/mockData';

export const NetworkGraphView: React.FC = () => {
  const [nodes, setNodes] = useState<GraphNode[]>(INITIAL_GRAPH_NODES);
  const [edges, setEdges] = useState(INITIAL_GRAPH_EDGES);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-boss');
  const [filterType, setFilterType] = useState<string>('ALL');

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  const toggleNodeExpand = (id: string) => {
    setNodes((prev) =>
      prev.map((node) => {
        if (node.id === id) {
          return { ...node, expanded: !node.expanded };
        }
        return node;
      })
    );
  };

  const visibleNodes = nodes.filter((n) => {
    if (filterType !== 'ALL' && n.type !== filterType) return false;
    if (!n.parentId) return true; // root always visible
    const parent = nodes.find((p) => p.id === n.parentId);
    return parent ? parent.expanded : true;
  });

  const nodeIcons: Record<NodeType, React.ReactNode> = {
    PERSON: <Users className="w-4 h-4 text-zinc-400" />,
    VEHICLE: <Car className="w-4 h-4 text-emerald-400" />,
    PHONE: <Smartphone className="w-4 h-4 text-amber-400" />,
    BANK: <Building2 className="w-4 h-4 text-zinc-400" />,
    ADDRESS: <MapPin className="w-4 h-4 text-zinc-400" />,
    FIR: <FileText className="w-4 h-4 text-red-400" />,
  };

  const nodeColors: Record<NodeType, string> = {
    PERSON: 'border-zinc-400 bg-zinc-950/40 text-zinc-200',
    VEHICLE: 'border-emerald-400 bg-emerald-950/40 text-emerald-200',
    PHONE: 'border-amber-400 bg-amber-950/40 text-amber-200',
    BANK: 'border-zinc-400 bg-zinc-950/40 text-zinc-200',
    ADDRESS: 'border-zinc-400 bg-zinc-950/40 text-zinc-200',
    FIR: 'border-red-400 bg-red-950/40 text-red-200',
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-500/10 text-zinc-400 flex items-center justify-center border border-zinc-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Share2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-zinc-500/15 text-zinc-400 text-[10px] font-bold border border-zinc-500/30">
                MODULE 04
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                Criminal Network Graph (Neo4j Visualizer)
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Interactive Force-Directed Intelligence Graph — Click nodes to expand relational connections
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-2 text-[10px]">
          {(['ALL', 'PERSON', 'VEHICLE', 'PHONE', 'BANK', 'FIR'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-2.5 py-1 rounded border transition-all ${
                filterType === type
                  ? 'bg-zinc-500 text-white font-bold border-zinc-400'
                  : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Canvas + Property Drawer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive Network Graph Canvas (2 cols) */}
        <div className="lg:col-span-2 glass rounded-2xl p-5 border border-white/10 relative min-h-[500px] flex flex-col justify-between overflow-hidden bg-[#000000]">
          {/* Subtle Cyber Grid Canvas Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="graph-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#D4D4D8" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#graph-grid)" />
            </svg>
          </div>

          <div className="relative z-10 flex items-center justify-between mb-4">
            <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4D4D8]" /> Live Relational Nodes ({visibleNodes.length} Displayed)
            </span>
            <span className="text-[10px] bg-zinc-500/20 text-zinc-300 px-2 py-0.5 rounded border border-zinc-500/30">
              Neo4j Graph Engine Online
            </span>
          </div>

          {/* Node Cards Canvas Grid Layout */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            {visibleNodes.map((node) => {
              const isSelected = node.id === selectedNodeId;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer relative ${
                    nodeColors[node.type]
                  } ${isSelected ? 'ring-2 ring-[#D4D4D8] shadow-[0_0_20px_rgba(0,240,255,0.3)] scale-[1.02]' : 'hover:scale-[1.01]'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="p-1.5 rounded-lg bg-black/40">{nodeIcons[node.type]}</div>
                      <span className="text-xs font-bold uppercase tracking-wide">{node.type}</span>
                    </div>
                    {node.riskScore && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                        Risk: {node.riskScore}/100
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-extrabold text-white mb-1">{node.label}</h4>
                  {node.role && <p className="text-xs text-zinc-300 mb-3">{node.role}</p>}

                  <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleNodeExpand(node.id);
                      }}
                      className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-bold flex items-center gap-1 transition-all"
                    >
                      <Plus className="w-3 h-3" />
                      <span>{node.expanded ? 'Collapse Links' : 'Expand Connections'}</span>
                    </button>
                    <span className="text-zinc-400">ID: {node.id}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative z-10 mt-4 p-3 rounded-xl bg-black/60 border border-white/10 text-[11px] text-zinc-400 flex items-center justify-between">
            <span>Tip: Click any node card to inspect full intelligence metadata & linked evidence</span>
            <span className="text-[#D4D4D8] font-bold">Graph Density: 0.84</span>
          </div>
        </div>

        {/* Selected Node Properties Inspector (1 col) */}
        <div className="glass rounded-2xl p-5 border border-white/10 space-y-5">
          <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
            <Eye className="w-4 h-4 text-[#D4D4D8]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Node Intelligence Inspector
            </h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center space-x-2 mb-2">
                <div className="p-1.5 rounded-lg bg-black/40">{nodeIcons[selectedNode.type]}</div>
                <span className="text-xs font-bold text-[#D4D4D8]">{selectedNode.type} NODE</span>
              </div>
              <h3 className="text-base font-extrabold text-white">{selectedNode.label}</h3>
              {selectedNode.role && <p className="text-xs text-zinc-400 mt-0.5">{selectedNode.role}</p>}
            </div>

            {/* Properties Breakdown */}
            <div className="space-y-2">
              <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                Graph Attributes & Relations
              </span>

              {selectedNode.details ? (
                Object.entries(selectedNode.details).map(([key, val], i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-black/40 border border-white/5 text-xs">
                    <span className="text-zinc-400">{key}:</span>
                    <span className="text-white font-bold">{val}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-zinc-500 italic">No additional metadata available.</p>
              )}
            </div>

            {/* Linked Edges List */}
            <div className="space-y-2">
              <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">
                Relational Edges
              </span>
              {edges
                .filter((e) => e.from === selectedNode.id || e.to === selectedNode.id)
                .map((edge, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-[#D4D4D8]/5 border border-[#D4D4D8]/20 text-xs flex items-center justify-between">
                    <span className="text-[#D4D4D8] font-bold">{edge.label}</span>
                    <span className="text-[10px] text-zinc-400">{edge.relationType}</span>
                  </div>
                ))}
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold text-xs hover:bg-[#D4D4D8]/90 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]"
            >
              Export Sub-Graph Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
