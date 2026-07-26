import React from 'react';
import {
  ShieldAlert,
  Clock,
  Video,
  TrendingDown,
  TrendingUp,
  Activity,
  AlertTriangle,
  Zap,
} from 'lucide-react';

interface KpiCardsProps {
  totalIncidents: number;
  threatLevel: 'CRITICAL' | 'ELEVATED' | 'MODERATE' | 'STABLE';
  averageResponseTime: number; // in mins
  activeFeeds: number;
  totalFeeds: number;
}

export const KpiCards: React.FC<KpiCardsProps> = ({
  totalIncidents,
  threatLevel,
  averageResponseTime,
  activeFeeds,
  totalFeeds,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* KPI 1: Total Incidents */}
      <div className="kpi-card">
        <p className="text-[10px] uppercase font-bold tracking-wider opacity-50 text-zinc-300 font-mono">
          Total Incidents
        </p>
        <h2 className="text-2xl text-white font-mono mt-1 flex items-baseline justify-between">
          <span>{totalIncidents.toLocaleString()}</span>
          <span className="text-emerald-500 text-xs font-mono ml-2">+12.4%</span>
        </h2>
      </div>

      {/* KPI 2: Threat Level */}
      <div className="kpi-card">
        <p className="text-[10px] uppercase font-bold tracking-wider opacity-50 text-zinc-300 font-mono">
          Threat Level
        </p>
        <div className="mt-2 flex items-center justify-between">
          <span className="px-2 py-0.5 rounded bg-red-500 text-white text-[10px] font-black font-mono">
            {threatLevel}
          </span>
          <div className="flex gap-1">
            <div className="w-3 h-1.5 bg-red-500 rounded-xs" />
            <div className="w-3 h-1.5 bg-red-500 rounded-xs" />
            <div className="w-3 h-1.5 bg-white/20 rounded-xs" />
          </div>
        </div>
      </div>

      {/* KPI 3: Response Time */}
      <div className="kpi-card">
        <p className="text-[10px] uppercase font-bold tracking-wider opacity-50 text-zinc-300 font-mono">
          Response Time
        </p>
        <h2 className="text-2xl text-white font-mono mt-1 flex items-baseline justify-between">
          <span>{averageResponseTime.toFixed(1)}m</span>
          <span className="text-red-400 text-xs font-mono ml-2">-0.8m</span>
        </h2>
      </div>

      {/* KPI 4: Active AI Feeds */}
      <div className="kpi-card">
        <p className="text-[10px] uppercase font-bold tracking-wider opacity-50 text-zinc-300 font-mono">
          Active AI Feeds
        </p>
        <h2 className="text-2xl text-white font-mono mt-1 flex items-baseline justify-between">
          <span className="neon-text">{activeFeeds}</span>
          <span className="text-white/40 text-[10px] font-mono uppercase tracking-wider">
            Stream Active
          </span>
        </h2>
      </div>
    </div>
  );
};
