import React, { useState } from 'react';
import { Sparkles, Filter, Search, ShieldAlert, Clock, MapPin, Users, Tag, ChevronRight, Zap } from 'lucide-react';
import { PATTERN_DISCOVERY_CARDS } from '../data/mockData';

export const PatternDiscoveryView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const categories = ['ALL', 'Vehicle Theft', 'Cyber Financial Fraud', 'Armed Highway Robbery', 'Extortion & Business Threat'];

  const filteredCards = PATTERN_DISCOVERY_CARDS.filter((card) => {
    const matchesCategory = selectedCategory === 'ALL' || card.category === selectedCategory;
    const matchesSearch =
      card.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.locations.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeCard = PATTERN_DISCOVERY_CARDS.find((c) => c.id === activeCardId) || PATTERN_DISCOVERY_CARDS[0];

  return (
    <div className="space-y-6 font-mono">
      {/* Module Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-[10px] font-bold border border-[#D4D4D8]/30">
                MODULE 03
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                AI Crime Pattern Discovery Engine
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Automated Deep Pattern Recognition replacing traditional manual crime filters
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>4 Active AI Neural Pattern Models</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 glass p-4 rounded-xl border border-white/10">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search discovered pattern, vehicle model, location, or M.O..."
            className="w-full bg-white/5 border border-white/10 rounded-lg py-1.5 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4D4D8]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Filter className="w-4 h-4 text-zinc-400 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs transition-all ${
                selectedCategory === cat
                  ? 'bg-[#D4D4D8] text-zinc-950 font-bold'
                  : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCards.map((card) => (
          <div
            key={card.id}
            onClick={() => setActiveCardId(card.id)}
            className={`glass rounded-2xl p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
              activeCardId === card.id
                ? 'border-[#D4D4D8] shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                : 'border-white/10 hover:border-[#D4D4D8]/40'
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-1 rounded bg-[#D4D4D8]/10 text-[#D4D4D8] text-xs font-bold border border-[#D4D4D8]/20">
                  {card.category}
                </span>
                <span className="text-zinc-400 text-xs">ID: {card.id}</span>
              </div>
              <div className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                <Zap className="w-3 h-3" />
                <span>{card.confidence}% Confidence</span>
              </div>
            </div>

            <p className="text-sm text-zinc-200 leading-relaxed mb-4">
              {card.description}
            </p>

            {/* Pattern Telemetry Fields */}
            <div className="grid grid-cols-2 gap-3 mb-4 bg-black/40 p-3.5 rounded-xl border border-white/5 text-xs">
              <div>
                <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#D4D4D8]" /> Peak Hours
                </span>
                <p className="text-white font-bold mt-0.5">{card.peakHours}</p>
              </div>

              <div>
                <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-red-400" /> Hotspot Locations
                </span>
                <p className="text-white font-bold mt-0.5 truncate">{card.locations}</p>
              </div>

              <div>
                <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Users className="w-3 h-3 text-amber-400" /> Target Demographic
                </span>
                <p className="text-white font-bold mt-0.5 truncate">{card.targetDemographic}</p>
              </div>

              <div>
                <span className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Tag className="w-3 h-3 text-emerald-400" /> Target Model / Method
                </span>
                <p className="text-white font-bold mt-0.5 truncate">{card.targetModel}</p>
              </div>
            </div>

            {/* Anomaly Spike Callout */}
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
              <span className="font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 animate-pulse" /> Anomaly Spike:
              </span>
              <span className="font-black text-white">{card.anomalySpike}</span>
            </div>

            {/* Tag Badges */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {card.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-zinc-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
