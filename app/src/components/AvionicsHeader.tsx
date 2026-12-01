import React, { useState, useEffect } from 'react';
import type { Milestone, CareerPath } from '../types';
import { Play, Plus, ShieldCheck, Flame, Clock, Compass, Menu, Key } from 'lucide-react';

interface AvionicsHeaderProps {
  milestones: Milestone[];
  streakDays: number;
  totalStudyMinutes: number;
  currentPath?: CareerPath;
  allPaths?: CareerPath[];
  onSwitchPath?: (pathId: string) => void;
  onOpenFocusStudio: () => void;
  onOpenNewTaskModal: () => void;
  onOpenOnboarding?: () => void;
  onToggleMobileSidebar?: () => void;
  onOpenMandateBriefing?: () => void;
  hasByokKeys?: boolean;
  onOpenByok?: () => void;
}

export const AvionicsHeader: React.FC<AvionicsHeaderProps> = ({
  streakDays,
  totalStudyMinutes,
  currentPath,
  allPaths,
  onSwitchPath,
  onOpenFocusStudio,
  onOpenNewTaskModal,
  onOpenOnboarding,
  onToggleMobileSidebar,
  onOpenMandateBriefing,
  hasByokKeys,
  onOpenByok,
}) => {
  const [utcTime, setUtcTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, '0');
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      setUtcTime(`${h}:${m}:${s}Z`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000); // 1 Hz cadence prevents CPU thrashing
    return () => clearInterval(timer);
  }, []);

  const totalHours = (totalStudyMinutes / 60).toFixed(1);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#e2e8f0] shadow-[0_1px_4px_rgba(11,28,48,0.03)]">
      {/* Topmost Precision Registration Bar */}
      <div className="h-16 px-4 lg:px-8 flex items-center justify-between gap-4">
        {/* Left Section: Identity & Real-Time Epistemic Calibration */}
        <div className="flex items-center gap-3 lg:gap-6">
          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 text-[#00236f] hover:bg-[#f1f5f9] rounded-md transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-[10px] text-[#64748b] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-none bg-[#00236f]"></span>
                SKILLSUP WORKBENCH // FLIGHT DECK
              </span>
              {allPaths && onSwitchPath && (
                <div className="relative">
                  <select
                    value={currentPath?.id || 'agile-to-ai-transformation'}
                    onChange={(e) => onSwitchPath(e.target.value)}
                    aria-label="Select AI Career Transformation Path"
                    className="font-mono-code text-[10px] bg-[#f0f4ff] hover:bg-[#e2e8f0] text-[#00236f] font-bold px-2 py-0.5 rounded border border-[#bfdbfe] hover:border-[#3b82f6] cursor-pointer outline-none transition-colors"
                  >
                    {allPaths.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.badge.replace('PATH', '#')} | {p.roleOrigin.title.split('/')[0].trim()} ➔ {p.roleTarget.title.split('&')[0].trim()}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
            <span className="font-display text-[13px] sm:text-[14px] font-bold text-[#00236f] tracking-tight truncate max-w-[260px] sm:max-w-none">
              {currentPath?.roleOrigin.title || 'AGILE COACH'} <span className="hidden sm:inline text-[#64748b] font-normal">➔</span> <span className="hidden sm:inline text-[#006948]">{currentPath?.roleTarget.title || 'GOVERNED AI TRANSFORMATION LEAD'}</span>
            </span>
          </div>

          <div className="h-8 w-px bg-[#e2e8f0] hidden md:block"></div>

          {/* UTC Real-Time Monospace Pill */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 font-mono-code text-[11px] bg-[#f0f4ff] px-2.5 py-1 rounded border border-[#dce9ff]">
              <Clock className="w-3 h-3 text-[#1d4ed8]" />
              <span className="text-[#64748b] uppercase">UTC:</span>
              <span className="font-semibold text-[#00236f]">{utcTime || '14:23:09Z'}</span>
            </div>

            <div className="hidden xl:flex items-center gap-1.5 font-mono-code text-[11px] text-[#006948] bg-[#f0fdf4] px-2.5 py-1 rounded border border-[#bbf7d0]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#006948]" />
              <span className="font-semibold">PASS-RATE: 99.8% NOMINAL</span>
            </div>

            <div className="hidden 2xl:flex items-center gap-1.5 font-mono-code text-[11px] text-[#004942] bg-[#f0fdfa] px-2.5 py-1 rounded border border-[#99f6e4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#008378] animate-pulse"></span>
              <span>EPISTEMIC INDEX: 98.7% CERT</span>
            </div>
          </div>
        </div>

        {/* Right Section: Rate Floor & Hardware Actuators */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
          {/* Rate Floor Lock Indicator */}
          <div className="hidden xs:flex items-center gap-2 bg-[#f0fdf4] border border-[#bbf7d0] px-2 sm:px-3 py-1 rounded shadow-xs">
            <span className="font-mono-code text-[10px] text-[#006948] font-bold uppercase tracking-wider hidden sm:inline">FLOOR LOCK:</span>
            <span className="font-mono-code text-xs font-bold text-[#006948]">
              {currentPath?.roleTarget.marketRateAnchor?.split('/')[0].trim() || '1,200 €/DAY'}
            </span>
            <span className="w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_6px_#10b981]"></span>
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-[#f8f9ff] border border-[#e2e8f0] px-2.5 py-1 rounded font-mono-code text-[11px]">
            <span className="text-[#64748b]">HOURS:</span>
            <span className="font-bold text-[#00236f]">{totalHours}h</span>
            <span className="text-[#cbd5e1]">|</span>
            <Flame className="w-3.5 h-3.5 text-[#fd651e]" />
            <span className="font-bold text-[#fd651e]">{streakDays}d</span>
          </div>

          <div className="h-8 w-px bg-[#e2e8f0] hidden sm:block"></div>

          {/* Book Briefing CTA Button */}
          {onOpenMandateBriefing && (
            <button
              onClick={onOpenMandateBriefing}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00236f] hover:bg-[#0b1c30] text-white font-mono-code text-xs font-semibold rounded shadow-xs active:translate-y-0.5 transition-all"
              title="Book an executive advisory mandate briefing"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#93c5fd]" />
              <span className="hidden md:inline">BOOK BRIEFING</span>
              <span className="md:hidden">BRIEFING</span>
            </button>
          )}

          {/* BYOK / Sovereign Key Switcher Button */}
          {onOpenByok && (
            <button
              onClick={onOpenByok}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-[#f8fafc] hover:bg-[#f1f5f9] text-[#00236f] border border-[#cbd5e1] hover:border-[#1d4ed8] font-mono-code text-xs font-semibold rounded shadow-xs active:translate-y-0.5 transition-all"
              title="Configure optional API keys (BYOK) or inspect zero-key sovereign mode"
            >
              <Key className="w-3.5 h-3.5 text-[#1d4ed8]" />
              <span className="hidden md:inline text-[#64748b]">KEY:</span>
              {hasByokKeys ? (
                <span className="text-[#006948] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
                  LIVE BYOK
                </span>
              ) : (
                <span className="text-[#00236f] font-semibold">SOVEREIGN</span>
              )}
            </button>
          )}

          {/* Quick Actuator Buttons */}
          {onOpenOnboarding && (
            <button
              onClick={onOpenOnboarding}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#f0f4ff] hover:bg-[#dce9ff] text-[#00236f] border border-[#bfdbfe] font-mono-code text-xs font-semibold rounded shadow-xs active:translate-y-0.5 transition-all"
              title="Re-open guided quickstart & onboarding calibration"
            >
              <Compass className="w-3.5 h-3.5 text-[#1d4ed8]" />
              <span className="hidden xl:inline">GUIDED TOUR</span>
            </button>
          )}

          <button
            onClick={onOpenNewTaskModal}
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-white hover:bg-[#f0f4ff] text-[#00236f] border border-[#cbd5e1] hover:border-[#1d4ed8] font-mono-code text-xs font-semibold rounded shadow-xs active:translate-y-0.5 transition-all"
            title="Inject a new task or eval into the workflow"
          >
            <Plus className="w-3.5 h-3.5 text-[#1d4ed8]" />
            <span className="hidden sm:inline">INJECT TASK</span>
          </button>

          <button
            onClick={onOpenFocusStudio}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1d4ed8] hover:bg-[#1e40af] text-white font-mono-code text-xs font-semibold rounded shadow-[0_2px_4px_rgba(29,78,216,0.25)] active:translate-y-0.5 transition-all"
            title="Launch deep focus Pomodoro studio"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>DEEP FOCUS</span>
          </button>

          {/* Executive Avatar Badge */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#00236f] text-white flex items-center justify-center font-display font-bold text-xs shadow-sm ring-2 ring-[#dce9ff] shrink-0" title="SkillsUp Workbench">
            SW
          </div>
        </div>
      </div>
    </header>
  );
};
