import React from 'react';
import { Clock, FileText, Smartphone, Building2, UserCheck, ShieldCheck, MapPin, Search } from 'lucide-react';
import { INVESTIGATOR_TIMELINE_EVENTS } from '../data/mockData';

export const InvestigatorTimelineView: React.FC = () => {
  const icons = {
    COMPLAINT: <FileText className="w-4 h-4 text-zinc-400" />,
    TRACKING: <Smartphone className="w-4 h-4 text-amber-400" />,
    FINANCIAL: <Building2 className="w-4 h-4 text-zinc-400" />,
    BIOMETRIC: <UserCheck className="w-4 h-4 text-emerald-400" />,
    ARREST: <ShieldCheck className="w-4 h-4 text-red-400" />,
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-[#D4D4D8]/20 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-[10px] font-bold border border-[#D4D4D8]/30">
                MODULE 10
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                Interactive Case Investigator Timeline
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Automated LLM Timeline Extraction replacing multi-page manual FIR reading
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/20 text-[#D4D4D8] text-xs font-bold">
          Case File #FIR-2026/8841 Active
        </div>
      </div>

      {/* Main Timeline Card */}
      <div className="glass rounded-2xl p-6 border border-white/10 space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wide">
            Automated Evidence Sequence (FIR #2026/8841)
          </h3>
          <span className="text-xs text-emerald-400 font-bold">5 Evidence Checkpoints Correlated</span>
        </div>

        {/* Timeline Sequence */}
        <div className="space-y-6 relative pl-6 border-l-2 border-[#D4D4D8]/30 ml-3">
          {INVESTIGATOR_TIMELINE_EVENTS.map((event, idx) => (
            <div key={idx} className="relative group">
              {/* Dot */}
              <div className="w-4 h-4 rounded-full bg-[#D4D4D8] border-4 border-zinc-950 absolute -left-[31px] top-1 shadow-[0_0_10px_rgba(0,240,255,0.6)]" />

              <div className="glass rounded-xl p-4 border border-white/10 hover:border-[#D4D4D8]/40 transition-all space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 rounded-lg bg-black/40">{icons[event.type]}</div>
                    <span className="text-xs font-bold text-[#D4D4D8]">{event.day}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-zinc-400">
                    ID: {event.evidenceId}
                  </span>
                </div>

                <h4 className="text-sm font-extrabold text-white">{event.title}</h4>
                <p className="text-xs text-zinc-300 leading-relaxed">{event.description}</p>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" /> Location: {event.location}
                  </span>
                  <span className="text-emerald-400 font-bold">Verified Evidence Chain</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
