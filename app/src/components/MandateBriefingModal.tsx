import React from 'react';
import { X, Calendar, Mail, FileText, ArrowUpRight, ShieldCheck } from 'lucide-react';

interface MandateBriefingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MandateBriefingModal: React.FC<MandateBriefingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white border border-[#e2e8f0] rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="h-14 px-6 border-b border-[#e2e8f0] bg-[#f8f9ff] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-[#00236f] rounded-none"></span>
            <h3 className="font-display text-sm font-bold text-[#00236f] uppercase tracking-wider">
              BOOK EXECUTIVE MANDATE BRIEFING
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#64748b] hover:text-[#00236f] hover:bg-[#e2e8f0] rounded"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 text-xs text-[#334155]">
          <div className="bg-[#f0fdf4] border border-[#bbf7d0] p-3.5 rounded-lg flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#006948] shrink-0 mt-0.5" />
            <div>
              <span className="font-mono-code text-[11px] font-bold text-[#006948] uppercase block">
                DIRECT COMEX ADVISORY &amp; GOVERNANCE ENGAGEMENTS
              </span>
              <p className="text-[11px] text-[#166534] mt-0.5 leading-relaxed">
                Available for Tier-1 advisory mandates in Paris (1,200 €/day) and Geneva (1,350–1,600 CHF/day) covering IAS 38 CapEx FinOps, DORA Art. 28 exit strategies, and Governed ADLC architecture.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* 1. Direct Email Briefing */}
            <a
              href="mailto:advisory@skillsup-workbench.org?subject=Executive%20Mandate%20Briefing%20Inquiry%20-%20Governed%20AI%20Delivery%20Lead"
              className="flex items-center justify-between p-3.5 rounded-lg border border-[#e2e8f0] hover:border-[#1d4ed8] hover:bg-[#f8f9ff] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#e0e7ff] text-[#1d4ed8] flex items-center justify-center font-bold">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#00236f] text-xs">Direct Executive Advisory Contact</div>
                  <div className="font-mono-code text-[10px] text-[#64748b]">advisory@skillsup-workbench.org</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-[#1d4ed8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* 2. AI Governance Blueprint */}
            <a
              href="https://github.com/aroucadi/skillsup-workbench"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-lg border border-[#e2e8f0] hover:border-[#006948] hover:bg-[#f0fdf4]/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#dcfce7] text-[#006948] flex items-center justify-center font-bold">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#00236f] text-xs">AI Governance Blueprint Repository</div>
                  <div className="font-mono-code text-[10px] text-[#64748b]">Open-Source Specification // FinOps, DORA, Architecture</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-[#006948] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* 3. Schedule Diagnostic Video Call */}
            <a
              href="https://calendar.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-lg border border-[#e2e8f0] hover:border-[#fd651e] hover:bg-[#fff7ed]/50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-[#ffedd5] text-[#ea580c] flex items-center justify-center font-bold">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#00236f] text-xs">Schedule 30-Min Mandate Diagnostic</div>
                  <div className="font-mono-code text-[10px] text-[#64748b]">C-Suite Confidential Briefing</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-[#ea580c] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#f8f9ff] border-t border-[#e2e8f0] flex items-center justify-between">
          <span className="font-mono-code text-[10px] text-[#64748b]">RATE FLOOR: 1,200 €/DAY // PARIS &amp; GENEVA</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-white border border-[#cbd5e1] text-[#00236f] font-mono-code text-xs font-semibold rounded hover:bg-[#f1f5f9]"
          >
            DISMISS
          </button>
        </div>
      </div>
    </div>
  );
};
