import React, { useState } from 'react';
import {
  FileText,
  Search,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Send,
  MoreVertical,
  ChevronDown,
} from 'lucide-react';
import { AlertItem, IncidentStatus } from '../types';

interface IncidentLogsViewProps {
  alerts: AlertItem[];
  onStatusChange: (id: string, newStatus: IncidentStatus) => void;
}

export const IncidentLogsView: React.FC<IncidentLogsViewProps> = ({
  alerts,
  onStatusChange,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === 'ALL' ? true : alert.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    const headers = ['ID', 'Title', 'Category', 'Location', 'District', 'Priority', 'Status', 'Confidence'];
    const rows = filteredAlerts.map((a) => [
      a.id,
      `"${a.title}"`,
      `"${a.category}"`,
      `"${a.location}"`,
      `"${a.district}"`,
      a.priority,
      a.status,
      `${a.aiConfidence}%`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `CRIMEVISION_Incident_Logs_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass rounded-2xl overflow-hidden flex flex-col space-y-4 p-5 font-sans">
      {/* Top Header & Search / Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-[#D4D4D8]/10 text-[#D4D4D8] flex items-center justify-center border border-[#D4D4D8]/30">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-mono font-bold text-base text-white">INCIDENT INTELLIGENCE LOGS</h2>
            <p className="text-xs text-zinc-400">Searchable & Exportable Command Records</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by ID, Title, Location..."
              className="bg-[#27272A] border border-zinc-700 rounded-xl py-1.5 pl-9 pr-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4D4D8]"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-1 bg-[#0A0A0A] p-1 rounded-xl border border-zinc-800 text-xs font-mono">
            {['ALL', 'ACTIVE', 'DISPATCHED', 'INVESTIGATING', 'RESOLVED'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  selectedStatus === status
                    ? 'bg-[#D4D4D8] text-zinc-950 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Export CSV CTA */}
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-mono text-xs font-bold transition-all flex items-center space-x-1.5 border border-zinc-700"
          >
            <Download className="w-4 h-4 text-[#D4D4D8]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-[#27272A] text-zinc-400 uppercase text-[10px] tracking-wider border-b border-zinc-800">
            <tr>
              <th className="p-3.5">INCIDENT ID</th>
              <th className="p-3.5">TITLE & CATEGORY</th>
              <th className="p-3.5">LOCATION</th>
              <th className="p-3.5">PRIORITY</th>
              <th className="p-3.5">STATUS</th>
              <th className="p-3.5 text-right">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800 text-zinc-300">
            {filteredAlerts.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-zinc-500">
                  No matching log entries found.
                </td>
              </tr>
            ) : (
              filteredAlerts.map((alert) => (
                <tr key={alert.id} className="hover:bg-[#27272A]/50 transition-colors">
                  <td className="p-3.5 font-bold text-[#D4D4D8]">{alert.id}</td>
                  <td className="p-3.5">
                    <p className="font-bold text-white font-sans text-xs">{alert.title}</p>
                    <p className="text-[10px] text-zinc-400 mt-0.5">{alert.category}</p>
                  </td>
                  <td className="p-3.5">
                    <p className="text-zinc-200">{alert.location}</p>
                    <p className="text-[10px] text-zinc-500">{alert.district}</p>
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                        alert.priority === 'CRITICAL'
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : alert.priority === 'HIGH'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-zinc-500/20 text-zinc-400 border border-zinc-500/30'
                      }`}
                    >
                      {alert.priority}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        alert.status === 'ACTIVE'
                          ? 'bg-red-500/20 text-red-400'
                          : alert.status === 'RESOLVED'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-[#D4D4D8]/20 text-[#D4D4D8]'
                      }`}
                    >
                      {alert.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    {alert.status !== 'RESOLVED' ? (
                      <button
                        type="button"
                        onClick={() => onStatusChange(alert.id, 'RESOLVED')}
                        className="px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-[10px] font-bold border border-emerald-500/40 transition-colors"
                      >
                        Mark Resolved
                      </button>
                    ) : (
                      <span className="text-[10px] text-zinc-500">Archived</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
