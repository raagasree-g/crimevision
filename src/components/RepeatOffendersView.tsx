import React, { useState } from 'react';
import { UserX, ShieldAlert, AlertTriangle, Activity, Users, MapPin, Search, ChevronRight, Clock } from 'lucide-react';
import { REPEAT_OFFENDERS } from '../data/mockData';

export const RepeatOffendersView: React.FC = () => {
  const [selectedOffenderId, setSelectedOffenderId] = useState<string>(REPEAT_OFFENDERS[0].id);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOffenders = REPEAT_OFFENDERS.filter(
    (o) =>
      o.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.alias.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.lastKnownLocation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedOffender = REPEAT_OFFENDERS.find((o) => o.id === selectedOffenderId) || REPEAT_OFFENDERS[0];

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-red-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <UserX className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-400 text-[10px] font-bold border border-red-500/30">
                MODULE 06
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                Repeat Offender Intelligence Profile Cards
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              High-Risk Recidivism Profiling & Multi-District Movement Intelligence
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 animate-bounce" />
          <span>3 High-Risk Fugitives Flagged with Active Red Warrants</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="glass p-3.5 rounded-xl border border-white/10 flex items-center max-w-md">
        <Search className="w-4 h-4 text-zinc-400 mr-2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search suspect name, alias, warrant ID or district..."
          className="w-full bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none"
        />
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Offender Cards (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {filteredOffenders.map((offender) => {
            const isSelected = offender.id === selectedOffenderId;
            return (
              <div
                key={offender.id}
                onClick={() => setSelectedOffenderId(offender.id)}
                className={`glass rounded-2xl p-5 border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.25)] bg-[#000000]'
                    : 'border-white/10 hover:border-red-500/40'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={offender.avatarUrl}
                      alt={offender.name}
                      className="w-14 h-14 rounded-xl object-cover border-2 border-red-500/50 shadow-md"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base font-extrabold text-white">{offender.name}</h3>
                        {offender.activeWarrant && (
                          <span className="px-2 py-0.5 rounded bg-red-500 text-zinc-950 font-black text-[9px] uppercase animate-pulse">
                            ACTIVE WARRANT
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#D4D4D8] font-bold mt-0.5">Alias: "{offender.alias}"</p>
                      <p className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-red-400" /> {offender.lastKnownLocation}
                      </p>
                    </div>
                  </div>

                  {/* Risk Score Gauge */}
                  <div className="flex flex-col items-end">
                    <div className="text-2xl font-black text-red-500 tracking-tight">
                      {offender.riskScore}<span className="text-xs text-zinc-400 font-normal">/100</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">Recidivism Score</span>
                  </div>
                </div>

                {/* Telemetry Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2 p-3 rounded-xl bg-black/40 border border-white/5 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">Repeat Crimes</span>
                    <span className="text-white font-extrabold text-sm">{offender.repeatCrimesCount} Cases</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">Violent Prob</span>
                    <span className="text-red-400 font-extrabold text-sm">{offender.violentProbability}%</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">Reoffend Likelihood</span>
                    <span className="text-amber-400 font-extrabold text-sm">{offender.reoffendLikelihood}%</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">Known Associates</span>
                    <span className="text-[#D4D4D8] font-extrabold text-sm">{offender.knownAssociatesCount} Linked</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">District Movement</span>
                    <span className="text-emerald-400 font-extrabold text-sm">{offender.districtSpans} Districts</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Offender Timeline & Profile Details (1 col) */}
        <div className="glass rounded-2xl p-5 border border-white/10 space-y-5">
          <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
            <Clock className="w-4 h-4 text-red-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Recidivism Timeline History
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-black/40 border border-white/10">
              <img
                src={selectedOffender.avatarUrl}
                alt={selectedOffender.name}
                className="w-12 h-12 rounded-lg object-cover border border-red-500/40"
              />
              <div>
                <h4 className="font-bold text-white">{selectedOffender.name}</h4>
                <p className="text-[11px] text-zinc-400">ID: {selectedOffender.id}</p>
              </div>
            </div>

            {/* Timeline Events */}
            <div className="space-y-3 relative pl-4 border-l border-red-500/30 ml-2">
              {selectedOffender.timeline.map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 absolute -left-[21px] top-1 border-2 border-zinc-950" />
                  <span className="text-[10px] font-bold text-[#D4D4D8] uppercase">{item.year}</span>
                  <p className="text-zinc-200 mt-0.5 leading-snug">{item.event}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="w-full py-2.5 rounded-xl bg-red-500 text-zinc-950 font-bold text-xs hover:bg-red-400 transition-all shadow-[0_0_15px_rgba(239,68,68,0.3)]"
            >
              Issue Multi-District Alert Warrant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
