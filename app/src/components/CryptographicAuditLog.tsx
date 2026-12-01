import React from 'react';
import type { AuditLogEntry } from '../types';
import { Terminal, Hash } from 'lucide-react';

interface CryptographicAuditLogProps {
  entries: AuditLogEntry[];
}

export const CryptographicAuditLog: React.FC<CryptographicAuditLogProps> = ({ entries }) => {
  return (
    <div className="w-full bg-[#0b1c30] text-[#eaf1ff] rounded-lg shadow-md overflow-hidden flex flex-col font-mono-code text-[11px] border border-[#1e293b]">
      {/* Terminal Header Bar */}
      <div className="bg-[#0f172a] px-4 py-2 flex items-center justify-between border-b border-[#1e293b] text-[#94a3b8]">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span className="font-bold tracking-wider text-white uppercase text-xs">
            CRYPTOGRAPHIC AUDIT FLIGHT LOG // IMMUTABLE SHA-256 LEDGER
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[#4ade80]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse"></span>
            <span className="font-semibold text-[10px]">LEDGER_SYNC: OK</span>
          </div>
          <span className="text-[#64748b] text-[10px] hidden sm:inline">IMMUTABLE BLOCK #884,912-E</span>
        </div>
      </div>

      {/* Terminal Log Stream Buffer */}
      <div className="p-4 space-y-2 max-h-56 overflow-y-auto">
        {entries.slice(0, 8).map((entry) => (
          <div
            key={entry.id}
            className="flex flex-wrap items-baseline justify-between gap-2 p-1.5 rounded hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-[#38bdf8]"
          >
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[#38bdf8] font-bold">[{entry.timestamp}]</span>
              <span className="text-[#94a3b8] flex items-center gap-0.5 text-[10px]">
                <Hash className="w-3 h-3 text-[#64748b]" />
                {entry.hash.substring(0, 16)}...
              </span>
              <span className="text-white font-semibold">
                {entry.action}
              </span>
              <span className="text-[#cbd5e1] text-[10px]">
                — {entry.metric} | {entry.complianceTag}
              </span>
            </div>

            <span className="text-[#4ade80] font-bold text-[10px] bg-[#4ade80]/10 px-1.5 py-0.2 rounded">
              {entry.status}
            </span>
          </div>
        ))}

        {/* Active Stream Cursor */}
        <div className="flex items-center gap-2 pt-1 text-[#38bdf8]">
          <span className="text-[#4ade80] font-bold">[REAL-TIME]</span>
          <span className="text-white font-semibold">STREAM_ACTIVE &gt;</span>
          <span className="inline-block w-2 h-4 bg-[#38bdf8] animate-pulse"></span>
        </div>
      </div>
    </div>
  );
};
