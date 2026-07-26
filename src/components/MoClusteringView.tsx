import React, { useState } from 'react';
import { Layers, Sparkles, CheckCircle2, Search, FileText, AlertTriangle, ShieldCheck, ChevronRight } from 'lucide-react';
import { MO_CLUSTERS } from '../data/mockData';

export const MoClusteringView: React.FC = () => {
  const [selectedClusterId, setSelectedClusterId] = useState<string>(MO_CLUSTERS[0].id);

  const selectedCluster = MO_CLUSTERS.find((c) => c.id === selectedClusterId) || MO_CLUSTERS[0];

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-500/10 text-zinc-400 flex items-center justify-center border border-zinc-500/30 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <Layers className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-zinc-500/15 text-zinc-400 text-[10px] font-bold border border-zinc-500/30">
                MODULE 05
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                Modus Operandi (M.O.) Clustering Engine
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              LLM Vector Embedding Engine automatically grouping unlinked FIR descriptions by behavioral semantic similarity
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-zinc-500/10 border border-zinc-500/30 text-zinc-300 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 animate-spin text-[#D4D4D8]" />
          <span>725 FIRs Vector Indexed (text-embedding-004)</span>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cluster Cards List (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {MO_CLUSTERS.map((cluster) => {
            const isSelected = cluster.id === selectedClusterId;
            return (
              <div
                key={cluster.id}
                onClick={() => setSelectedClusterId(cluster.id)}
                className={`glass rounded-2xl p-5 border transition-all duration-300 cursor-pointer relative ${
                  isSelected
                    ? 'border-[#D4D4D8] shadow-[0_0_20px_rgba(0,240,255,0.25)] bg-[#000000]'
                    : 'border-white/10 hover:border-[#D4D4D8]/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-xs font-bold border border-[#D4D4D8]/30">
                    {cluster.category}
                  </span>

                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {cluster.connectionStatus}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-white mb-2">{cluster.title}</h3>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">{cluster.sampleDescription}</p>

                {/* Keywords Chips */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-[10px] text-zinc-400 font-bold uppercase">M.O. Vector Tokens:</span>
                  {cluster.keywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-zinc-500/10 text-zinc-300 border border-zinc-500/20 text-[11px] font-bold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-zinc-400">
                  <span>Target Area: <strong className="text-white">{cluster.district}</strong></span>
                  <span className="text-[#D4D4D8] font-bold">{cluster.firCount} Linked FIR Records</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cluster Inspector & Details (1 col) */}
        <div className="glass rounded-2xl p-5 border border-white/10 space-y-5">
          <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
            <FileText className="w-4 h-4 text-[#D4D4D8]" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Cluster Vector Inspector
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
              <span className="text-[10px] text-zinc-400 uppercase font-bold">Selected Cluster</span>
              <h4 className="text-sm font-bold text-white">{selectedCluster.title}</h4>
              <p className="text-zinc-400">{selectedCluster.sampleDescription}</p>
            </div>

            <div className="p-4 rounded-xl bg-[#D4D4D8]/5 border border-[#D4D4D8]/20 space-y-2">
              <span className="text-[10px] text-[#D4D4D8] uppercase font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> High Confidence Connection
              </span>
              <p className="text-zinc-300">
                Vector cosine similarity is <strong className="text-white">96.4%</strong> across {selectedCluster.firCount} complaints logged across {selectedCluster.district}.
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-zinc-400 uppercase font-bold">Actionable Investigation Steps</span>
              <ul className="space-y-2 text-zinc-300">
                <li className="flex items-start gap-2">
                  <span className="text-[#D4D4D8] font-bold">•</span>
                  <span>Cross-reference cell tower logs across {selectedCluster.district} at 10 PM - 1 AM window.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D4D4D8] font-bold">•</span>
                  <span>Issue combined multi-district intelligence warrant for primary M.O. suspects.</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold text-xs hover:bg-[#D4D4D8]/90 transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)]"
            >
              Export Cluster Intelligence Packet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
