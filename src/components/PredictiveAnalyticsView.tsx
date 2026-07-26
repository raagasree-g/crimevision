import React from 'react';
import {
  Brain,
  Sparkles,
  LineChart,
  ShieldAlert,
  Compass,
  UserCheck,
  TrendingUp,
  Cpu,
  Target,
  CheckCircle2,
} from 'lucide-react';
import { DISTRICT_RISKS } from '../data/mockData';

export const PredictiveAnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6 font-sans">
      {/* Header Banner */}
      <div className="glass rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-500/10 text-zinc-400 flex items-center justify-center border border-zinc-500/30 shadow-lg">
            <Brain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-mono font-bold text-base text-white flex items-center gap-2">
              NEURAL PREDICTIVE INTELLIGENCE & THREAT FORECASTING
            </h2>
            <p className="text-xs text-zinc-400">
              Machine Learning Temporal Crime Probability & Autonomous Patrol Route Optimization
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-zinc-500/10 border border-zinc-500/20 px-3 py-1.5 rounded-xl text-zinc-300 font-mono text-xs">
          <Sparkles className="w-4 h-4 text-zinc-400" />
          <span>Gemini 2.5 Risk Matrix v4.2</span>
        </div>
      </div>

      {/* Grid: Sector Risk Scores & Patrol Optimization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* District Risk Ranking Card */}
        <div className="glass rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-[#D4D4D8]" />
              <h3 className="font-mono font-bold text-sm text-white">
                SECTOR RISK PROBABILITY INDEX
              </h3>
            </div>
            <span className="text-[10px] font-mono text-zinc-400">Next 6-Hour Forecast</span>
          </div>

          <div className="space-y-3">
            {DISTRICT_RISKS.map((item) => (
              <div key={item.district} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-200 font-bold">{item.district}</span>
                  <span
                    className={`font-bold ${
                      item.riskScore > 75
                        ? 'text-red-400'
                        : item.riskScore > 50
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {item.riskScore}% Probability Risk
                  </span>
                </div>
                <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      item.riskScore > 75
                        ? 'bg-red-500'
                        : item.riskScore > 50
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${item.riskScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Patrol Optimization Recommendations */}
        <div className="glass rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <h3 className="font-mono font-bold text-sm text-white">
                AI PATROL DISPATCH OPTIMIZATION
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px]">
              RECOMMENDED
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-[#27272A]/60 border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between text-[#D4D4D8]">
                <span className="font-bold">Reallocate Units 104 & 108 to Downtown Core</span>
                <span className="text-[10px]">Priority +92%</span>
              </div>
              <p className="text-zinc-400 text-[11px]">
                Predictive risk spike anticipated between 22:00 - 02:00 due to historical club closure crime density.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#27272A]/60 border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between text-amber-400">
                <span className="font-bold">Increase ALPR Scan Frequency at Harbor Gate</span>
                <span className="text-[10px]">Priority +78%</span>
              </div>
              <p className="text-zinc-400 text-[11px]">
                Vehicle theft vector model identifies high probability exit corridor through North Harbor perimeter.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#27272A]/60 border border-zinc-800 space-y-1">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="font-bold">Deploy Thermal Drone Patrol Sector 4</span>
                <span className="text-[10px]">Priority +64%</span>
              </div>
              <p className="text-zinc-400 text-[11px]">
                Low lighting conditions in Industrial Sector increase commercial burglary risk by 38%.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
