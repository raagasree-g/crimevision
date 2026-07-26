import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Layers,
  ZoomIn,
  ZoomOut,
  Radio,
  Shield,
  Eye,
  Crosshair,
  Maximize2,
  Navigation,
  Send,
  AlertTriangle,
  X,
  Play,
  Pause,
  Clock,
  TrendingUp,
  Users,
  Share2,
} from 'lucide-react';
import { HotspotNode } from '../types';

interface InteractiveMapProps {
  nodes: HotspotNode[];
  selectedDistrict: string;
  onDistrictSelect: (district: string) => void;
  onDispatchUnit: (nodeId: string) => void;
  onViewFeed: (nodeDistrict: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  nodes,
  selectedDistrict,
  onDistrictSelect,
  onDispatchUnit,
  onViewFeed,
}) => {
  const [activeNode, setActiveNode] = useState<HotspotNode | null>(nodes[0] || null);
  const [showHeatmapOverlay, setShowHeatmapOverlay] = useState(true);
  const [showCameraRadius, setShowCameraRadius] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  /* Time-Lapse State (2022 to 2026) */
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [isPlayingTimeLapse, setIsPlayingTimeLapse] = useState<boolean>(false);
  const [radarAngle, setRadarAngle] = useState(0);

  /* Radar Sweep Animation */
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle((prev) => (prev + 4) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  /* Time-Lapse Auto-Play Loop */
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlayingTimeLapse) {
      timer = setInterval(() => {
        setCurrentYear((prev) => (prev >= 2026 ? 2022 : prev + 1));
      }, 1500);
    }
    return () => clearInterval(timer);
  }, [isPlayingTimeLapse]);

  /* Shift Intensity Factor Based on Time Slider Year */
  const yearIntensityMultiplier = {
    2022: 0.6,
    2023: 0.75,
    2024: 0.85,
    2025: 0.95,
    2026: 1.1,
  }[currentYear] || 1;

  const filteredNodes =
    selectedDistrict === 'ALL'
      ? nodes
      : nodes.filter((n) => n.district === selectedDistrict);

  const districts = ['ALL', 'Downtown Core', 'North Harbor', 'Metro Transit', 'West Suburbs', 'Industrial Sector'];

  return (
    <div className="glass neon-border bg-[#000000] rounded-2xl overflow-hidden flex flex-col h-full min-h-[550px] font-mono">
      {/* Map Header Controls */}
      <div className="p-4 bg-[#27272A]/80 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30">
            <Crosshair className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-mono font-bold text-sm text-white flex items-center gap-2">
              MODULE 02 — GIS CRIME MAP & TIME-LAPSE
            </h3>
            <p className="text-[11px] text-zinc-400">
              Sweeping Radar Surface • Year-by-Year Historical & Predictive Crime Density
            </p>
          </div>
        </div>

        {/* District Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
          {districts.map((district) => (
            <button
              key={district}
              type="button"
              onClick={() => onDistrictSelect(district)}
              className={`px-2.5 py-1 rounded-lg border transition-all ${
                selectedDistrict === district
                  ? 'bg-[#D4D4D8] text-zinc-950 font-bold border-[#D4D4D8] shadow-md shadow-[#D4D4D8]/20'
                  : 'bg-[#0A0A0A] text-zinc-400 border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {district}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Time-Lapse Slider Bar */}
      <div className="bg-[#0A0A0A] p-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setIsPlayingTimeLapse(!isPlayingTimeLapse)}
            className="px-3 py-1.5 rounded-lg bg-[#D4D4D8] text-zinc-950 font-black flex items-center gap-1.5 hover:bg-[#D4D4D8]/90 transition-all shadow-[0_0_10px_rgba(0,240,255,0.3)]"
          >
            {isPlayingTimeLapse ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlayingTimeLapse ? 'Pause Time-Lapse' : 'Play Time-Lapse (2022-2026)'}</span>
          </button>

          <span className="text-white font-extrabold text-sm flex items-center gap-1">
            <Clock className="w-4 h-4 text-[#D4D4D8]" /> Year: <span className="text-[#D4D4D8] text-base">{currentYear}</span>
          </span>
        </div>

        {/* Range Slider */}
        <div className="flex items-center space-x-3 flex-1 max-w-xs">
          <span className="text-zinc-500 text-[10px]">2022</span>
          <input
            type="range"
            min={2022}
            max={2026}
            step={1}
            value={currentYear}
            onChange={(e) => setCurrentYear(Number(e.target.value))}
            className="w-full accent-[#D4D4D8] cursor-pointer"
          />
          <span className="text-[#D4D4D8] font-bold text-[10px]">2026 (Pred)</span>
        </div>
      </div>

      {/* Map Canvas Stage + Drawer Container */}
      <div className="relative flex-1 bg-[#050505] overflow-hidden min-h-[420px] select-none flex">
        {/* Tactical Grid Background */}
        <div
          className="absolute inset-0 transition-transform duration-300"
          style={{
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.08) 0%, transparent 70%),
              linear-gradient(to right, #27272A20 1px, transparent 1px),
              linear-gradient(to bottom, #27272A20 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 2rem 2rem, 2rem 2rem',
            transform: `scale(${zoomLevel})`,
          }}
        >
          {/* Sweeping Radar Cone Wave */}
          <div
            className="absolute top-1/2 left-1/2 w-[500px] h-[500px] border border-[#D4D4D8]/15 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              background: `conic-gradient(from ${radarAngle}deg, rgba(0, 240, 255, 0.2) 0deg, transparent 50deg)`,
            }}
          />

          {/* Heatmap Intensity Gradient Orbs */}
          {showHeatmapOverlay && (
            <>
              <div
                className="absolute top-[48%] left-[48%] -translate-x-1/2 -translate-y-1/2 bg-red-600/25 rounded-full blur-3xl pointer-events-none transition-all duration-700"
                style={{ width: `${180 * yearIntensityMultiplier}px`, height: `${180 * yearIntensityMultiplier}px` }}
              />
              <div
                className="absolute top-[26%] left-[76%] -translate-x-1/2 -translate-y-1/2 bg-amber-500/20 rounded-full blur-3xl pointer-events-none transition-all duration-700"
                style={{ width: `${140 * yearIntensityMultiplier}px`, height: `${140 * yearIntensityMultiplier}px` }}
              />
              <div
                className="absolute top-[62%] left-[36%] -translate-x-1/2 -translate-y-1/2 bg-[#D4D4D8]/20 rounded-full blur-3xl pointer-events-none transition-all duration-700"
                style={{ width: `${120 * yearIntensityMultiplier}px`, height: `${120 * yearIntensityMultiplier}px` }}
              />
            </>
          )}

          {/* Map Vector Outlines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30 stroke-zinc-700 stroke-[1] fill-none">
            <path d="M 100 100 L 300 150 L 500 120 L 700 220 L 800 400" />
            <path d="M 200 400 L 450 350 L 600 500 L 850 550" />
            <circle cx="500" cy="300" r="280" strokeDasharray="4 4" className="stroke-[#D4D4D8]/30" />
          </svg>

          {/* Glowing Node Markers */}
          {filteredNodes.map((node) => {
            const isSelected = activeNode?.id === node.id;
            const computedCount = Math.round(node.incidentCount * yearIntensityMultiplier);
            const isCritical = computedCount > 200;
            const isElevated = computedCount > 100 && computedCount <= 200;

            return (
              <div
                key={node.id}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
              >
                {/* Camera Coverage Radius Ring */}
                {showCameraRadius && (
                  <div
                    className={`absolute -inset-8 rounded-full border border-dashed transition-all pointer-events-none ${
                      isCritical
                        ? 'border-red-500/30 bg-red-500/5'
                        : isElevated
                        ? 'border-amber-500/30 bg-amber-500/5'
                        : 'border-[#D4D4D8]/20 bg-[#D4D4D8]/5'
                    }`}
                  />
                )}

                {/* Pulsing Outer Radar Ring */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    isCritical
                      ? 'bg-red-500/20 text-red-400 ring-2 ring-red-500/50 animate-ping'
                      : isElevated
                      ? 'bg-amber-500/20 text-amber-400 ring-2 ring-amber-500/50'
                      : 'bg-[#D4D4D8]/20 text-[#D4D4D8] ring-2 ring-[#D4D4D8]/50'
                  }`}
                />

                {/* Core Interactive Node Pin */}
                <button
                  type="button"
                  onClick={() => setActiveNode(node)}
                  className={`absolute inset-0 m-auto w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-bold shadow-xl transition-transform hover:scale-125 focus:outline-none ${
                    isCritical
                      ? 'bg-red-500 text-white shadow-red-500/50'
                      : isElevated
                      ? 'bg-amber-500 text-black shadow-amber-500/50'
                      : 'bg-[#D4D4D8] text-zinc-950 shadow-[#D4D4D8]/50'
                  } ${isSelected ? 'ring-4 ring-white' : ''}`}
                >
                  {Math.round(node.intensity * yearIntensityMultiplier)}
                </button>

                {/* Node Label Tooltip on Hover */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block bg-[#18181B] border border-zinc-700 px-2.5 py-1 rounded-md text-[10px] font-mono text-white whitespace-nowrap shadow-2xl z-30 pointer-events-none">
                  <p className="font-bold">{node.name}</p>
                  <p className="text-zinc-400">{computedCount} incidents ({currentYear})</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Control Buttons (Top Right Overlay) */}
        <div className="absolute top-4 right-4 z-30 flex flex-col space-y-2">
          <div className="bg-[#18181B]/90 backdrop-blur-md border border-zinc-700 rounded-xl p-1 flex flex-col shadow-2xl">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(z + 0.2, 1.8))}
              className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(z - 0.2, 0.8))}
              className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              className="p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Reset View"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selected District Click Drill-Down Side Panel Drawer */}
        {activeNode && (
          <div className="absolute top-0 right-0 bottom-0 w-80 sm:w-96 bg-[#0A0A0A]/95 backdrop-blur-xl border-l border-white/10 p-5 shadow-2xl z-30 overflow-y-auto space-y-5 text-xs font-mono animate-slide-in">
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#D4D4D8]/15 text-[#D4D4D8] text-[10px] font-bold border border-[#D4D4D8]/30">
                  DISTRICT DRILL-DOWN
                </span>
                <h3 className="text-base font-extrabold text-white mt-1">{activeNode.district}</h3>
                <p className="text-zinc-400 text-[11px]">{activeNode.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveNode(null)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 1. Crime Trend */}
            <div className="space-y-2 p-3 rounded-xl bg-black/40 border border-white/5">
              <span className="text-[10px] text-zinc-400 font-bold uppercase flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#D4D4D8]" /> Crime Trend ({currentYear})
              </span>
              <div className="flex items-center justify-between text-white font-bold">
                <span>{Math.round(activeNode.incidentCount * yearIntensityMultiplier)} Total Incidents</span>
                <span className="text-red-400">+18% Anomaly Surge</span>
              </div>
            </div>

            {/* 2. Top Crime Types */}
            <div className="space-y-2">
              <span className="text-[10px] text-zinc-400 font-bold uppercase">Top Crime Categories</span>
              <div className="space-y-1.5">
                <div>
                  <div className="flex justify-between text-[11px] text-zinc-300 mb-1">
                    <span>Vehicle & Two-Wheeler Theft</span>
                    <span>42%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4D4D8]" style={{ width: '42%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-zinc-300 mb-1">
                    <span>Commercial Burglary</span>
                    <span>31%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400" style={{ width: '31%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Repeat Offenders in District */}
            <div className="space-y-2">
              <span className="text-[10px] text-zinc-400 font-bold uppercase flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-red-400" /> Active Repeat Offenders
              </span>
              <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Vikram "Kala" Singh</p>
                  <p className="text-[10px] text-zinc-400">Risk Score: 92/100 • Active Warrant</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-red-500 text-zinc-950 font-bold text-[9px]">HIGH RISK</span>
              </div>
            </div>

            {/* 4. Nearby Gangs / Network Activity */}
            <div className="space-y-2">
              <span className="text-[10px] text-zinc-400 font-bold uppercase flex items-center gap-1">
                <Share2 className="w-3.5 h-3.5 text-zinc-400" /> Linked Gang Networks
              </span>
              <div className="p-2.5 rounded-xl bg-zinc-500/10 border border-zinc-500/20 text-xs text-zinc-200">
                Kala Syndicate — 18 Mule Accounts & Getaway SUV (KA-05-MJ-9911)
              </div>
            </div>

            {/* 5. Prediction Score & Actions */}
            <div className="p-3.5 rounded-xl bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-300 font-bold">Predictive Risk Score:</span>
                <span className="text-[#D4D4D8] font-black text-sm">88.4 / 100</span>
              </div>
              <button
                type="button"
                onClick={() => onDispatchUnit(activeNode.id)}
                className="w-full py-2.5 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold hover:bg-[#D4D4D8]/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.3)]"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch Police Force Units</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

