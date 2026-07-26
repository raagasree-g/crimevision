import React from 'react';
import {
  LayoutDashboard,
  MapPin,
  Sparkles,
  Share2,
  Layers,
  UserX,
  LineChart,
  Zap,
  Clock,
  Search,
  Bot,
  FileSpreadsheet,
  Video,
  FileText,
  Monitor,
  Settings,
  Shield,
} from 'lucide-react';
import { ViewMode } from '../types';

interface SidebarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  activeAlertCount: number;
  activeCameraCount: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onSelectView,
  activeAlertCount,
  activeCameraCount,
  isOpenMobile,
  onCloseMobile,
}) => {
  const navSections = [
    {
      title: 'Core Intelligence',
      items: [
        { id: 'dashboard' as ViewMode, label: '01. AI Live Dashboard', icon: LayoutDashboard },
        { id: 'map' as ViewMode, label: '02. GIS Map & Time-Lapse', icon: MapPin },
        { id: 'pattern-discovery' as ViewMode, label: '03. Pattern Discovery Engine', icon: Sparkles, badge: 'AI' },
        { id: 'network-graph' as ViewMode, label: '04. Network Graph (Neo4j)', icon: Share2, badge: 'Neo4j' },
      ],
    },
    {
      title: 'Predictive & ML Engines',
      items: [
        { id: 'mo-clustering' as ViewMode, label: '05. M.O. Clustering (LLM)', icon: Layers },
        { id: 'repeat-offenders' as ViewMode, label: '06. Repeat Offender Profile', icon: UserX, badge: 'High Risk' },
        { id: 'predictive-forecasting' as ViewMode, label: '07 & 08. Forecasting & XAI', icon: LineChart },
        { id: 'anomaly-detection' as ViewMode, label: '09. AI Anomaly Pipeline', icon: Zap, badge: 'Alert' },
      ],
    },
    {
      title: 'Investigative Suite',
      items: [
        { id: 'investigator-timeline' as ViewMode, label: '10. Case Timeline Generator', icon: Clock },
        { id: 'similarity-search' as ViewMode, label: '11. FIR Similarity Vector', icon: Search },
        { id: 'ai-briefing' as ViewMode, label: '12. AI Intelligence Briefing', icon: Bot, badge: 'GPT' },
        { id: 'report-generator' as ViewMode, label: '13. One-Click AI Reports', icon: FileSpreadsheet },
      ],
    },
    {
      title: 'Operations & Controls',
      items: [
        { id: 'live-feeds' as ViewMode, label: 'Live CCTV Feeds', icon: Video, badge: `${activeCameraCount}` },
        { id: 'incidents' as ViewMode, label: 'Incident Logs', icon: FileText, badge: `${activeAlertCount}` },
        { id: 'command-center' as ViewMode, label: '14. Wall Command Center', icon: Monitor, badge: 'Wall Mode' },
        { id: 'settings' as ViewMode, label: 'System Settings', icon: Settings },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[64px] left-0 h-screen lg:h-[calc(100vh-64px)] w-72 bg-[#0A0A0A] border-r border-white/5 p-4 flex flex-col justify-between z-40 transition-transform duration-300 overflow-y-auto ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {navSections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-1">
              <p className="px-3 text-[10px] font-mono font-bold text-[#D4D4D8] uppercase tracking-[0.2em] mb-2">
                {section.title}
              </p>
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectView(item.id);
                      onCloseMobile();
                    }}
                    className={`sidebar-item text-xs font-mono py-2 px-3 rounded-lg flex items-center justify-between transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#D4D4D8]/15 text-[#D4D4D8] border border-[#D4D4D8]/30 font-bold shadow-sm shadow-[#D4D4D8]/10'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#D4D4D8]' : 'text-zinc-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#D4D4D8]/10 text-[#D4D4D8] border border-[#D4D4D8]/20 shrink-0 ml-1">
                        {item.badge}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Node Status Callout Box */}
        <div className="mt-6 p-3.5 rounded-xl bg-[#D4D4D8]/5 border border-[#D4D4D8]/20">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase font-bold text-[#D4D4D8] font-mono flex items-center gap-1">
              <Shield className="w-3 h-3 text-[#D4D4D8]" /> Node: CP-9842
            </span>
            <span className="text-[9px] text-emerald-400 font-mono font-bold">100% ONLINE</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-[#D4D4D8]" style={{ width: '85%' }} />
          </div>
          <p className="text-[9px] mt-2 text-zinc-400 font-mono">
            Gemini Neural Engine • 14 Modules Active
          </p>
        </div>
      </aside>
    </>
  );
};

