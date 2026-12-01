import React, { useState, useEffect } from 'react';
import type { AppState, KanbanTask, TaskStatus, Milestone, ChassisBay, AuditLogEntry } from './types';
import { defaultInitialState, initialAuditLogs } from './data/initialData';
import { allPaths, getPathById } from './data/paths';
import { AvionicsHeader } from './components/AvionicsHeader';
import { ChassisSidebar } from './components/ChassisSidebar';
import { MasterTelemetryRibbon } from './components/MasterTelemetryRibbon';
import { JourneyConduitBay } from './components/JourneyConduitBay';
import { CodeEvalsDagBay } from './components/CodeEvalsDagBay';
import { BrokerRadarBay } from './components/BrokerRadarBay';
import { TactileChassisRack } from './components/TactileChassisRack';
import { CryptographicAuditLog } from './components/CryptographicAuditLog';
import { SyllabusTree } from './components/SyllabusTree';
import { ResourceVault } from './components/ResourceVaultModal';
import { FocusStudioModal } from './components/FocusStudioModal';
import { NewTaskModal } from './components/NewTaskModal';
import { OnboardingGateway } from './components/OnboardingGateway';
import { MandateBriefingModal } from './components/MandateBriefingModal';
import { ByokModal } from './components/ByokModal';
import { generateAuditHash } from './utils/crypto';

const STORAGE_KEY = 'skillsup_workbench_state_v1';
const ONBOARDING_KEY = 'skillsup_workbench_onboarding_v1';

function recalculateMilestones(milestones: Milestone[], tasks: KanbanTask[]): Milestone[] {
  return milestones.map((milestone) => {
    const trackTasks = tasks.filter((t) => t.track === milestone.track);
    const totalEstimated = trackTasks.reduce((sum, t) => sum + t.estimatedHours, 0);
    const completedHours = trackTasks
      .filter((t) => t.status === 'done')
      .reduce((sum, t) => sum + t.completedHours, 0);

    const readinessScore =
      totalEstimated > 0
        ? Math.min(100, Math.round((completedHours / totalEstimated) * 100))
        : milestone.readinessScore;

    const cappedCompleted = Math.min(milestone.totalHours, completedHours);
    const status = readinessScore >= 100 ? 'completed' : milestone.status;

    return {
      ...milestone,
      completedHours: cappedCompleted,
      readinessScore,
      status,
    };
  });
}

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.auditLogs || parsed.auditLogs.length === 0) {
          parsed.auditLogs = initialAuditLogs;
        }
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse localStorage:', e);
    }
    return defaultInitialState;
  });

  const [activeBay, setActiveBay] = useState<ChassisBay>('journey');
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [isFocusStudioOpen, setIsFocusStudioOpen] = useState(false);
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMandateBriefingOpen, setIsMandateBriefingOpen] = useState(false);
  const [isByokModalOpen, setIsByokModalOpen] = useState(false);
  const [hasByokKeys, setHasByokKeys] = useState<boolean>(() => {
    try {
      const k = localStorage.getItem('skillsup_byok_keys');
      if (!k) return false;
      const parsed = JSON.parse(k);
      return Boolean(parsed.anthropic || parsed.gemini || parsed.openai);
    } catch {
      return false;
    }
  });
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      const completed = localStorage.getItem(ONBOARDING_KEY);
      return completed !== 'completed';
    } catch {
      return true;
    }
  });
  const [showQuickstartBanner, setShowQuickstartBanner] = useState<boolean>(true);

  const currentPath = getPathById(state.activePathId);

  const handleSwitchPath = (pathId: string) => {
    const targetPath = getPathById(pathId);
    setState((prev) => ({
      ...prev,
      activePathId: targetPath.id,
      milestones: targetPath.milestones,
      tasks: targetPath.tasks,
      syllabusDomains: targetPath.syllabusDomains,
      studyNotes: targetPath.initialNotes,
    }));
    appendAuditLog('CAREER_PATH_MIGRATED', targetPath.id, 'REGISTRY_ACTIVATION');
  };

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [state]);

  const appendAuditLog = async (action: string, metric: string, complianceTag: string) => {
    const timestamp = new Date().toISOString().substring(11, 19) + ' UTC';
    const hash = await generateAuditHash(`${action}:${metric}:${timestamp}`);
    const newEntry: AuditLogEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      timestamp,
      action,
      metric,
      complianceTag,
      status: 'PASS',
      hash,
    };

    setState((prev) => ({
      ...prev,
      auditLogs: [newEntry, ...(prev.auditLogs || []).slice(0, 49)],
    }));
  };

  const handleCompleteOnboarding = (recommendedBay: ChassisBay) => {
    try {
      localStorage.setItem(ONBOARDING_KEY, 'completed');
    } catch (e) {
      console.warn(e);
    }
    setActiveBay(recommendedBay);
    setShowOnboarding(false);
    appendAuditLog('ONBOARDING_GRADUATION', `Focus Track Bay: ${recommendedBay}`, 'CALIBRATION_LOCKED');
  };

  const handleSkipOnboarding = () => {
    try {
      localStorage.setItem(ONBOARDING_KEY, 'completed');
    } catch (e) {
      console.warn(e);
    }
    setShowOnboarding(false);
    appendAuditLog('ONBOARDING_SKIPPED', 'Direct Cockpit Entry', 'MANUAL_OVERRIDE');
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setState((prev) => {
      const updatedTasks = prev.tasks.map((task) => {
        if (task.id === taskId) {
          const completed = newStatus === 'done' ? task.estimatedHours : task.completedHours;
          return { ...task, status: newStatus, completedHours: completed };
        }
        return task;
      });

      const updatedMilestones = recalculateMilestones(prev.milestones, updatedTasks);

      return {
        ...prev,
        tasks: updatedTasks,
        milestones: updatedMilestones,
      };
    });

    appendAuditLog('TASK_STATE_TRANSITION', `Status: ${newStatus.toUpperCase()}`, 'ADLC_CI_PASS');
  };

  const handleAddTask = (task: KanbanTask) => {
    setState((prev) => {
      const updatedTasks = [task, ...prev.tasks];
      const updatedMilestones = recalculateMilestones(prev.milestones, updatedTasks);
      return {
        ...prev,
        tasks: updatedTasks,
        milestones: updatedMilestones,
      };
    });

    appendAuditLog('DELIVERABLE_INJECTED', `${task.track} +${task.estimatedHours}h`, 'IAS_38_CAPITALIZABLE');
  };

  const handleToggleSyllabusItem = (domainId: string, itemId: string) => {
    setState((prev) => {
      const updatedDomains = prev.syllabusDomains.map((dom) => {
        if (dom.id === domainId) {
          const updatedItems = dom.items.map((item) => {
            if (item.id === itemId) {
              return { ...item, completed: !item.completed };
            }
            return item;
          });
          return { ...dom, items: updatedItems };
        }
        return dom;
      });

      return {
        ...prev,
        syllabusDomains: updatedDomains,
      };
    });

    appendAuditLog('SYLLABUS_RECALIBRATED', `Domain: ${domainId}`, 'AIGP_READINESS_UPDATED');
  };

  const handleSaveNotes = (notes: string) => {
    setState((prev) => ({ ...prev, studyNotes: notes }));
    appendAuditLog('SCRATCHPAD_MUTATION', 'Enclave write', 'LOCAL_STORAGE_SYNC');
  };

  const handleLogStudySession = (minutes: number) => {
    setState((prev) => {
      const today = new Date().toISOString().split('T')[0];
      const isNewDay = prev.lastStudyDate !== today;
      const streak = isNewDay ? prev.currentStreakDays + 1 : prev.currentStreakDays;

      return {
        ...prev,
        totalStudyMinutes: prev.totalStudyMinutes + minutes,
        currentStreakDays: streak,
        lastStudyDate: today,
      };
    });

    appendAuditLog('STUDY_BLOCK_LOGGED', `+${minutes} min focus`, 'TOTAL_HOURS_UPDATED');
  };

  const handleTriggerChaos = (type: string, desc: string) => {
    appendAuditLog('CHAOS_INJECTION_STRESS', type, desc);
  };

  const handleRestoreState = (newState: AppState) => {
    setState(newState);
    appendAuditLog('STATE_RELOAD_BACKUP', 'JSON Import', 'REHYDRATION_OK');
  };

  const handleResetDefaults = () => {
    setState(defaultInitialState);
    appendAuditLog('STATE_RESET_DEFAULT', 'Baseline Reset', 'FACTORY_BLUEPRINT');
  };

  const taskCounts = {
    backlog: state.tasks.filter((t) => t.status === 'backlog').length,
    in_progress: state.tasks.filter((t) => t.status === 'in_progress').length,
    practice: state.tasks.filter((t) => t.status === 'practice').length,
    done: state.tasks.filter((t) => t.status === 'done').length,
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-sans-body">
      {/* 1. Fixed Top Avionics Calibration Header */}
      <AvionicsHeader
        milestones={state.milestones}
        streakDays={state.currentStreakDays}
        totalStudyMinutes={state.totalStudyMinutes}
        currentPath={currentPath}
        allPaths={allPaths}
        onSwitchPath={handleSwitchPath}
        onOpenFocusStudio={() => setIsFocusStudioOpen(true)}
        onOpenNewTaskModal={() => setIsNewTaskModalOpen(true)}
        onOpenOnboarding={() => setShowOnboarding(true)}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
        onOpenMandateBriefing={() => setIsMandateBriefingOpen(true)}
        hasByokKeys={hasByokKeys}
        onOpenByok={() => setIsByokModalOpen(true)}
      />

      <div className="flex flex-1 w-full relative">
        {/* 2. Left Chassis Rail Navigation (Responsive Drawer on Mobile) */}
        <ChassisSidebar
          activeBay={activeBay}
          onSelectBay={setActiveBay}
          taskCounts={taskCounts}
          isOpen={isMobileSidebarOpen}
          onClose={() => setIsMobileSidebarOpen(false)}
        />

        {/* 3. Spacious Main Canvas Workspace (Responsive padding: pl-0 on mobile, pl-64 on lg) */}
        <div className="pl-0 lg:pl-64 flex-1 w-full overflow-x-hidden">
          <main className="w-full min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8 cartesian-canvas-grid flex flex-col gap-5">
            {/* Quickstart Directional Guidance Banner */}
            {showQuickstartBanner && (
              <div className="bg-white border border-[#bbf7d0] bg-[#f0fdf4]/80 p-3 sm:p-4 rounded-lg flex items-center justify-between gap-4 text-xs shadow-2xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-[#006948] text-white flex items-center justify-center font-bold font-mono-code text-sm">
                    ✓
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-[11px] font-bold text-[#006948] uppercase tracking-wide">
                        WORKBENCH ACTIVATED // GUIDED PATH COMPLETE
                      </span>
                      <span className="font-mono-code text-[10px] text-[#64748b]">TTV &lt; 60s NOMINAL</span>
                    </div>
                    <p className="text-xs text-[#334155] mt-0.5">
                      Running in <strong>Zero-Key Sovereign Mode</strong> (all DORA failover tests &amp; calculators run locally in browser memory).
                      {hasByokKeys ? (
                        <span className="ml-1 text-[#006948] font-bold">[Live Model Credentials Connected]</span>
                      ) : (
                        <span className="ml-1 text-[#64748b]">
                          Optional: Click <button type="button" onClick={() => setIsByokModalOpen(true)} className="text-[#1d4ed8] font-semibold underline hover:text-[#00236f]">KEY: SOVEREIGN</button> in the top bar to connect your own Claude, Gemini, or OpenAI key.
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowOnboarding(true)}
                    className="font-mono-code text-xs font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Re-open Guided Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowQuickstartBanner(false)}
                    className="text-[#94a3b8] hover:text-[#0b1c30] text-sm font-bold px-1"
                    title="Dismiss guidance banner"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Top Master Telemetry Ribbon */}
            <MasterTelemetryRibbon
              milestones={state.milestones}
              activeFilter={activeFilter}
              onSelectFilter={setActiveFilter}
            />

            {/* Core Operational Bays Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Primary Left Engineering Canvas */}
              <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-5">
                {activeBay === 'journey' && (
                  <JourneyConduitBay
                    tasks={state.tasks}
                    onUpdateTaskStatus={handleUpdateTaskStatus}
                    onOpenTaskModal={() => setIsNewTaskModalOpen(true)}
                  />
                )}

                {activeBay === 'dag_evals' && (
                  <CodeEvalsDagBay
                    onLogChaos={handleTriggerChaos}
                  />
                )}

                {activeBay === 'broker_radar' && (
                  <BrokerRadarBay
                    brokers={currentPath.marketMandates}
                  />
                )}

                {activeBay === 'syllabus' && (
                  <SyllabusTree
                    domains={state.syllabusDomains}
                    onToggleItem={handleToggleSyllabusItem}
                  />
                )}

                {activeBay === 'vault' && (
                  <ResourceVault
                    resources={currentPath.vaultResources}
                    appState={state}
                    onRestoreState={handleRestoreState}
                    onResetDefaults={handleResetDefaults}
                  />
                )}

                {/* Append-Only Cryptographic Audit Log */}
                <CryptographicAuditLog entries={state.auditLogs || []} />
              </div>

              {/* Right Industrial Engineering Bench (RACK-01 Chassis) */}
              <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-5 sticky top-20">
                <TactileChassisRack
                  flashcards={currentPath.flashcards}
                  onLogStudySession={handleLogStudySession}
                  onTriggerChaos={handleTriggerChaos}
                />
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Slide-over Deep Work Focus Studio Drawer */}
      <FocusStudioModal
        isOpen={isFocusStudioOpen}
        onClose={() => setIsFocusStudioOpen(false)}
        studyNotes={state.studyNotes}
        onSaveNotes={handleSaveNotes}
        onLogStudySession={handleLogStudySession}
        flashcards={currentPath.flashcards}
      />

      {/* Inject Task Modal */}
      <NewTaskModal
        isOpen={isNewTaskModalOpen}
        onClose={() => setIsNewTaskModalOpen(false)}
        onAddTask={handleAddTask}
      />

      {/* Executive Mandate Advisory Briefing Modal */}
      <MandateBriefingModal
        isOpen={isMandateBriefingOpen}
        onClose={() => setIsMandateBriefingOpen(false)}
      />

      {/* BYOK & API Key Architecture Modal */}
      <ByokModal
        isOpen={isByokModalOpen}
        onClose={() => setIsByokModalOpen(false)}
        onKeysChanged={(has) => setHasByokKeys(has)}
      />

      {/* Interactive 3-Step Onboarding Gateway */}
      {showOnboarding && (
        <OnboardingGateway
          onComplete={handleCompleteOnboarding}
          onSkip={handleSkipOnboarding}
        />
      )}
    </div>
  );
};

export default App;
