export type Track = 'AIGP' | 'CLAUDE' | 'ORG_TOPOLOGY' | 'ADLC_HANDS_ON' | 'COMMERCIAL' | string;

export type TaskStatus = 'backlog' | 'in_progress' | 'practice' | 'done';

export type ChassisBay = 'journey' | 'dag_evals' | 'broker_radar' | 'syllabus' | 'vault';

export interface TrackDefinition {
  id: string;
  code: string;
  name: string;
  badgeColor: string;
  description: string;
  totalHours: number;
}

export interface Milestone {
  id: string;
  name: string;
  code: string;
  targetDate: string; // YYYY-MM-DD
  track: Track;
  totalHours: number;
  completedHours: number;
  status: 'active' | 'upcoming' | 'completed';
  readinessScore: number; // 0-100
  badgeColor: string;
}

export interface KanbanTask {
  id: string;
  title: string;
  track: Track;
  status: TaskStatus;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  estimatedHours: number;
  completedHours: number;
  deadline?: string;
  keyTakeaway: string;
  tags: string[];
  notes?: string;
  externalLink?: string;
}

export interface SyllabusItem {
  id: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  completed: boolean;
  referenceUrl?: string;
  keyExamTips?: string[];
}

export interface SyllabusDomain {
  id: string;
  domainNumber: number;
  title: string;
  weightPercentage: number;
  track: Track;
  items: SyllabusItem[];
}

export interface Flashcard {
  id: string;
  track: Track;
  question: string;
  answer: string;
  executiveContext: string;
}

export interface VaultResource {
  id: string;
  title: string;
  track: Track;
  category: 'REGULATION' | 'ARCHITECTURE' | 'METHODOLOGY' | 'FINANCIAL' | 'PROJECT_DOC';
  description: string;
  badge: string;
  url: string;
  keyTakeaway: string;
  linkText?: string;
  linkUrl?: string;
  keyCitation?: string;
}

export interface BrokerMandate {
  id: string;
  broker: string;
  location: string;
  city: 'Paris' | 'Geneva' | string;
  role: string;
  rateAnchor: string;
  rateNum: number;
  capexTag: string;
  stage: string;
  convergence: number; // 0.0 - 1.0
  actionLabel: string;
  statusBadge: string;
  notes: string;
}

export type MarketMandate = BrokerMandate;

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  hash: string;
  action: string;
  metric: string;
  complianceTag: string;
  status: 'PASS' | 'WARNING' | 'FAIL';
}

export interface EvalWorkflow {
  id: string;
  title: string;
  standard: 'EU_AI_ACT' | 'DORA_ART_28' | 'IAS_38_CAPEX' | 'NIST_AI_RMF';
  description: string;
  status: 'PENDING' | 'PASS' | 'FAIL';
  executionTimeMs: number;
  assertionCount: number;
  cryptographicHash?: string;
}

export interface CareerPath {
  id: string;
  version: string;
  title: string;
  badge: string;
  roleOrigin: {
    title: string;
    description: string;
    legacySkills: string[];
  };
  roleTarget: {
    title: string;
    description: string;
    marketRateAnchor: string;
    targetCapExDelta: string;
  };
  tracks: TrackDefinition[];
  milestones: Milestone[];
  tasks: KanbanTask[];
  syllabusDomains: SyllabusDomain[];
  flashcards: Flashcard[];
  vaultResources: VaultResource[];
  marketMandates: MarketMandate[];
  evalWorkflows: EvalWorkflow[];
  initialNotes: string;
}

export interface AppState {
  activePathId: string;
  milestones: Milestone[];
  tasks: KanbanTask[];
  syllabusDomains: SyllabusDomain[];
  studyNotes: string;
  totalStudyMinutes: number;
  currentStreakDays: number;
  lastStudyDate: string;
  auditLogs: AuditLogEntry[];
}
