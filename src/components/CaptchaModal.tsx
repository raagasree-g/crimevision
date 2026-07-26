import React, { useState } from 'react';
import { ShieldCheck, RefreshCw, CheckCircle2, AlertCircle, Eye, Camera, X } from 'lucide-react';
import { PUZZLE_TILES } from '../data/mockData';

interface CaptchaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerifySuccess: () => void;
}

export const CaptchaModal: React.FC<CaptchaModalProps> = ({
  isOpen,
  onClose,
  onVerifySuccess,
}) => {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  if (!isOpen) return null;

  const targetTileIds = PUZZLE_TILES.filter((t) => t.hasTarget).map((t) => t.id);

  const toggleTile = (id: number) => {
    setErrorMsg(null);
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleRefresh = () => {
    setSelectedIds([]);
    setErrorMsg(null);
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setErrorMsg(null);

    setTimeout(() => {
      setIsVerifying(false);
      // Check if user selected at least 2 correct tiles and no wrong ones, or selected all targets
      const correctSelections = selectedIds.filter((id) => targetTileIds.includes(id));
      const wrongSelections = selectedIds.filter((id) => !targetTileIds.includes(id));

      if (correctSelections.length >= 2 && wrongSelections.length === 0) {
        onVerifySuccess();
      } else {
        setErrorMsg('Verification failed. Please select all squares containing AI Security Cameras.');
      }
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-md rounded-xl bg-[#18181B] border border-[#D4D4D8]/30 shadow-2xl shadow-[#D4D4D8]/10 overflow-hidden text-zinc-200">
        {/* Header */}
        <div className="bg-[#27272A] px-5 py-4 flex items-center justify-between border-b border-zinc-700">
          <div className="flex items-center space-x-2 text-[#D4D4D8]">
            <ShieldCheck className="w-5 h-5" />
            <span className="font-mono text-sm font-bold tracking-wider uppercase text-zinc-100">
              CRIMEVISION AI Security Verification
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Puzzle Prompt */}
        <div className="bg-[#D4D4D8]/10 p-4 border-b border-[#D4D4D8]/20 flex items-start space-x-3">
          <Camera className="w-6 h-6 text-[#D4D4D8] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-mono text-[#D4D4D8] font-semibold uppercase tracking-wide">
              Neural Network Challenge
            </p>
            <h4 className="text-sm font-bold text-white mt-0.5">
              Select all squares containing <span className="text-[#D4D4D8] underline underline-offset-2">AI Surveillance Cameras</span>
            </h4>
            <p className="text-[#A1A1AA] text-xs mt-1">
              Click images until none remain. If there are none, click skip.
            </p>
          </div>
        </div>

        {/* Grid Tiles */}
        <div className="p-4 grid grid-cols-3 gap-2 bg-[#0A0A0A]">
          {PUZZLE_TILES.map((tile) => {
            const isSelected = selectedIds.includes(tile.id);
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => toggleTile(tile.id)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 group focus:outline-none ${
                  isSelected
                    ? 'border-[#D4D4D8] ring-2 ring-[#D4D4D8]/50 scale-[0.98]'
                    : 'border-zinc-800 hover:border-zinc-600'
                }`}
              >
                <img
                  src={tile.img}
                  alt={tile.label}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    isSelected ? 'brightness-110 scale-105' : 'group-hover:scale-105'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                <span className="absolute bottom-1 left-1.5 text-[10px] font-mono text-zinc-300 font-medium tracking-tight">
                  #{tile.id}
                </span>

                {/* Selected Overlay Indicator */}
                {isSelected && (
                  <div className="absolute inset-0 bg-[#D4D4D8]/30 flex items-center justify-center">
                    <div className="w-7 h-7 rounded-full bg-[#D4D4D8] text-black flex items-center justify-center shadow-lg shadow-[#D4D4D8]/50 animate-bounce">
                      <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Error Message */}
        {errorMsg && (
          <div className="mx-4 mb-2 p-2.5 rounded bg-red-500/10 border border-red-500/30 flex items-center space-x-2 text-red-400 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Footer actions */}
        <div className="px-5 py-3.5 bg-[#27272A] border-t border-zinc-700 flex items-center justify-between">
          <button
            type="button"
            onClick={handleRefresh}
            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded-lg transition-colors flex items-center space-x-1 text-xs font-mono"
            title="Reload Challenge"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleVerify}
              disabled={isVerifying || selectedIds.length === 0}
              className={`px-5 py-2 rounded-lg text-xs font-bold font-mono tracking-wider transition-all duration-200 flex items-center space-x-1.5 ${
                selectedIds.length > 0 && !isVerifying
                  ? 'bg-[#D4D4D8] text-zinc-950 hover:bg-[#A1A1AA] shadow-md shadow-[#D4D4D8]/20 active:scale-95'
                  : 'bg-zinc-700 text-zinc-500 cursor-not-allowed'
              }`}
            >
              {isVerifying ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>ANALYZING...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>VERIFY</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
