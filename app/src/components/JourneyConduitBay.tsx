import React, { useState } from 'react';
import type { KanbanTask, TaskStatus } from '../types';
import { 
  CheckCircle2, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Cpu, 
  TrendingUp, 
  Briefcase,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { EmptyState } from './EmptyState';

interface JourneyConduitBayProps {
  tasks: KanbanTask[];
  onUpdateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  onOpenTaskModal: () => void;
}

export const JourneyConduitBay: React.FC<JourneyConduitBayProps> = ({
  tasks,
  onUpdateTaskStatus,
  onOpenTaskModal,
}) => {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);

  const stages = [
    {
      index: 0,
      code: 'STAGE_01',
      title: 'Discovery & Governance',
      track: 'AIGP' as const,
      subtitle: 'EU AI Act & NIST RMF Triage',
      desc: 'EU AI Act Annex III High-Risk Triage, NIST AI RMF 1.0, and ISO 42001 systemic verification matrix.',
      hours: '34.0h',
      status: 'VERIFIED 100%',
      accent: '#006948',
      icon: ShieldCheck,
      details: [
        { label: 'ANNEX III CLASSIFIER', val: 'EXEMPT [NON-HIGH RISK]' },
        { label: 'NIST AI RMF PROFILE', val: 'TIER 4 GOVERNANCE READY' },
        { label: 'CERTIFICATION TARGET', val: 'IAPP AIGP (FEB 2027)' },
      ],
    },
    {
      index: 1,
      code: 'STAGE_02',
      title: 'Architectural Synthesis',
      track: 'CLAUDE' as const,
      subtitle: 'Multi-Agent Swarms & MCP',
      desc: 'Anthropic MCP Tool Calling specs, LangGraph Multi-Agent Swarms orchestration & vector context compaction.',
      hours: '48.5h',
      status: 'ACTIVE ENGAGEMENT',
      accent: '#1d4ed8',
      icon: Cpu,
      details: [
        { label: 'MCP PROTOCOL', val: 'JSON-RPC 2.0 OVER STDIO/SSE' },
        { label: 'SWARM CONTEXT DEPTH', val: '128K TOK COMPACTED' },
        { label: 'CERTIFICATION TARGET', val: 'CLAUDE CCAR-P (MAR 2027)' },
      ],
    },
    {
      index: 2,
      code: 'STAGE_03',
      title: 'Governed ADLC Evals',
      track: 'ADLC_HANDS_ON' as const,
      subtitle: 'IAS 38 CapEx & DORA Art. 28',
      desc: 'Promptfoo automated eval matrix (99.8% pass rate), ADR-001/002/003, IAS 38 CapEx, DORA Art. 28 exit.',
      hours: '42.0h',
      status: 'BENCHMARKING',
      accent: '#fd651e',
      icon: TrendingUp,
      details: [
        { label: 'EVAL PASS RATE', val: '99.8% AUTOMATED HARNESS' },
        { label: 'CAPEX CAPITALIZATION', val: 'IAS 38 §57 (+€202K EBITDA)' },
        { label: 'FAILOVER CLAUSE', val: 'DORA ART. 28 MULTI-MODEL' },
      ],
    },
    {
      index: 3,
      code: 'STAGE_04',
      title: 'Commercial Activation',
      track: 'COMMERCIAL' as const,
      subtitle: 'Paris & Geneva 1,200 €/day',
      desc: 'Top 10 Paris & Geneva executive brokers pipeline, 1,200 €/day floor threshold, C-Suite pitch decks.',
      hours: '21.0h',
      status: 'BOARD READY',
      accent: '#00236f',
      icon: Briefcase,
      details: [
        { label: 'RATE FLOOR ENFORCED', val: '1,200 €/DAY STRICT' },
        { label: 'TIER-1 BROKER RADAR', val: '8/10 BROKERS ENGAGED' },
        { label: 'C-SUITE PITCH DECK', val: 'DORA + IAS 38 READY' },
      ],
    },
  ];

  const currentStage = stages[selectedStageIndex];
  const stageTasks = tasks.filter((t) => t.track === currentStage.track);

  const getNextStatus = (current: TaskStatus): TaskStatus | null => {
    if (current === 'backlog') return 'in_progress';
    if (current === 'in_progress') return 'practice';
    if (current === 'practice') return 'done';
    return null;
  };

  const handleAdvanceStatus = (taskId: string, current: TaskStatus) => {
    const next = getNextStatus(current);
    if (next) {
      if (next === 'done') {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#1d4ed8', '#006948', '#fd651e'],
        });
      }
      onUpdateTaskStatus(taskId, next);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* 1. Kinetic Continuous Transformation Stream (Interactive Stages) */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-5 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col gap-4">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 bg-[#1d4ed8] rounded-xs"></div>
            <div>
              <h2 className="font-display text-base font-bold text-[#00236f] tracking-tight uppercase">
                KINETIC ARCHITECTURE TRANSFORMATION STREAM
              </h2>
              <p className="text-xs text-[#64748b]">
                Click any stage to filter and inspect the live execution matrix and wire contracts.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono-code text-[10px]">
            <span className="px-2.5 py-1 bg-[#f0f4ff] text-[#00236f] rounded border border-[#dce9ff] font-semibold">
              FLOW: DUAL-FEED SYNCHRONOUS
            </span>
            <span className="px-2.5 py-1 bg-[#f0fdf4] text-[#006948] rounded border border-[#bbf7d0] font-semibold">
              STAGE {currentStage.index + 1} OF 4 ACTIVE
            </span>
          </div>
        </div>

        {/* 4 Continuous Stage Trays with Animated Vector Bus */}
        <div className="relative">
          {/* Vector Track Backbone */}
          <div className="hidden xl:block absolute top-[52px] left-12 right-12 pointer-events-none z-0">
            <svg className="w-full h-4 text-[#cbd5e1]" fill="none" preserveAspectRatio="none" viewBox="0 0 1000 16">
              <line x1="0" y1="8" x2="1000" y2="8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="0" y1="8" x2={selectedStageIndex >= 1 ? (selectedStageIndex >= 2 ? (selectedStageIndex >= 3 ? 1000 : 750) : 500) : 250} y2="8" stroke="#1d4ed8" strokeWidth="2.5" />
              <circle cx="125" cy="8" r="5" fill="#006948" />
              <circle cx="375" cy="8" r="5" fill={selectedStageIndex >= 1 ? '#1d4ed8' : '#cbd5e1'} />
              <circle cx="625" cy="8" r="5" fill={selectedStageIndex >= 2 ? '#fd651e' : '#cbd5e1'} />
              <circle cx="875" cy="8" r="5" fill={selectedStageIndex >= 3 ? '#00236f' : '#cbd5e1'} />
            </svg>
          </div>

          {/* Stages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 relative z-10">
            {stages.map((stg) => {
              const Icon = stg.icon;
              const isSelected = selectedStageIndex === stg.index;
              const stgTasks = tasks.filter((t) => t.track === stg.track);
              const doneCount = stgTasks.filter((t) => t.status === 'done').length;

              return (
                <button
                  key={stg.code}
                  onClick={() => setSelectedStageIndex(stg.index)}
                  className={`p-4 rounded-lg border text-left transition-all relative flex flex-col justify-between gap-3 group ${
                    isSelected
                      ? 'bg-white border-[#1d4ed8] shadow-[0_4px_12px_rgba(29,78,216,0.1)] ring-2 ring-[#1d4ed8]/20'
                      : 'bg-[#f8f9ff] border-[#e2e8f0] hover:border-[#cbd5e1] hover:bg-white'
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between font-mono-code text-[10px]">
                      <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                        isSelected ? 'bg-[#00236f] text-white' : 'bg-[#e2e8f0] text-[#475569]'
                      }`}>
                        {stg.code}
                      </span>
                      <span className={`font-semibold ${
                        stg.index === 0 ? 'text-[#006948]' : stg.index === 1 ? 'text-[#1d4ed8]' : stg.index === 2 ? 'text-[#fd651e]' : 'text-[#00236f]'
                      }`}>
                        {stg.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <div className={`p-1.5 rounded ${isSelected ? 'bg-[#1d4ed8] text-white' : 'bg-[#e2e8f0] text-[#00236f]'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#00236f] leading-snug">
                          {stg.title}
                        </h3>
                        <p className="text-[11px] text-[#64748b]">{stg.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                      {stg.desc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#f1f5f9] flex items-center justify-between font-mono-code text-[10px]">
                    <span className="text-[#64748b]">PROGRESS: {doneCount}/{stgTasks.length} Done</span>
                    <span className="font-bold text-[#00236f]">{stg.hours}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recursive Feedback Loop Bar */}
        <div className="p-3 bg-[#f0f4ff] rounded-md border border-[#dce9ff] flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-[#00236f] font-bold uppercase tracking-wide">RECURSIVE FEEDBACK LOOP:</span>
            <span className="text-[#1d4ed8] font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1d4ed8] animate-ping"></span>
              Promptfoo Regression Harness → LangGraph Checkpoint Store Sync
            </span>
          </div>
          <div className="flex items-center gap-2 text-[#64748b]">
            <span>CYCLE LATENCY:</span>
            <span className="font-bold text-[#006948]">18.4ms NOMINAL</span>
          </div>
        </div>
      </div>

      {/* 2. Focused Stage Inspection & Interactive Work Items */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-5 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col gap-4">
        {/* Inspection Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f1f5f9]">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-xs font-bold text-[#1d4ed8] uppercase">
                {currentStage.code} WORKBENCH INSPECTION
              </span>
              <span className="text-[#cbd5e1]">/</span>
              <span className="font-display text-sm font-bold text-[#00236f]">
                {currentStage.title}
              </span>
            </div>
            <p className="text-xs text-[#64748b] mt-0.5">
              {stageTasks.length} active delivery items tracked in this stage. Advance status with 1 click.
            </p>
          </div>

          <button
            onClick={onOpenTaskModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00236f] hover:bg-[#1d4ed8] text-white font-mono-code text-xs font-semibold rounded shadow-xs active:translate-y-0.5 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>ADD WORK ITEM</span>
          </button>
        </div>

        {/* Stage Governance & Architecture Specs Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {currentStage.details.map((det) => (
            <div key={det.label} className="p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md flex flex-col gap-1">
              <span className="font-mono-code text-[10px] text-[#64748b] uppercase tracking-wider">{det.label}</span>
              <span className="font-mono-code text-xs font-bold text-[#00236f]">{det.val}</span>
            </div>
          ))}
        </div>

        {/* Task Items Table / Cards */}
        <div className="space-y-2">
          {stageTasks.length === 0 ? (
            <EmptyState
              title="No deliverables currently tracked in this stage"
              description="This delivery stage has no active tasks. Click below to inject a deliverable or study topic."
              primaryCtaText="+ Inject Deliverable"
              onPrimaryCta={onOpenTaskModal}
            />
          ) : (
            stageTasks.map((task) => {
              const nextStatus = getNextStatus(task.status);

              return (
                <div
                  key={task.id}
                  className="p-3.5 bg-[#f8f9ff] hover:bg-white border border-[#e2e8f0] hover:border-[#1d4ed8]/40 rounded-md transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                >
                  <div className="flex items-start gap-3 flex-1">
                    <div className="mt-0.5">
                      {task.status === 'done' ? (
                        <CheckCircle2 className="w-5 h-5 text-[#006948]" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-[#94a3b8] flex items-center justify-center font-mono-code text-[9px] text-[#64748b]">
                          {task.completedHours}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-sm font-semibold text-[#00236f] group-hover:text-[#1d4ed8] transition-colors">
                          {task.title}
                        </span>
                        <span className={`font-mono-code text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                          task.priority === 'CRITICAL'
                            ? 'bg-[#fef2f2] text-[#b12408] border border-[#fecaca]'
                            : task.priority === 'HIGH'
                            ? 'bg-[#fffbeb] text-[#b45309] border border-[#fde68a]'
                            : 'bg-[#f1f5f9] text-[#475569]'
                        }`}>
                          {task.priority}
                        </span>
                        <span className="font-mono-code text-[10px] bg-white border border-[#e2e8f0] px-1.5 py-0.5 rounded text-[#64748b]">
                          {task.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>

                      <p className="text-xs text-[#475569] leading-relaxed">
                        {task.keyTakeaway}
                      </p>

                      <div className="flex items-center gap-3 font-mono-code text-[10px] text-[#64748b] pt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#94a3b8]" />
                          {task.completedHours}h / {task.estimatedHours}h
                        </span>
                        {task.tags && task.tags.length > 0 && (
                          <span className="text-[#006948] bg-[#f0fdf4] px-1.5 py-0.2 rounded font-medium">
                            TAGS: {task.tags.join(', ')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Advance Button */}
                  {nextStatus && (
                    <button
                      onClick={() => handleAdvanceStatus(task.id, task.status)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-[#1d4ed8] text-[#00236f] hover:text-white border border-[#cbd5e1] hover:border-[#1d4ed8] font-mono-code text-xs font-semibold rounded shadow-xs transition-all active:translate-y-0.5 whitespace-nowrap self-end sm:self-center"
                    >
                      <span>ADVANCE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {task.status === 'done' && (
                    <span className="font-mono-code text-xs font-bold text-[#006948] bg-[#f0fdf4] px-3 py-1.5 rounded border border-[#bbf7d0] self-end sm:self-center">
                      MASTERED
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
