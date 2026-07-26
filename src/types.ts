export type ViewMode =
  | 'dashboard'
  | 'map'
  | 'pattern-discovery'
  | 'network-graph'
  | 'mo-clustering'
  | 'repeat-offenders'
  | 'predictive-forecasting'
  | 'anomaly-detection'
  | 'investigator-timeline'
  | 'similarity-search'
  | 'ai-briefing'
  | 'report-generator'
  | 'live-feeds'
  | 'incidents'
  | 'command-center'
  | 'settings';

export type AlertPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type IncidentStatus = 'ACTIVE' | 'DISPATCHED' | 'INVESTIGATING' | 'RESOLVED';

export interface AlertItem {
  id: string;
  title: string;
  category: string;
  location: string;
  district: string;
  priority: AlertPriority;
  timestamp: string;
  status: IncidentStatus;
  aiConfidence: number;
  description: string;
  assignedUnit?: string;
  coordinates: { x: number; y: number }; // percentage on grid map 0-100
  cameraId?: string;
  suspectsCount?: number;
}

export interface CameraFeed {
  id: string;
  name: string;
  location: string;
  district: string;
  status: 'ONLINE' | 'WARNING' | 'OFFLINE';
  fps: number;
  resolution: string;
  aiDetectionType: string;
  detectedCount: number;
  threatLevel: 'LOW' | 'ELEVATED' | 'HIGH';
  thumbnailUrl?: string;
  isFlagged: boolean;
  ocrPlate?: string;
}

export interface HotspotNode {
  id: string;
  name: string;
  district: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  intensity: number; // 1 - 10
  incidentCount: number;
  primaryRisk: string;
  status: 'CRITICAL' | 'ELEVATED' | 'STABLE';
  lastIncidentTime: string;
  camerasCount: number;
  unitsAssigned: number;
}

export interface HourlyTrendData {
  time: string;
  incidents: number;
  highPriority: number;
  aiPredicted: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}

export interface DistrictRisk {
  district: string;
  riskScore: number; // 0-100
  activeIncidents: number;
  responseTime: number; // in minutes
}

export interface CaptchaState {
  isVerified: boolean;
  isLoading: boolean;
  showPuzzle: boolean;
  selectedPuzzleTiles: number[];
  puzzleCategory: string;
  puzzleSuccess: boolean;
  errorMessage?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  organization: string;
  role: string;
  clearanceLevel: string;
  avatarUrl?: string;
}

/* Module Specific Interfaces */

export interface PatternCard {
  id: string;
  category: string;
  peakHours: string;
  locations: string;
  targetDemographic: string;
  targetModel: string;
  anomalySpike: string;
  confidence: number;
  tags: string[];
  description: string;
}

export type NodeType = 'PERSON' | 'VEHICLE' | 'PHONE' | 'BANK' | 'ADDRESS' | 'FIR';

export interface GraphNode {
  id: string;
  label: string;
  type: NodeType;
  role?: string;
  riskScore?: number;
  expanded?: boolean;
  parentId?: string;
  x?: number;
  y?: number;
  details?: Record<string, string>;
}

export interface GraphEdge {
  from: string;
  to: string;
  label: string;
  relationType?: string;
}

export interface MoCluster {
  id: string;
  title: string;
  category: string;
  district: string;
  confidenceScore: number;
  keywords: string[];
  firCount: number;
  sampleDescription: string;
  connectionStatus: string;
}

export interface RepeatOffender {
  id: string;
  name: string;
  alias: string;
  riskScore: number; // e.g. 92
  repeatCrimesCount: number; // e.g. 17
  violentProbability: number; // e.g. 81%
  reoffendLikelihood: number; // e.g. 89%
  knownAssociatesCount: number; // e.g. 23
  districtSpans: number; // e.g. 6
  lastKnownLocation: string;
  activeWarrant: boolean;
  avatarUrl?: string;
  timeline: { year: string; event: string }[];
}

export interface HotspotForecast {
  id: string;
  targetRegion: string;
  predictedCrimeSpike: string;
  projectedSurge: string;
  confidenceScore: number;
  evalFeatures: string[];
  recommendedDeployment: string;
}

export interface XaiReasoning {
  id: string;
  predictionTitle: string;
  overallConfidence: number;
  checkpoints: { label: string; verified: boolean; detail: string }[];
}

export interface AnomalyStep {
  step: number;
  label: string;
  status: 'NORMAL' | 'ANOMALY' | 'CRITICAL';
  detail: string;
}

export interface AnomalyPipelineAlert {
  id: string;
  title: string;
  initialValue: string;
  suddenJump: string;
  moShift: string;
  bankAnom: string;
  locationAnom: string;
  severity: 'CRITICAL' | 'HIGH';
  steps: AnomalyStep[];
}

export interface TimelineEvent {
  day: string;
  title: string;
  type: 'COMPLAINT' | 'TRACKING' | 'FINANCIAL' | 'BIOMETRIC' | 'ARREST';
  description: string;
  location: string;
  evidenceId: string;
}

export interface FirMatch {
  id: string;
  firNumber: string;
  location: string;
  year: string;
  similarityScore: number; // e.g. 92
  category: string;
  summary: string;
  moMatchHighlights: string[];
}

export interface BriefingMessage {
  id: string;
  sender: 'SYSTEM' | 'OFFICER' | 'AI_ASSISTANT';
  time: string;
  text: string;
  bullets?: string[];
  actionType?: 'WARNING' | 'ALERT' | 'INFO';
}

