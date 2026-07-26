import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Clock,
  Radio,
  ExternalLink,
  Plus,
  Filter,
  CheckCircle2,
  X,
  Send,
  Eye,
  FileText,
} from 'lucide-react';
import { AlertItem, AlertPriority } from '../types';

interface RecentAlertsFeedProps {
  alerts: AlertItem[];
  onSelectAlert: (alert: AlertItem) => void;
  onSimulateNewAlert: () => void;
  selectedPriority: string;
  onPriorityChange: (priority: string) => void;
}

export const RecentAlertsFeed: React.FC<RecentAlertsFeedProps> = ({
  alerts,
  onSelectAlert,
  onSimulateNewAlert,
  selectedPriority,
  onPriorityChange,
}) => {
  const [selectedModalAlert, setSelectedModalAlert] = useState<AlertItem | null>(null);

  const filteredAlerts =
    selectedPriority === 'ALL'
      ? alerts
      : alerts.filter((a) => a.priority === selectedPriority);

  return (
    <div className="glass rounded-2xl p-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white font-mono flex items-center gap-2">
          <Radio className="w-4 h-4 text-[#D4D4D8] animate-pulse" />
          <span>Recent Intelligence Alerts</span>
        </h3>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-black/40 p-1 rounded-lg border border-white/10 text-[10px] font-mono">
            {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].map((priority) => (
              <button
                key={priority}
                type="button"
                onClick={() => onPriorityChange(priority)}
                className={`px-2 py-0.5 rounded transition-all ${
                  selectedPriority === priority
                    ? 'bg-[#D4D4D8] text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {priority}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onSimulateNewAlert}
            className="px-2.5 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-400 text-[10px] font-mono font-bold transition-all flex items-center space-x-1"
          >
            <Plus className="w-3 h-3" />
            <span className="hidden sm:inline">Simulate Alert</span>
          </button>
        </div>
      </div>

      {/* Alerts Feed List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[460px]">
        {filteredAlerts.length === 0 ? (
          <div className="p-8 text-center text-zinc-500 font-mono text-xs">
            No incidents found matching priority filter.
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const isCritical = alert.priority === 'CRITICAL';
            const isHigh = alert.priority === 'HIGH';

            return (
              <div
                key={alert.id}
                onClick={() => setSelectedModalAlert(alert)}
                className={`alert-row ${
                  isCritical || isHigh ? 'alert-high' : alert.priority === 'MEDIUM' ? 'alert-med' : ''
                } cursor-pointer group hover:bg-white/5 transition-colors`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span
                    className={`text-[10px] font-bold font-mono ${
                      isCritical
                        ? 'text-red-400'
                        : isHigh
                        ? 'text-amber-400'
                        : 'text-zinc-400'
                    }`}
                  >
                    PRIORITY {alert.priority === 'CRITICAL' ? '1' : alert.priority === 'HIGH' ? '2' : '3'} • {alert.category}
                  </span>
                  <span className="text-[10px] opacity-40 font-mono text-zinc-300">{alert.timestamp}</span>
                </div>
                <p className="text-sm text-white font-bold leading-tight group-hover:text-[#D4D4D8] transition-colors">
                  {alert.title}
                </p>
                <p className="text-xs text-zinc-400 line-clamp-1 mt-1">{alert.description}</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-1">
                    <span className="text-[9px] bg-white/10 px-1.5 py-0.5 rounded text-zinc-300 font-mono">
                      {alert.location}
                    </span>
                    <span className="text-[9px] bg-[#D4D4D8]/10 text-[#D4D4D8] px-1.5 py-0.5 rounded font-mono">
                      AI: {alert.aiConfidence}%
                    </span>
                  </div>
                  {alert.assignedUnit && (
                    <span className="text-[9px] text-emerald-400 font-mono">
                      {alert.assignedUnit}
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Alert Intelligence Detail Modal */}
      {selectedModalAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="w-full max-w-lg bg-[#18181B] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden text-zinc-200">
            <div className="p-4 bg-[#27272A] border-b border-zinc-700 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-5 h-5 text-red-400" />
                <span className="font-mono text-xs font-bold text-white uppercase">
                  AI Intelligence Report #{selectedModalAlert.id}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedModalAlert(null)}
                className="text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs font-sans">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      selectedModalAlert.priority === 'CRITICAL'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-amber-500/20 text-amber-400'
                    }`}
                  >
                    {selectedModalAlert.priority}
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">{selectedModalAlert.title}</h3>
                </div>
                <div className="text-right font-mono">
                  <span className="text-zinc-400 text-[10px]">AI CONFIDENCE</span>
                  <p className="text-[#D4D4D8] font-bold text-base">{selectedModalAlert.aiConfidence}%</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-zinc-300 leading-relaxed">{selectedModalAlert.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-[#0A0A0A] p-3.5 rounded-xl border border-zinc-800 font-mono text-[11px]">
                <div>
                  <span className="text-zinc-500 block">LOCATION</span>
                  <span className="text-zinc-200 font-bold">{selectedModalAlert.location}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">DISTRICT</span>
                  <span className="text-zinc-200 font-bold">{selectedModalAlert.district}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">STATUS</span>
                  <span className="text-[#D4D4D8] font-bold">{selectedModalAlert.status}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">ASSIGNED UNIT</span>
                  <span className="text-emerald-400 font-bold">{selectedModalAlert.assignedUnit || 'Dispatch Pending'}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#27272A] border-t border-zinc-700 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={() => setSelectedModalAlert(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 font-mono text-xs hover:text-white"
              >
                Close Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
