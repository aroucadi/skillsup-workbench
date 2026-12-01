import type { AppState, AuditLogEntry } from '../types';
import { defaultPath } from './paths';

export const initialAuditLogs: AuditLogEntry[] = [
  {
    id: 'log-1',
    timestamp: '2026-11-28 10:14:02 UTC',
    hash: 'SHA256:8f2a1b9c...',
    action: 'DORA_ART28_FAILOVER_SIMULATION',
    metric: '99.8% Resilience SLA',
    complianceTag: 'ANCHOR_HASH:0x4981CBA',
    status: 'PASS',
  },
  {
    id: 'log-2',
    timestamp: '2026-11-29 16:45:11 UTC',
    hash: 'SHA256:7c9e3d2a...',
    action: 'IAS38_CAPEX_AMORTIZATION_MODEL',
    metric: '+810k € EBITDA Relief',
    complianceTag: 'ANCHOR_HASH:0x7120FDE',
    status: 'PASS',
  },
  {
    id: 'log-3',
    timestamp: '2026-11-30 09:30:00 UTC',
    hash: 'SHA256:4d1029c1...',
    action: 'NIST_AI_RMF_MEASURE_STAGE_EVAL',
    metric: '0 Critical CVEs',
    complianceTag: 'ANCHOR_HASH:0x91834FA',
    status: 'PASS',
  },
];

export const defaultInitialState: AppState = {
  activePathId: defaultPath.id,
  milestones: defaultPath.milestones,
  tasks: defaultPath.tasks,
  syllabusDomains: defaultPath.syllabusDomains,
  studyNotes: defaultPath.initialNotes,
  totalStudyMinutes: 240,
  currentStreakDays: 4,
  lastStudyDate: new Date().toISOString().split('T')[0],
  auditLogs: initialAuditLogs,
};
