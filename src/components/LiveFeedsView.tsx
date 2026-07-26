import React, { useState } from 'react';
import {
  Video,
  Eye,
  Camera,
  Maximize2,
  Volume2,
  VolumeX,
  Radio,
  SlidersHorizontal,
  Flame,
  Zap,
  ShieldAlert,
  Search,
  X,
} from 'lucide-react';
import { CAMERA_FEEDS } from '../data/mockData';
import { CameraFeed } from '../types';

export const LiveFeedsView: React.FC = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [selectedCamera, setSelectedCamera] = useState<CameraFeed | null>(null);
  const [isThermalMode, setIsThermalMode] = useState<boolean>(false);
  const [showBoundingBoxes, setShowBoundingBoxes] = useState<boolean>(true);

  const districts = ['ALL', 'Downtown Core', 'North Harbor', 'Metro Transit', 'West Suburbs', 'Industrial Sector'];

  const filteredFeeds =
    selectedDistrict === 'ALL'
      ? CAMERA_FEEDS
      : CAMERA_FEEDS.filter((c) => c.district === selectedDistrict);

  return (
    <div className="space-y-6">
      {/* Top Banner & Controls */}
      <div className="glass rounded-2xl p-5 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30 shadow-lg">
            <Video className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="font-mono font-bold text-base text-white flex items-center gap-2">
              LIVE AI SURVEILLANCE MATRIX (128 FEEDS)
            </h2>
            <p className="text-xs text-zinc-400">
              Real-Time Object Bounding Boxes • Optical Character Recognition (ALPR) • Thermal IR
            </p>
          </div>
        </div>

        {/* View Controls */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => setIsThermalMode(!isThermalMode)}
            className={`px-3 py-1.5 rounded-xl border transition-all flex items-center space-x-1.5 ${
              isThermalMode
                ? 'bg-orange-500/20 text-orange-400 border-orange-500/40 shadow-md shadow-orange-500/10'
                : 'bg-[#27272A] text-zinc-300 border-zinc-700 hover:text-white'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Thermal IR View</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
            className={`px-3 py-1.5 rounded-xl border transition-all flex items-center space-x-1.5 ${
              showBoundingBoxes
                ? 'bg-[#D4D4D8]/20 text-[#D4D4D8] border-[#D4D4D8]/40'
                : 'bg-[#27272A] text-zinc-500 border-zinc-700'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>AI Bounding Overlay</span>
          </button>
        </div>
      </div>

      {/* District Filter Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 font-mono text-xs">
        {districts.map((district) => (
          <button
            key={district}
            type="button"
            onClick={() => setSelectedDistrict(district)}
            className={`px-3 py-1.5 rounded-xl border whitespace-nowrap transition-all ${
              selectedDistrict === district
                ? 'bg-[#D4D4D8] text-zinc-950 font-bold border-[#D4D4D8]'
                : 'bg-[#18181B] text-zinc-400 border-zinc-800 hover:text-white'
            }`}
          >
            {district}
          </button>
        ))}
      </div>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredFeeds.map((feed) => (
          <div
            key={feed.id}
            className={`glass rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:border-[#D4D4D8]/40 group relative ${
              feed.isFlagged ? 'border-red-500/50' : ''
            }`}
          >
            {/* Simulated Video Screen Container */}
            <div className={`relative aspect-video w-full overflow-hidden ${isThermalMode ? 'hue-rotate-180 contrast-150' : ''}`}>
              {/* Animated scanline & video static background */}
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 flex items-center justify-center">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4D4D8_1px,transparent_1px)] [background-size:12px_12px]" />
                
                {/* Simulated CCTV footage graphic */}
                <div className="text-center p-4">
                  <Camera className="w-10 h-10 text-zinc-700 mx-auto mb-2 animate-pulse" />
                  <p className="font-mono text-[10px] text-zinc-500">{feed.name}</p>
                </div>
              </div>

              {/* Live Overlay Badges */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 font-mono text-[10px]">
                <div className="flex items-center space-x-1.5 px-2 py-0.5 rounded bg-black/70 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>REC • {feed.fps} FPS</span>
                </div>

                <div className="flex items-center space-x-1.5">
                  {feed.isFlagged && (
                    <span className="px-2 py-0.5 rounded bg-red-500/90 text-white font-bold animate-pulse">
                      ANOMALY DETECTED
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded bg-black/70 text-zinc-300">
                    {feed.resolution}
                  </span>
                </div>
              </div>

              {/* Simulated AI Object Bounding Box Overlay */}
              {showBoundingBoxes && feed.isFlagged && (
                <div className="absolute inset-12 border-2 border-[#D4D4D8] rounded-lg pointer-events-none animate-pulse bg-[#D4D4D8]/5 flex items-start justify-between p-1.5">
                  <span className="bg-[#D4D4D8] text-zinc-950 font-mono font-bold text-[9px] px-1 rounded">
                    {feed.aiDetectionType.toUpperCase()} (98.2%)
                  </span>
                  {feed.ocrPlate && (
                    <span className="bg-red-500 text-white font-mono font-bold text-[9px] px-1 rounded">
                      ALPR: {feed.ocrPlate}
                    </span>
                  )}
                </div>
              )}

              {/* Bottom Stream Controls */}
              <div className="absolute bottom-3 right-3 z-10 flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => setSelectedCamera(feed)}
                  className="p-1.5 rounded-lg bg-black/70 hover:bg-black text-white backdrop-blur-md transition-colors"
                  title="Fullscreen Stream"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Stream Metadata Footer */}
            <div className="p-4 bg-[#27272A]/60 font-mono text-xs">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-white truncate">{feed.name}</h4>
                <span className="text-[10px] text-zinc-400">{feed.district}</span>
              </div>
              <p className="text-[11px] text-[#D4D4D8] truncate">
                AI Tag: {feed.aiDetectionType}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Video Stream Inspector Modal */}
      {selectedCamera && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-4xl bg-[#18181B] border border-zinc-700 rounded-2xl overflow-hidden shadow-2xl text-zinc-200">
            <div className="p-4 bg-[#27272A] border-b border-zinc-700 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Video className="w-5 h-5 text-[#D4D4D8]" />
                <span className="font-mono text-sm font-bold text-white uppercase">
                  HIGH-DEFINITION STREAM • {selectedCamera.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCamera(null)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black flex items-center justify-center">
              <div className="text-center">
                <Eye className="w-16 h-16 text-[#D4D4D8] mx-auto mb-3 animate-pulse" />
                <p className="font-mono text-sm text-zinc-300">STREAMING HIGH-BANDWIDTH FEED {selectedCamera.id}</p>
                <p className="font-mono text-xs text-zinc-500 mt-1">Resolution: {selectedCamera.resolution} • Latency: 12ms</p>
              </div>
            </div>

            <div className="p-4 bg-[#27272A] border-t border-zinc-700 flex items-center justify-between font-mono text-xs">
              <span>District: <strong className="text-white">{selectedCamera.district}</strong></span>
              <button
                type="button"
                onClick={() => setSelectedCamera(null)}
                className="px-4 py-2 rounded-xl bg-[#D4D4D8] text-zinc-950 font-bold hover:bg-[#A1A1AA]"
              >
                Close Stream
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
