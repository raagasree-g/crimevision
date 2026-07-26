import React, { useState } from 'react';
import { Search, Upload, FileText, Sparkles, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { SIMILARITY_FIR_MATCHES } from '../data/mockData';

export const SimilaritySearchView: React.FC = () => {
  const [queryText, setQueryText] = useState(
    'Oxy-acetylene torch used to cut heavy shutter padlocks at 3 AM. CCTV cables cut and floor safe targeted.'
  );
  const [isSearching, setIsSearching] = useState(false);
  const [matches, setMatches] = useState(SIMILARITY_FIR_MATCHES);

  const handleSearch = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
    }, 600);
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <Search className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-[10px] font-bold border border-[#D4D4D8]/30">
                MODULE 11
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                FIR Vector Embedding Similarity Search
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Semantic Cosine Similarity Matching across historical multi-district FIR databases
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-zinc-500/10 border border-zinc-500/30 text-zinc-300 text-xs flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#D4D4D8]" />
          <span>768-Dim Vector Space (text-embedding-004)</span>
        </div>
      </div>

      {/* Input Box & Drag/Drop Simulation */}
      <div className="glass rounded-2xl p-5 border border-white/10 space-y-4">
        <span className="text-xs font-bold text-white uppercase tracking-wider block">
          Input Complaint Narrative or Upload FIR Document
        </span>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <textarea
              rows={3}
              value={queryText}
              onChange={(e) => setQueryText(e.target.value)}
              placeholder="Type or paste FIR complaint narrative text..."
              className="w-full p-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4D4D8]"
            />
            <button
              type="button"
              onClick={handleSearch}
              className="px-5 py-2.5 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold text-xs hover:bg-[#D4D4D8]/90 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isSearching ? 'Computing Vector Similarity...' : 'Execute Vector Similarity Search'}</span>
            </button>
          </div>

          {/* Upload Dropzone Box */}
          <div className="md:w-64 border-2 border-dashed border-white/20 hover:border-[#D4D4D8]/50 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all bg-white/5">
            <Upload className="w-6 h-6 text-[#D4D4D8] mb-2" />
            <span className="text-xs font-bold text-white">Drop FIR PDF / Scan</span>
            <span className="text-[10px] text-zinc-400 mt-1">Auto OCR + Vector Indexing</span>
          </div>
        </div>
      </div>

      {/* Ranked Similarity Matches Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Ranked High-Similarity Historical FIR Matches
          </h3>
          <span className="text-xs text-[#D4D4D8] font-bold">Top 3 Closest Match Vectors</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {matches.map((match) => (
            <div key={match.id} className="glass rounded-2xl p-5 border border-white/10 space-y-3 relative">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-zinc-400 font-bold">
                  {match.year}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-black">
                  {match.similarityScore}% Match
                </span>
              </div>

              <h4 className="text-sm font-bold text-white">{match.firNumber}</h4>
              <p className="text-xs text-zinc-400">{match.location}</p>

              <p className="text-xs text-zinc-300 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">
                {match.summary}
              </p>

              <div className="space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase font-bold">M.O. Overlap Tokens:</span>
                <div className="flex flex-wrap gap-1">
                  {match.moMatchHighlights.map((hl, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-[#D4D4D8]/10 text-[#D4D4D8] text-[10px] font-bold">
                      ✔ {hl}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
