import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { LineChart, PieChart as PieIcon, BarChart3, TrendingUp, Sparkles } from 'lucide-react';
import { HOURLY_TRENDS_24H, CATEGORY_DISTRIBUTION, DISTRICT_RISKS } from '../data/mockData';

export const AnalyticsCharts: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'24H' | '7D' | '30D'>('24H');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chart 1: Real-Time Crime Trends Over Time (2 cols) */}
      <div className="lg:col-span-2 glass rounded-2xl p-5 shadow-2xl flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30">
              <LineChart className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-mono font-bold text-sm text-white flex items-center gap-2">
                CRIME TREND & AI PREDICTIVE FORECAST
              </h3>
              <p className="text-[11px] text-zinc-400">
                Recorded Incidents vs Machine Learning Probability Curve
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-1 bg-black/40 p-1 rounded-xl border border-white/10 text-xs font-mono">
            {(['24H', '7D', '30D'] as const).map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setTimeRange(range)}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  timeRange === range
                    ? 'bg-[#D4D4D8] text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={HOURLY_TRENDS_24H} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIncidents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4D4D8" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#D4D4D8" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A1A1AA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#A1A1AA" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#71717A" fontSize={11} tickLine={false} />
              <YAxis stroke="#71717A" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181B',
                  borderColor: '#3F3F46',
                  borderRadius: '0.75rem',
                  fontSize: '12px',
                  fontFamily: 'monospace',
                  color: '#FAFAFA',
                }}
              />
              <Area
                type="monotone"
                dataKey="incidents"
                name="Actual Incidents"
                stroke="#D4D4D8"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorIncidents)"
              />
              <Area
                type="monotone"
                dataKey="aiPredicted"
                name="AI ML Forecast"
                stroke="#A1A1AA"
                strokeWidth={2}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#colorPredicted)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-between pt-3 border-t border-zinc-800 text-[11px] font-mono text-zinc-400">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4D4D8]" />
              <span className="text-zinc-300">Actual Logged</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-500" />
              <span className="text-zinc-300">AI Predictive Model</span>
            </span>
          </div>
          <span className="text-[#D4D4D8] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Accuracy: 96.2%
          </span>
        </div>
      </div>

      {/* Chart 2: Crime Category Distribution (1 col) */}
      <div className="glass rounded-2xl p-5 shadow-2xl flex flex-col justify-between">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-zinc-500/10 text-zinc-400 flex items-center justify-center border border-zinc-500/30">
            <PieIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-mono font-bold text-sm text-white">CATEGORY BREAKDOWN</h3>
            <p className="text-[11px] text-zinc-400">Distribution by AI Crime Tag</p>
          </div>
        </div>

        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={CATEGORY_DISTRIBUTION}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="value"
              >
                {CATEGORY_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181B',
                  borderColor: '#3F3F46',
                  borderRadius: '0.75rem',
                  fontSize: '11px',
                  fontFamily: 'monospace',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-1.5 pt-2 border-t border-zinc-800 text-xs font-mono">
          {CATEGORY_DISTRIBUTION.map((cat) => (
            <div key={cat.name} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-zinc-300 text-[11px]">{cat.name}</span>
              </div>
              <span className="text-white font-bold">{cat.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
