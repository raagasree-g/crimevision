import React, { useState, useEffect } from 'react';
import { Monitor, Radio, ShieldAlert, Video, MapPin, Activity, Zap, Users, Compass, Maximize2 } from 'lucide-react';
import { INITIAL_ALERTS, CAMERA_FEEDS, HOTSPOT_NODES } from '../data/mockData';

export const CommandCenterView: React.FC = () => {
  const [radarAngle, setRadarAngle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle((prev) => (prev + 3) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4 font-mono bg-[#000000] p-4 rounded-2xl border border-[#D4D4D8]/30 min-h-[750px]">
      {/* Wall Header */}
      <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-3 gap-2">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center border border-red-500/40">
            <Monitor className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white tracking-widest uppercase">
              MODULE 14 — COMMAND CENTER WALL DISPLAY MODE
            </h2>
            <p className="text-[10px] text-zinc-400">Node: CP-9842 • Multi-Stream Synchronized Intelligence Grid</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          <div className="flex items-center space-x-2 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-bold">SYSTEM ACTIVE</span>
          </div>
          <span className="text-zinc-400">FPS: 60 • LATENCY: 12ms</span>
        </div>
      </div>

      {/* High Density Multi-Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Col 1: Live Emergency Alerts Ticker */}
        <div className="glass rounded-xl p-3 border border-white/10 space-y-3 bg-black/40">
          <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5" /> Emergency Priority Stream
          </span>

          <div className="space-y-2 overflow-y-auto max-h-[500px]">
            {INITIAL_ALERTS.map((alert) => (
              <div key={alert.id} className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 text-[9px] font-bold">
                    {alert.priority}
                  </span>
                  <span className="text-[10px] text-zinc-500">{alert.timestamp}</span>
                </div>
                <p className="text-white font-bold truncate">{alert.title}</p>
                <p className="text-[10px] text-zinc-400">{alert.location}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Col 2 & 3: Tactical Heatmap & Radar Sweeper (2 cols) */}
        <div className="lg:col-span-2 glass rounded-xl p-4 border border-[#D4D4D8]/30 relative flex flex-col justify-between min-h-[450px] bg-[#000000] overflow-hidden">
          {/* Radar Line Sweeper */}
          <div
            className="absolute top-1/2 left-1/2 w-[350px] h-[350px] border border-[#D4D4D8]/20 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              background: `conic-gradient(from ${radarAngle}deg, rgba(0, 240, 255, 0.25) 0deg, transparent 60deg)`,
            }}
          />

          <div className="flex items-center justify-between z-10 mb-2">
            <span className="text-xs text-[#D4D4D8] font-bold uppercase flex items-center gap-2">
              <Compass className="w-4 h-4 animate-spin" /> Tactical Map Radar Feed
            </span>
            <span className="text-[10px] text-zinc-400">40.7128° N, 74.0060° W</span>
          </div>

          {/* Hotspot Nodes Overlay */}
          <div className="relative w-full h-[320px] bg-black/50 rounded-xl border border-white/10 overflow-hidden my-2">
            {HOTSPOT_NODES.map((node) => (
              <div
                key={node.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <div className="w-6 h-6 rounded-full bg-red-500/30 border-2 border-red-500 flex items-center justify-center animate-ping" />
                <div className="w-3 h-3 rounded-full bg-red-500 absolute top-1.5 left-1.5" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-400 z-10 bg-black/60 p-2 rounded-lg border border-white/5">
            <span>Force Deployment: <strong className="text-emerald-400">24 Units Active</strong></span>
            <span>Predicted Hotspots: <strong className="text-amber-400">Bellary / Mysore</strong></span>
          </div>
        </div>

        {/* Col 4: Live CCTV Feeds & Force Deployment */}
        <div className="glass rounded-xl p-3 border border-white/10 space-y-3 bg-black/40">
          <span className="text-[10px] text-[#D4D4D8] font-bold uppercase tracking-wider flex items-center gap-1">
            <Video className="w-3.5 h-3.5" /> CCTV Video Matrices
          </span>

          <div className="space-y-2">
            {CAMERA_FEEDS.slice(0, 3).map((cam) => (
              <div key={cam.id} className="p-2 rounded-lg bg-white/5 border border-white/10 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-white font-bold truncate">{cam.name}</span>
                  <span className="text-[9px] text-emerald-400 font-bold">30 FPS</span>
                </div>
                <div className="h-16 bg-zinc-900 rounded flex items-center justify-center border border-white/5 relative overflow-hidden">
                  <span className="text-[9px] text-zinc-600 font-bold uppercase">[4K STREAM ONLINE]</span>
                  <div className="absolute top-1 left-1 px-1 bg-red-500/80 text-white text-[8px] rounded">LIVE</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommended Force Deployment Box */}
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-300">
            <strong className="block mb-1 text-emerald-400 uppercase text-[10px]">Optimal Patrol Plan:</strong>
            Shift 4 Patrol Units to Sector 2 IT Corridor Parking.
          </div>
        </div>
      </div>
    </div>
  );
};
