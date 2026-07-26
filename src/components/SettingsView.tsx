import React, { useState } from 'react';
import {
  Settings,
  Sliders,
  Bell,
  Lock,
  Shield,
  Key,
  Database,
  CheckCircle2,
  Save,
} from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  user: UserProfile;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ user }) => {
  const [sensitivity, setSensitivity] = useState(85);
  const [autoDispatch, setAutoDispatch] = useState(true);
  const [thermalDefault, setThermalDefault] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = () => {
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="glass rounded-2xl p-6 font-sans space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center space-x-3 border-b border-zinc-800 pb-4">
        <div className="w-10 h-10 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-mono font-bold text-base text-white">SYSTEM & AI THRESHOLD SETTINGS</h2>
          <p className="text-xs text-zinc-400">Configure Neural Anomaly Detection & Webhook Triggers</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Section 1: AI Anomaly Sensitivity */}
        <div className="p-4 rounded-xl bg-[#27272A]/60 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#D4D4D8]" />
              <span>AI Anomaly Sensitivity Threshold</span>
            </h3>
            <span className="font-mono font-bold text-[#D4D4D8] text-sm">{sensitivity}%</span>
          </div>
          <p className="text-xs text-zinc-400">
            Higher values reduce false positives by requiring higher AI confidence before raising critical alerts.
          </p>
          <input
            type="range"
            min="50"
            max="99"
            value={sensitivity}
            onChange={(e) => setSensitivity(Number(e.target.value))}
            className="w-full accent-[#D4D4D8] cursor-pointer"
          />
        </div>

        {/* Section 2: Automated Actions */}
        <div className="p-4 rounded-xl bg-[#27272A]/60 border border-zinc-800 space-y-4">
          <h3 className="font-mono text-sm font-bold text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Automated Security Protocols</span>
          </h3>

          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-xs font-bold text-zinc-200">Autonomous Rapid Unit Dispatch Suggestion</p>
              <p className="text-[11px] text-zinc-400">Automatically stage nearest patrol unit when AI confidence &gt; 95%</p>
            </div>
            <button
              type="button"
              onClick={() => setAutoDispatch(!autoDispatch)}
              className={`w-12 h-6 rounded-full transition-colors p-1 ${
                autoDispatch ? 'bg-[#D4D4D8]' : 'bg-zinc-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-zinc-950 transition-transform ${
                  autoDispatch ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-2 flex items-center justify-between">
          {savedMessage ? (
            <div className="flex items-center space-x-2 text-emerald-400 font-mono text-xs">
              <CheckCircle2 className="w-4 h-4" />
              <span>Settings updated successfully!</span>
            </div>
          ) : <div />}

          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-[#D4D4D8] hover:bg-[#A1A1AA] text-zinc-950 font-mono font-bold text-xs transition-all flex items-center space-x-2 shadow-lg shadow-[#D4D4D8]/20"
          >
            <Save className="w-4 h-4" />
            <span>SAVE CONFIGURATION</span>
          </button>
        </div>
      </div>
    </div>
  );
};
