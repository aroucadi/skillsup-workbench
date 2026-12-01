import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CareerPath, AppState, TaskStatus, Milestone, KanbanTask, AuditLogEntry, ChassisBay } from '../types';
import { allPaths, getPathById } from '../data/paths';
import { defaultInitialState } from '../data/initialData';
import { generateAuditHash } from '../utils/crypto';
import { trackEvent } from '../utils/telemetry';

interface CareerPathContextType {
  currentPath: CareerPath;
  allPaths: CareerPath[];
  switchPath: (pathId: string) => void;
  state: AppState;
  activeBay: ChassisBay;
  setActiveBay: (bay: ChassisBay) => void;
  selectedTrackFilter: string | 'ALL';
  setSelectedTrackFilter: (track: string | 'ALL') => void;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  logStudySession: (minutes: number) => void;
  addAuditLog: (entry: Omit<AuditLogEntry, 'id' | 'timestamp' | 'hash'>) => Promise<void>;
  triggerChaos: () => Promise<void>;
  exportStateJson: () => string;
  importStateJson: (jsonString: string) => boolean;
}

const CareerPathContext = createContext<CareerPathContextType | null>(null);

const STORAGE_KEY = 'skillsup_workbench_state_v1';

export const CareerPathProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeBay, setActiveBay] = useState<ChassisBay>('journey');
  const [selectedTrackFilter, setSelectedTrackFilter] = useState<string | 'ALL'>('ALL');

  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.activePathId && parsed.milestones && parsed.tasks) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to parse saved state, using default:', e);
    }
    return defaultInitialState;
  });

  // Derived active path (eliminates setState in effect)
  const currentPath = getPathById(state.activePathId);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save state to localStorage:', e);
    }
  }, [state]);

  const switchPath = (pathId: string) => {
    const targetPath = getPathById(pathId);
    setState(prev => ({
      ...prev,
      activePathId: targetPath.id,
      milestones: targetPath.milestones,
      tasks: targetPath.tasks,
      syllabusDomains: targetPath.syllabusDomains,
      studyNotes: targetPath.initialNotes,
    }));
    trackEvent('path_selected', { path_id: targetPath.id, path_title: targetPath.title });
  };

  const recalculateMilestones = (milestones: Milestone[], tasks: KanbanTask[]): Milestone[] => {
    return milestones.map(milestone => {
      const trackTasks = tasks.filter(t => t.track === milestone.track);
      const totalEstimated = trackTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
      const completedEstimated = trackTasks
        .filter(t => t.status === 'done')
        .reduce((sum, t) => sum + t.completedHours, 0);

      const readinessScore = totalEstimated > 0
        ? Math.min(100, Math.round((completedEstimated / totalEstimated) * 100))
        : milestone.readinessScore;

      const completedHours = Math.min(milestone.totalHours, completedEstimated);
      const status = readinessScore >= 100 ? 'completed' : milestone.status;

      return {
        ...milestone,
        completedHours,
        readinessScore,
        status,
      };
    });
  };

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setState(prev => {
      const updatedTasks = prev.tasks.map(t => {
        if (t.id === taskId) {
          const completedHours = newStatus === 'done' ? t.estimatedHours : 0;
          return { ...t, status: newStatus, completedHours };
        }
        return t;
      });
      const updatedMilestones = recalculateMilestones(prev.milestones, updatedTasks);
      return {
        ...prev,
        tasks: updatedTasks,
        milestones: updatedMilestones,
      };
    });
  };

  const logStudySession = (minutes: number) => {
    setState(prev => {
      const today = new Date().toISOString().split('T')[0];
      const isNewDay = prev.lastStudyDate !== today;
      return {
        ...prev,
        totalStudyMinutes: prev.totalStudyMinutes + minutes,
        currentStreakDays: isNewDay ? prev.currentStreakDays + 1 : prev.currentStreakDays,
        lastStudyDate: today,
      };
    });
  };

  const addAuditLog = async (entry: Omit<AuditLogEntry, 'id' | 'timestamp' | 'hash'>) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    const id = 'log-' + Math.random().toString(36).substring(2, 9);
    const hash = await generateAuditHash(`${timestamp}:${entry.action}:${entry.metric}`);
    const newLog: AuditLogEntry = {
      id,
      timestamp,
      hash,
      action: entry.action,
      metric: entry.metric,
      complianceTag: entry.complianceTag,
      status: entry.status,
    };
    setState(prev => ({
      ...prev,
      auditLogs: [newLog, ...prev.auditLogs],
    }));
  };

  const triggerChaos = async () => {
    await addAuditLog({
      action: 'DORA_CHAOS_KILL_PRIMARY_ENDPOINT',
      metric: 'Failover SLA < 1.4s',
      complianceTag: 'DORA:ART28:RESILIENCE',
      status: 'WARNING',
    });
    trackEvent('eval_tested', { test_type: 'dora_chaos_injected', pass_status: true });
  };

  const exportStateJson = () => {
    return JSON.stringify(state, null, 2);
  };

  const importStateJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.activePathId && parsed.tasks && parsed.milestones) {
        setState(parsed);
        return true;
      }
    } catch {
      // Invalid JSON
    }
    return false;
  };

  return (
    <CareerPathContext.Provider
      value={{
        currentPath,
        allPaths,
        switchPath,
        state,
        activeBay,
        setActiveBay,
        selectedTrackFilter,
        setSelectedTrackFilter,
        updateTaskStatus,
        logStudySession,
        addAuditLog,
        triggerChaos,
        exportStateJson,
        importStateJson,
      }}
    >
      {children}
    </CareerPathContext.Provider>
  );
};

export const useCareerPath = (): CareerPathContextType => {
  const context = useContext(CareerPathContext);
  if (!context) {
    throw new Error('useCareerPath must be used within a CareerPathProvider');
  }
  return context;
};
