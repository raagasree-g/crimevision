import React, { useState } from 'react';
import { LineChart, Brain, Target, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle, Compass, ChevronRight } from 'lucide-react';
import { HOTSPOT_FORECASTS, XAI_REASONING_DATA } from '../data/mockData';

export const PredictiveForecastingView: React.FC = () => {
  const [selectedForecastId, setSelectedForecastId] = useState<string>(HOTSPOT_FORECASTS[0].id);

  const selectedForecast = HOTSPOT_FORECASTS.find((f) => f.id === selectedForecastId) || HOTSPOT_FORECASTS[0];
  const xaiData = XAI_REASONING_DATA[0];

  return (
    <div className="space-y-6 font-mono">
      {/* Banner */}
      <div className="glass rounded-2xl p-5 border border-zinc-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-500/10 text-zinc-400 flex items-center justify-center border border-zinc-500/30 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <Brain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-zinc-500/15 text-zinc-400 text-[10px] font-bold border border-zinc-500/30">
                MODULE 07 & 08
              </span>
              <h2 className="text-lg font-bold text-white tracking-wide">
                Predictive Hotspot Forecasting & Explainable AI (XAI)
              </h2>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Multi-variate predictive spatial model with transparent reasoning answering "WHY?"
            </p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-zinc-500/10 border border-zinc-500/30 text-zinc-300 text-xs flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-zinc-400" />
          <span>7 Feature Matrix Vector Weights Active</span>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Forecast Output Cards (Col 1) */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Target className="w-4 h-4 text-[#D4D4D8]" /> Next-Month Forecasted Hotspots
          </h3>

          {HOTSPOT_FORECASTS.map((fcst) => {
            const isSelected = fcst.id === selectedForecastId;
            return (
              <div
                key={fcst.id}
                onClick={() => setSelectedForecastId(fcst.id)}
                className={`glass rounded-2xl p-5 border transition-all duration-300 cursor-pointer relative ${
                  isSelected
                    ? 'border-[#D4D4D8] shadow-[0_0_20px_rgba(0,240,255,0.25)] bg-[#000000]'
                    : 'border-white/10 hover:border-[#D4D4D8]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-[#D4D4D8] uppercase">{fcst.targetRegion}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold">
                    {fcst.confidenceScore}% Model Confidence
                  </span>
                </div>

                <h4 className="text-base font-extrabold text-white mb-2">{fcst.predictedCrimeSpike}</h4>

                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold mb-4 flex items-center justify-between">
                  <span>Projected Anomaly Surge:</span>
                  <span className="text-base font-black text-white">{fcst.projectedSurge}</span>
                </div>

                {/* Input Feature Badges */}
                <div className="space-y-2 mb-4">
                  <span className="text-[10px] text-zinc-400 uppercase font-bold">Evaluated Input Features:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {fcst.evalFeatures.map((feat, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-zinc-300">
                        ✔ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#D4D4D8]/5 border border-[#D4D4D8]/20 text-xs text-zinc-300">
                  <strong className="text-[#D4D4D8] block mb-1">Recommended Deployment Strategy:</strong>
                  {fcst.recommendedDeployment}
                </div>
              </div>
            );
          })}
        </div>

        {/* Explainable AI (XAI) Reasoning Panel (Col 2) */}
        <div className="glass rounded-2xl p-5 border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-zinc-400" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Explainable AI (XAI) Reasoning Panel — "WHY?"
              </h3>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-zinc-500/20 text-zinc-300 font-extrabold text-xs">
              {xaiData.overallConfidence}%
            </span>
          </div>

          <p className="text-xs text-zinc-300">
            Transparent algorithmic breakdown detailing the key causal features driving the prediction for{' '}
            <strong className="text-white">{selectedForecast.targetRegion}</strong>:
          </p>

          <div className="space-y-3">
            {xaiData.checkpoints.map((cp, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold text-white">{cp.label}</span>
                </div>
                <p className="text-[11px] text-zinc-400 pl-6 leading-relaxed">{cp.detail}</p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-zinc-500/10 border border-zinc-500/20 text-xs text-zinc-200">
            <strong className="block mb-1 text-zinc-300">Audit & Governance Verification:</strong>
            All forecast weights pass unbiased AI ethics checks and cross-validation against 10 years of municipal law enforcement logs.
          </div>
        </div>
      </div>
    </div>
  );
};
