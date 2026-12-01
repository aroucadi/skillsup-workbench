import React from 'react';
import type { Milestone } from '../types';
import { ShieldCheck, Activity, Gauge, Cpu, Radio } from 'lucide-react';

interface MasterTelemetryRibbonProps {
  milestones: Milestone[];
  activeFilter?: string;
  onSelectFilter?: (filter: string) => void;
}

export const MasterTelemetryRibbon: React.FC<MasterTelemetryRibbonProps> = ({
  milestones,
  activeFilter = 'ALL',
  onSelectFilter,
}) => {
  const filters = ['ALL', 'GOVERNANCE', 'CLAUDE ARCH', 'CODE EVALS', 'COMMERCIAL GTM'];

  return (
    <div className="w-full flex flex-col gap-3">
      {/* 1. Golden Triad Certification Progress Bars */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-3 sm:p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#00236f] rounded-none"></span>
            <span className="font-mono-code text-[11px] font-bold text-[#00236f] uppercase tracking-wider">
              GOLDEN TRIAD CERTIFICATION HORIZON // 2026-2027
            </span>
          </div>
          <span className="font-mono-code text-[10px] text-[#64748b]">
            4 MILESTONES TRACKED // 145.0H ACCUMULATED
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {milestones.map((m) => {
            const pct = Math.min(100, Math.round((m.completedHours / m.totalHours) * 100));
            return (
              <div
                key={m.id}
                className="bg-[#f8f9ff] border border-[#e2e8f0] rounded-md p-3 flex flex-col justify-between gap-2 shadow-2xs hover:border-[#cbd5e1] transition-all"
              >
                <div className="flex items-center justify-between font-mono-code text-[11px]">
                  <span className="font-bold text-[#00236f] truncate">{m.name}</span>
                  <span className="font-bold text-[#1d4ed8]">{pct}%</span>
                </div>

                <div className="w-full bg-[#e2e8f0] h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-[#1d4ed8] to-[#2563eb] rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
                  <span>{m.completedHours}h / {m.totalHours}h</span>
                  <span className="text-[#006948] font-semibold">{m.targetDate}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Top Precision Metrology Telemetry Strip (from Atelier reference) */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-3 sm:p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col gap-3">
        {/* Registration Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-2 font-mono-code text-[11px] text-[#00236f] font-bold tracking-wide">
            <span className="w-2 h-2 bg-[#1d4ed8]"></span>
            <span>ATELIER BENCHMARK // REAL-TIME CALIBRATION</span>
            <span className="text-[#cbd5e1]">/</span>
            <span className="text-[#64748b] font-normal">REF: DAG-7749-C</span>
            <span className="text-[#cbd5e1]">/</span>
            <span className="text-[#006948] font-medium">TOLERANCE: ±0.005mm</span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 font-mono-code text-[10px]">
            <span className="text-[#64748b] uppercase mr-1 hidden sm:inline">Inspect:</span>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => onSelectFilter && onSelectFilter(f)}
                className={`px-2 py-0.5 rounded transition-all ${
                  activeFilter === f
                    ? 'bg-[#00236f] text-white font-semibold shadow-xs'
                    : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0] hover:text-[#00236f]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* 5 High-Density Metrology Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Metric 1: Swarm Pass Rate */}
          <div className="p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md flex flex-col justify-between shadow-2xs">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
              <span className="uppercase flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#006948]" />
                Swarm Pass Rate
              </span>
              <span className="text-[#006948] font-bold">NOMINAL</span>
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display text-xl font-bold text-[#00236f]">99.8%</span>
              <span className="font-mono-code text-[10px] text-[#64748b]">σ=0.008</span>
            </div>
            <div className="w-full h-4 mt-1.5">
              <svg className="w-full h-full text-[#1d4ed8]" preserveAspectRatio="none" viewBox="0 0 120 20">
                <path d="M0 16 L20 15 L40 12 L60 14 L80 8 L100 9 L120 4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                <circle cx="120" cy="4" r="2.5" className="fill-[#fd651e]" />
              </svg>
            </div>
          </div>

          {/* Metric 2: Token Velocity */}
          <div className="p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md flex flex-col justify-between shadow-2xs">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
              <span className="uppercase flex items-center gap-1">
                <Activity className="w-3 h-3 text-[#fd651e]" />
                Token Velocity
              </span>
              <span className="text-[#fd651e] font-semibold">1.4k tok/s</span>
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display text-xl font-bold text-[#0b1c30]">412.8k</span>
              <span className="font-mono-code text-[10px] text-[#64748b]">/ 600k Max</span>
            </div>
            <div className="w-full grid grid-cols-6 gap-0.5 mt-2 h-1.5 bg-[#e2e8f0] rounded-xs p-0.5">
              <div className="bg-[#fd651e] rounded-xs"></div>
              <div className="bg-[#fd651e] rounded-xs"></div>
              <div className="bg-[#fd651e] rounded-xs"></div>
              <div className="bg-[#fd651e] rounded-xs"></div>
              <div className="bg-[#fd651e]/40 rounded-xs"></div>
              <div className="bg-transparent rounded-xs"></div>
            </div>
          </div>

          {/* Metric 3: Epistemic Honesty Index */}
          <div className="p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md flex flex-col justify-between shadow-2xs">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
              <span className="uppercase flex items-center gap-1">
                <Gauge className="w-3 h-3 text-[#006948]" />
                Epistemic Index
              </span>
              <span className="text-[#006948] font-bold">[P=0.992]</span>
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display text-xl font-bold text-[#006948]">98.7%</span>
              <span className="font-mono-code text-[10px] text-[#64748b]">-0.04% drift</span>
            </div>
            <div className="w-full bg-[#e2e8f0] h-1.5 mt-2 rounded-full overflow-hidden">
              <div className="bg-[#006948] h-full rounded-full" style={{ width: '98.7%' }}></div>
            </div>
          </div>

          {/* Metric 4: Step Latency */}
          <div className="p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md flex flex-col justify-between shadow-2xs">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
              <span className="uppercase flex items-center gap-1">
                <Cpu className="w-3 h-3 text-[#1d4ed8]" />
                Step Latency
              </span>
              <span className="text-[#00236f] bg-[#e5eeff] px-1 py-0.2 rounded font-semibold text-[9px]">LOCKED</span>
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display text-xl font-bold text-[#0b1c30]">
                214 <span className="font-mono-code text-xs font-normal text-[#64748b]">ms</span>
              </span>
              <span className="font-mono-code text-[10px] text-[#64748b]">P99: 395ms</span>
            </div>
            <div className="flex items-center gap-1 mt-2 font-mono-code text-[9px] text-[#64748b]">
              <span className="h-1.5 w-1.5 bg-[#1d4ed8] rounded-full"></span>
              <span>PLL Jitter: ±0.12ms</span>
            </div>
          </div>

          {/* Metric 5: Downlink Saturation */}
          <div className="p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md flex flex-col justify-between shadow-2xs">
            <div className="flex items-center justify-between font-mono-code text-[10px] text-[#64748b]">
              <span className="uppercase flex items-center gap-1">
                <Radio className="w-3 h-3 text-[#1d4ed8]" />
                Downlink Bus
              </span>
              <span className="flex items-center gap-1 text-[#1d4ed8] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1d4ed8] animate-ping"></span>
                ACTIVE
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-display text-xl font-bold text-[#0b1c30]">
                42.8 <span className="font-mono-code text-xs font-normal text-[#64748b]">GB/s</span>
              </span>
              <span className="font-mono-code text-[10px] text-[#1d4ed8] font-bold">PCIE-5</span>
            </div>
            <div className="w-full bg-[#e2e8f0] h-1.5 mt-2 rounded-full overflow-hidden">
              <div className="bg-[#1d4ed8] h-full rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
