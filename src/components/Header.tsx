import React, { useState, useEffect } from 'react';
import {
  Eye,
  Search,
  Bell,
  User,
  LogOut,
  ShieldCheck,
  Radio,
  Clock,
  Sparkles,
  ChevronDown,
  Volume2,
  VolumeX,
  Menu,
  X,
  AlertTriangle,
} from 'lucide-react';
import { UserProfile, AlertItem } from '../types';

interface HeaderProps {
  user: UserProfile;
  onSignOut: () => void;
  recentAlerts: AlertItem[];
  onSelectAlert: (alert: AlertItem) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onSignOut,
  recentAlerts,
  onSelectAlert,
  searchTerm,
  onSearchChange,
  isMobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const [time, setTime] = useState<string>('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [audioAlertsEnabled, setAudioAlertsEnabled] = useState(true);

  // Live Clock Update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }) + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const unreadAlerts = recentAlerts.filter((a) => a.priority === 'CRITICAL' || a.priority === 'HIGH');

  return (
    <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 lg:px-6 bg-[#0A0A0A] sticky top-0 z-40 transition-colors">
      <div className="flex items-center justify-between gap-4 w-full">
        {/* Left Section: Mobile Menu Button + Branding */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D4D4D8] to-zinc-600 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)] shrink-0">
              <Eye className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-white font-bold tracking-tight text-lg leading-none font-mono">
                  CRIMEVISION AI
                </h1>
                {/* System Status Badge */}
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-mono font-semibold uppercase tracking-wider">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>System Live</span>
                </div>
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4D4D8] mt-1 font-medium hidden sm:block">
                Intelligence Platform
              </p>
            </div>
          </div>
        </div>

        {/* Center Section: Search Node ID & Live Clock */}
        <div className="hidden md:flex items-center space-x-4 flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search node ID, incident, or camera feed..."
              className="w-full bg-white/5 border border-white/10 rounded-md py-1.5 pl-9 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4D4D8] focus:ring-1 focus:ring-[#D4D4D8] transition-all"
            />
          </div>

          <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono shrink-0">
            <Clock className="w-3.5 h-3.5 text-[#D4D4D8]" />
            <span>{time || '12:00:00 UTC'}</span>
          </div>
        </div>

        {/* Right Section: Controls & Profile */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Audio Alert Toggle */}
          <button
            type="button"
            onClick={() => setAudioAlertsEnabled(!audioAlertsEnabled)}
            className={`p-2 rounded-xl border transition-all text-xs flex items-center space-x-1 ${
              audioAlertsEnabled
                ? 'bg-[#27272A] border-zinc-700 text-[#D4D4D8] hover:border-[#D4D4D8]/50'
                : 'bg-[#27272A]/50 border-zinc-800 text-zinc-500'
            }`}
            title={audioAlertsEnabled ? 'Audio Alerts Enabled' : 'Audio Alerts Muted'}
          >
            {audioAlertsEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              className="relative p-2 rounded-xl bg-[#27272A] border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-600 transition-all focus:outline-none"
            >
              <Bell className="w-4 h-4" />
              {unreadAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white font-mono font-bold text-[10px] flex items-center justify-center animate-pulse">
                  {unreadAlerts.length}
                </span>
              )}
            </button>

            {/* Notifications Menu */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl bg-[#18181B] border border-zinc-700 shadow-2xl shadow-black/80 z-50 overflow-hidden text-xs">
                <div className="p-3 bg-[#27272A] border-b border-zinc-700 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Radio className="w-4 h-4 text-[#D4D4D8] animate-pulse" />
                    <span className="font-mono font-bold text-white uppercase">Real-Time Security Feed</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-mono font-bold">
                    {unreadAlerts.length} Critical
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-zinc-800">
                  {recentAlerts.slice(0, 5).map((alert) => (
                    <button
                      key={alert.id}
                      type="button"
                      onClick={() => {
                        onSelectAlert(alert);
                        setShowNotifications(false);
                      }}
                      className="w-full p-3 text-left hover:bg-[#27272A]/70 transition-colors flex items-start space-x-2.5"
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          alert.priority === 'CRITICAL'
                            ? 'bg-red-500 animate-ping'
                            : alert.priority === 'HIGH'
                            ? 'bg-amber-500'
                            : 'bg-zinc-500'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <p className="font-bold text-zinc-200 truncate">{alert.title}</p>
                          <span className="text-[10px] font-mono text-zinc-400 shrink-0">{alert.timestamp}</span>
                        </div>
                        <p className="text-zinc-400 text-[11px] line-clamp-1 mt-0.5">{alert.location}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-zinc-800 text-[#D4D4D8] border border-zinc-700">
                            {alert.category}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500">
                            AI Confidence: {alert.aiConfidence}%
                          </span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              className="flex items-center space-x-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-[#27272A] border border-zinc-700 hover:border-zinc-600 transition-all text-left focus:outline-none"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-zinc-600 to-[#D4D4D8] text-zinc-950 font-bold font-mono text-xs flex items-center justify-center shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-white truncate max-w-[120px]">{user.name}</p>
                <p className="text-[10px] font-mono text-[#D4D4D8] truncate">{user.role}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 hidden sm:block" />
            </button>

            {/* Profile Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-[#18181B] border border-zinc-700 shadow-2xl shadow-black/80 z-50 overflow-hidden text-xs">
                <div className="p-3.5 bg-[#27272A] border-b border-zinc-700">
                  <p className="font-bold text-white text-sm">{user.name}</p>
                  <p className="text-zinc-400 text-[11px] truncate">{user.email}</p>
                  <div className="mt-2 inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-[#D4D4D8]/10 text-[#D4D4D8] border border-[#D4D4D8]/20 text-[10px] font-mono">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{user.clearanceLevel}</span>
                  </div>
                </div>

                <div className="p-2 space-y-1">
                  <div className="px-3 py-2 text-[11px] text-zinc-400">
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">Organization</span>
                    <span className="text-zinc-200 font-medium">{user.organization}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowUserMenu(false);
                      onSignOut();
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors flex items-center space-x-2 font-mono font-semibold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out & Lock Terminal</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
