import React from 'react';
import { Zap, AlertOctagon, ArrowRight, ShieldAlert, CheckCircle2, AlertTriangle, Radio } from 'lucide-react';
import { ANOMALY_PIPELINE_ALERTS } from '../data/mockData';

export const AnomalyDetectionView: React.FC = () => {
  const alert = ANOMALY_PIPELINE_ALERTS[0];

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-red-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-red-500/15 text-red-400 text-[10px] font-bold border border-red-500/30">
                MODULE 09
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                AI Anomaly Detection Pipeline
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Automated Unprecedented Spike Detection — Zero Human Intervention Required
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
          <Radio className="w-4 h-4 text-red-400 animate-ping" />
          <span>Real-time Stream Telemetry Active</span>
        </div>
      </div>

      {/* Main Anomaly Pipeline Card */}
      <div className="glass rounded-2xl p-6 border border-red-500/40 space-y-6 shadow-[0_0_25px_rgba(239,68,68,0.15)] bg-[#000000]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <span className="px-2.5 py-1 rounded bg-red-500 text-zinc-950 text-xs font-black uppercase">
              CRITICAL ANOMALY ALERT
            </span>
            <h3 className="text-base font-extrabold text-white mt-2">{alert.title}</h3>
          </div>
          <span className="text-xs text-zinc-400">Alert ID: {alert.id}</span>
        </div>

        {/* Step-by-Step Visual Pipeline */}
        <div className="space-y-4">
          <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
            Automated Anomaly Propagation Pipeline
          </span>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {alert.steps.map((s, idx) => {
              const isNormal = s.status === 'NORMAL';
              const isCritical = s.status === 'CRITICAL';

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border flex flex-col justify-between relative space-y-3 ${
                    isNormal
                      ? 'bg-white/5 border-white/10 text-zinc-300'
                      : isCritical
                      ? 'bg-red-500/20 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse'
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold font-mono">STEP 0{s.step}</span>
                    {isNormal ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isCritical ? (
                      <ShieldAlert className="w-4 h-4 text-red-400" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold mb-1">{s.label}</h4>
                    <p className="text-[11px] opacity-80 leading-snug">{s.detail}</p>
                  </div>

                  {idx < alert.steps.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-zinc-500">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Breakdown Telemetry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Baseline Value</span>
            <span className="text-emerald-400 font-bold mt-1 block">{alert.initialValue}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Sudden Jump</span>
            <span className="text-red-400 font-bold mt-1 block">{alert.suddenJump}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Modus Operandi Shift</span>
            <span className="text-amber-400 font-bold mt-1 block">{alert.moShift}</span>
          </div>

          <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
            <span className="text-zinc-500 text-[10px] uppercase font-bold block">Cross-Location Infeasibility</span>
            <span className="text-[#D4D4D8] font-bold mt-1 block">{alert.locationAnom}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs">
          <span className="text-red-300 font-bold flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-400" />
            Automated Protocol Executed: Accounts Frozen • Cyber Cell Priority Dispatch Triggered
          </span>
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-red-500 text-zinc-950 font-black hover:bg-red-400 transition-all shadow-[0_0_15px_rgba(239,68,68,0.4)]"
          >
            Acknowledge & Dispatch Tactical Team
          </button>
        </div>
      </div>
    </div>
  );
};
