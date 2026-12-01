import React, { useState } from 'react';
import type { SyllabusDomain, Track } from '../types';
import { 
  ChevronDown, 
  ChevronRight, 
  CheckSquare, 
  Square, 
  Lightbulb, 
  Clock, 
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SyllabusTreeProps {
  domains: SyllabusDomain[];
  onToggleItem: (domainId: string, itemId: string) => void;
}

export const SyllabusTree: React.FC<SyllabusTreeProps> = ({ domains, onToggleItem }) => {
  const [activeTab, setActiveTab] = useState<Track>('AIGP');
  const [collapsedDomains, setCollapsedDomains] = useState<Record<string, boolean>>({});

  const toggleCollapse = (domainId: string) => {
    setCollapsedDomains((prev) => ({
      ...prev,
      [domainId]: !prev[domainId],
    }));
  };

  const currentDomains = domains.filter((d) => d.track === activeTab);

  const handleItemToggle = (domain: SyllabusDomain, itemId: string) => {
    const item = domain.items.find((i) => i.id === itemId);
    const willBeCompleted = !item?.completed;

    const otherItemsCompleted = domain.items
      .filter((i) => i.id !== itemId)
      .every((i) => i.completed);

    if (willBeCompleted && otherItemsCompleted) {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#1d4ed8', '#006948', '#fd651e'],
      });
    }

    onToggleItem(domain.id, itemId);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Track Selection Tabs & Header */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#00236f]" />
          <div>
            <h2 className="font-display text-base font-bold text-[#00236f] tracking-tight uppercase">
              NOTION-STYLE HIERARCHICAL SYLLABUS TREE
            </h2>
            <p className="text-xs text-[#64748b]">
              Interactive curriculum breakdown with real-time exam readiness recalculation.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 font-mono-code text-xs bg-[#f8f9ff] p-1 rounded-md border border-[#e2e8f0]">
          <button
            onClick={() => setActiveTab('AIGP')}
            className={`px-3 py-1.5 rounded transition-all font-semibold ${
              activeTab === 'AIGP'
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'text-[#64748b] hover:text-[#00236f]'
            }`}
          >
            IAPP AIGP (4 DOMAINS)
          </button>
          <button
            onClick={() => setActiveTab('CLAUDE')}
            className={`px-3 py-1.5 rounded transition-all font-semibold ${
              activeTab === 'CLAUDE'
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'text-[#64748b] hover:text-[#00236f]'
            }`}
          >
            CLAUDE ARCHITECT
          </button>
          <button
            onClick={() => setActiveTab('ADLC_HANDS_ON')}
            className={`px-3 py-1.5 rounded transition-all font-semibold ${
              activeTab === 'ADLC_HANDS_ON'
                ? 'bg-[#00236f] text-white shadow-xs'
                : 'text-[#64748b] hover:text-[#00236f]'
            }`}
          >
            GOVERNED ADLC
          </button>
        </div>
      </div>

      {/* Domain Trees Stack */}
      <div className="space-y-4">
        {currentDomains.map((domain) => {
          const completedCount = domain.items.filter((i) => i.completed).length;
          const totalCount = domain.items.length;
          const pct = Math.round((completedCount / totalCount) * 100);
          const isCollapsed = !!collapsedDomains[domain.id];

          return (
            <div
              key={domain.id}
              className="bg-white border border-[#e2e8f0] rounded-lg shadow-[0_1px_4px_rgba(11,28,48,0.03)] overflow-hidden transition-all"
            >
              {/* Domain Header Accordion */}
              <div
                onClick={() => toggleCollapse(domain.id)}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-[#f8f9ff] transition-colors border-b border-[#f1f5f9]"
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label={isCollapsed ? `Expand Domain ${domain.domainNumber}` : `Collapse Domain ${domain.domainNumber}`}
                    className="text-[#64748b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4ed8] rounded p-0.5"
                  >
                    {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </button>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-[10px] font-bold text-[#1d4ed8] uppercase bg-[#eff4ff] px-2 py-0.5 rounded">
                        DOMAIN {domain.domainNumber}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#00236f]">
                        {domain.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#64748b] mt-1">
                      Weight: {domain.weightPercentage}% of Examination Body of Knowledge
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:self-center font-mono-code text-xs">
                  <div className="flex flex-col items-end">
                    <span className="text-[#00236f] font-bold">{pct}% COMPLETE</span>
                    <span className="text-[#64748b] text-[10px]">
                      {completedCount} / {totalCount} TOPICS
                    </span>
                  </div>
                  <div className="w-24 bg-[#e2e8f0] h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#1d4ed8] h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Items List (Collapsible) */}
              {!isCollapsed && (
                <div className="p-4 sm:p-5 bg-[#fafbfe] space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {domain.items.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => handleItemToggle(domain, item.id)}
                        className={`p-3 rounded-md border transition-all cursor-pointer flex items-start gap-3 select-none ${
                          item.completed
                            ? 'bg-[#f0fdf4] border-[#bbf7d0] text-[#006948]'
                            : 'bg-white border-[#e2e8f0] hover:border-[#cbd5e1] text-[#0b1c30]'
                        }`}
                      >
                        <div className="mt-0.5 text-[#1d4ed8]">
                          {item.completed ? (
                            <CheckSquare className="w-4 h-4 text-[#006948]" />
                          ) : (
                            <Square className="w-4 h-4 text-[#94a3b8]" />
                          )}
                        </div>

                        <div className="flex flex-col gap-0.5 flex-1">
                          <span className={`text-xs font-semibold ${item.completed ? 'line-through text-[#64748b]' : 'text-[#00236f]'}`}>
                            {item.title}
                          </span>
                          <span className="text-[11px] text-[#64748b] leading-relaxed">
                            {item.summary}
                          </span>
                          <div className="flex items-center gap-2 font-mono-code text-[10px] text-[#94a3b8] mt-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.estimatedMinutes} min drill</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Senior Architect Callout Box */}
                  {domain.items.some((i) => i.keyExamTips && i.keyExamTips.length > 0) && (
                    <div className="mt-4 p-3.5 bg-[#eff4ff] border border-[#dce9ff] rounded-md flex items-start gap-3">
                      <Lightbulb className="w-4 h-4 text-[#1d4ed8] shrink-0 mt-0.5" />
                      <div className="flex flex-col gap-0.5 text-xs">
                        <span className="font-mono-code text-[10px] font-bold text-[#1d4ed8] uppercase">
                          SENIOR ARCHITECT &amp; EXAM INSIGHT:
                        </span>
                        <p className="text-[#1e3a8a] leading-relaxed">
                          {domain.items.find((i) => i.keyExamTips && i.keyExamTips.length > 0)?.keyExamTips?.[0]}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
