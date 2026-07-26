import React, { useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { KpiCards } from './components/KpiCards';
import { InteractiveMap } from './components/InteractiveMap';
import { RecentAlertsFeed } from './components/RecentAlertsFeed';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { LiveFeedsView } from './components/LiveFeedsView';
import { PredictiveAnalyticsView } from './components/PredictiveAnalyticsView';
import { IncidentLogsView } from './components/IncidentLogsView';
import { SettingsView } from './components/SettingsView';

import { PatternDiscoveryView } from './components/PatternDiscoveryView';
import { NetworkGraphView } from './components/NetworkGraphView';
import { MoClusteringView } from './components/MoClusteringView';
import { RepeatOffendersView } from './components/RepeatOffendersView';
import { PredictiveForecastingView } from './components/PredictiveForecastingView';
import { AnomalyDetectionView } from './components/AnomalyDetectionView';
import { InvestigatorTimelineView } from './components/InvestigatorTimelineView';
import { SimilaritySearchView } from './components/SimilaritySearchView';
import { AiBriefingView } from './components/AiBriefingView';
import { ReportGeneratorView } from './components/ReportGeneratorView';
import { CommandCenterView } from './components/CommandCenterView';

import { INITIAL_ALERTS, HOTSPOT_NODES } from './data/mockData';
import { UserProfile, ViewMode, AlertItem, IncidentStatus } from './types';
import { Radio } from 'lucide-react';

export default function App() {
  // Authentication state
  const [user, setUser] = useState<UserProfile | null>(null);

  // Navigation & View state
  const [currentView, setCurrentView] = useState<ViewMode>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Data State
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ALL');
  const [selectedPriority, setSelectedPriority] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Toast notification banner state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleAuthenticate = (authenticatedUser: UserProfile) => {
    setUser(authenticatedUser);
    showToast(`Welcome back, ${authenticatedUser.name}. Terminal connection secured.`);
  };

  const handleSignOut = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  const handleDispatchUnit = (nodeId: string) => {
    const node = HOTSPOT_NODES.find((n) => n.id === nodeId);
    const unitName = `Patrol Unit ${Math.floor(100 + Math.random() * 900)} (Rapid Response)`;
    
    showToast(`DISPATCH ORDER SENT: ${unitName} dispatched to ${node?.name || 'Sector'}`);

    // Update alert status if matching
    setAlerts((prev) =>
      prev.map((a) =>
        a.district === node?.district && a.status === 'ACTIVE'
          ? { ...a, status: 'DISPATCHED', assignedUnit: unitName }
          : a
      )
    );
  };

  const handleSimulateNewAlert = () => {
    const randomCategories = ['Perimeter Intrusion', 'Unattended Package', 'ALPR Stolen Match', 'Acoustic Glass Shatter'];
    const randomDistricts = ['Downtown Core', 'North Harbor', 'Metro Transit', 'Industrial Sector'];
    const newCat = randomCategories[Math.floor(Math.random() * randomCategories.length)];
    const newDist = randomDistricts[Math.floor(Math.random() * randomDistricts.length)];
    const newId = `ALT-${Math.floor(9000 + Math.random() * 999)}`;

    const newAlert: AlertItem = {
      id: newId,
      title: `LIVE CRITICAL DETECTED: ${newCat}`,
      category: newCat,
      location: `Building ${Math.floor(10 + Math.random() * 90)}, ${newDist}`,
      district: newDist,
      priority: 'CRITICAL',
      timestamp: 'Just now',
      status: 'ACTIVE',
      aiConfidence: Number((92 + Math.random() * 7).toFixed(1)),
      description: `Neural Computer Vision pipeline flagged high-confidence anomaly event at ${newDist}. Immediate inspection required.`,
      coordinates: { x: Math.floor(20 + Math.random() * 60), y: Math.floor(20 + Math.random() * 60) },
    };

    setAlerts((prev) => [newAlert, ...prev]);
    showToast(`CRITICAL THREAT ALERT #${newId} LOGGED IN ${newDist.toUpperCase()}`);
  };

  const handleStatusChange = (id: string, newStatus: IncidentStatus) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );
    showToast(`Incident #${id} status updated to ${newStatus}`);
  };

  // Render Auth Modal if unauthenticated
  if (!user) {
    return <AuthModal onAuthenticate={handleAuthenticate} />;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 flex flex-col font-sans selection:bg-[#D4D4D8] selection:text-black">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 bg-[#18181B] border border-[#D4D4D8]/50 text-zinc-100 px-4 py-3 rounded-2xl shadow-2xl shadow-[#D4D4D8]/20 flex items-center space-x-3 animate-bounce">
          <Radio className="w-5 h-5 text-[#D4D4D8] animate-pulse" />
          <span className="font-mono text-xs font-bold text-white">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        user={user}
        onSignOut={handleSignOut}
        recentAlerts={alerts}
        onSelectAlert={(alert) => {
          setCurrentView('incidents');
        }}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      {/* Body Layout */}
      <div className="flex-1 flex relative">
        {/* Sidebar */}
        <Sidebar
          currentView={currentView}
          onSelectView={setCurrentView}
          activeAlertCount={alerts.filter((a) => a.status === 'ACTIVE').length}
          activeCameraCount={128}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />

        {/* Main View Area */}
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-x-hidden">
          {/* Main Dashboard Overview (Module 1) */}
          {currentView === 'dashboard' && (
            <>
              <KpiCards
                totalIncidents={1482}
                threatLevel="ELEVATED"
                averageResponseTime={4.2}
                activeFeeds={128}
                totalFeeds={130}
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <InteractiveMap
                  nodes={HOTSPOT_NODES}
                  selectedDistrict={selectedDistrict}
                  onDistrictSelect={setSelectedDistrict}
                  onDispatchUnit={handleDispatchUnit}
                  onViewFeed={(district) => {
                    setSelectedDistrict(district);
                    setCurrentView('live-feeds');
                  }}
                />

                <RecentAlertsFeed
                  alerts={alerts}
                  onSelectAlert={(alert) => {
                    setCurrentView('incidents');
                  }}
                  onSimulateNewAlert={handleSimulateNewAlert}
                  selectedPriority={selectedPriority}
                  onPriorityChange={setSelectedPriority}
                />
              </div>

              <AnalyticsCharts />
            </>
          )}

          {/* Module 2: GIS Crime Map & Time-Lapse */}
          {currentView === 'map' && (
            <div className="h-[calc(100vh-140px)]">
              <InteractiveMap
                nodes={HOTSPOT_NODES}
                selectedDistrict={selectedDistrict}
                onDistrictSelect={setSelectedDistrict}
                onDispatchUnit={handleDispatchUnit}
                onViewFeed={(district) => setCurrentView('live-feeds')}
              />
            </div>
          )}

          {/* Module 3: Pattern Discovery Engine */}
          {currentView === 'pattern-discovery' && <PatternDiscoveryView />}

          {/* Module 4: Network Graph Neo4j Visualizer */}
          {currentView === 'network-graph' && <NetworkGraphView />}

          {/* Module 5: M.O. Clustering Engine */}
          {currentView === 'mo-clustering' && <MoClusteringView />}

          {/* Module 6: Repeat Offender Cards */}
          {currentView === 'repeat-offenders' && <RepeatOffendersView />}

          {/* Module 7 & 8: Predictive Hotspots & XAI Reasoning */}
          {currentView === 'predictive-forecasting' && <PredictiveForecastingView />}

          {/* Module 9: Anomaly Detection Engine */}
          {currentView === 'anomaly-detection' && <AnomalyDetectionView />}

          {/* Module 10: Case Timeline Generator */}
          {currentView === 'investigator-timeline' && <InvestigatorTimelineView />}

          {/* Module 11: Similarity Vector Search */}
          {currentView === 'similarity-search' && <SimilaritySearchView />}

          {/* Module 12: AI Intelligence Briefing Feed */}
          {currentView === 'ai-briefing' && <AiBriefingView />}

          {/* Module 13: One-Click AI Report Generator */}
          {currentView === 'report-generator' && <ReportGeneratorView />}

          {/* Module 14: Command Center Wall Display Mode */}
          {currentView === 'command-center' && <CommandCenterView />}

          {/* Supplemental Views */}
          {currentView === 'live-feeds' && <LiveFeedsView />}
          {currentView === 'predictive' && <PredictiveAnalyticsView />}
          {currentView === 'incidents' && (
            <IncidentLogsView alerts={alerts} onStatusChange={handleStatusChange} />
          )}
          {currentView === 'settings' && <SettingsView user={user} />}
        </main>
      </div>

      {/* Classified Tactical Footer */}
      <footer className="h-8 bg-black/40 border-t border-white/5 flex items-center px-6 justify-between text-[10px] font-mono text-zinc-400 shrink-0">
        <div className="flex gap-4">
          <span>LAT: 40.7128° N</span>
          <span>LON: 74.0060° W</span>
          <span>ENC: AES-256</span>
        </div>
        <div>&copy; 2026 CRIMEVISION AI SYSTEMS - CLASSIFIED INTERFACE</div>
      </footer>
    </div>
  );
}
