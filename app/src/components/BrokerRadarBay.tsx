import React, { useState, useEffect } from 'react';
import type { BrokerMandate } from '../types';
import { 
  Building2, 
  MapPin, 
  Calculator,
  MessageSquare
} from 'lucide-react';
import { trackEvent } from '../utils/telemetry';

interface BrokerRadarBayProps {
  brokers: BrokerMandate[];
}

export const BrokerRadarBay: React.FC<BrokerRadarBayProps> = ({ brokers }) => {
  const [selectedHub, setSelectedHub] = useState<'ALL' | 'Paris' | 'Geneva'>('ALL');
  const [monthlySpend, setMonthlySpend] = useState<number>(35000); // 35k€/month team spend
  const [activeObjectionIndex, setActiveObjectionIndex] = useState<number>(0);

  useEffect(() => {
    trackEvent('onboarding_step_completed', {
      step_name: 'broker_radar_bay',
      selected_hub: selectedHub,
    });
  }, [selectedHub]);

  const filteredBrokers = brokers.filter((b) => {
    if (selectedHub === 'ALL') return true;
    return b.city === selectedHub;
  });

  const annualSpend = monthlySpend * 12;
  const opexHitYear1 = annualSpend;
  const capexAmortizationYear1 = annualSpend / 3;
  const ebitdaUplift = opexHitYear1 - capexAmortizationYear1;

  const csuiteObjections = [
    {
      role: 'CFO / Audit Committee',
      question: 'How do you justify a 1,200 €/day floor when generalist developers charge 700 €/day?',
      answer: 'Generalist code builds technical debt that accountants must write off as uncapitalizable OpEx. Governed AI delivery enforces IAS 38 §57 capitalization criteria from day one—providing automated audit trails, deterministic evals, and multi-model exit clauses that directly protect enterprise valuation and add over €200k in EBITDA uplift.',
      metric: '+€202K yr-1 EBITDA Protection',
    },
    {
      role: 'Chief Data Officer / Lead AI',
      question: 'Why not use pure proprietary APIs without an abstraction layer or multi-agent governance?',
      answer: 'DORA Article 28 requires regulated European financial entities to establish a testable, audited exit strategy from third-party ICT service providers. Hardcoding proprietary models creates unacceptable concentration risk and regulatory fines. Our ADLC framework guarantees hot-swappable model redundancy within 15 minutes.',
      metric: 'DORA Art. 28 Compliant',
    },
    {
      role: 'Head of Operational Risk & Compliance',
      question: 'How does your blueprint prevent EU AI Act Annex III high-risk compliance penalties?',
      answer: 'We incorporate automated Annex III high-risk classification triage into the pre-commit CI/CD eval pipeline. Every generative artifact is cryptographically hashed with NIST AI RMF profiles, client-side PII filtering, and human-in-the-loop audit gates before deployment.',
      metric: 'Zero Critical Compliance CVEs',
    },
  ];

  return (
    <div className="w-full flex flex-col gap-4">
      {/* 1. Header & Rate Floor Mandate */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-5 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00236f] text-white rounded">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold text-[#00236f] tracking-tight">
                  COMMERCIAL GTM TERMINAL // BROKERAGE RADAR
                </h2>
                <span className="font-mono-code text-[10px] text-[#006948] bg-[#f0fdf4] px-2 py-0.5 rounded border border-[#bbf7d0] font-bold">
                  1,200 €/DAY FLOOR ENFORCED
                </span>
              </div>
              <p className="text-xs text-[#64748b]">
                Grounded in audited career strategy: Top 10 Paris CAC40 &amp; Geneva Private Wealth broker pipelines.
              </p>
            </div>
          </div>

          {/* Hub Selector Pills */}
          <div className="flex items-center gap-1 font-mono-code text-xs">
            <button
              onClick={() => setSelectedHub('ALL')}
              className={`px-3 py-1 rounded transition-all ${
                selectedHub === 'ALL'
                  ? 'bg-[#00236f] text-white font-bold shadow-xs'
                  : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
              }`}
            >
              ALL HUBS ({brokers.length})
            </button>
            <button
              onClick={() => setSelectedHub('Paris')}
              className={`px-3 py-1 rounded transition-all ${
                selectedHub === 'Paris'
                  ? 'bg-[#00236f] text-white font-bold shadow-xs'
                  : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
              }`}
            >
              PARIS CAC40 (5)
            </button>
            <button
              onClick={() => setSelectedHub('Geneva')}
              className={`px-3 py-1 rounded transition-all ${
                selectedHub === 'Geneva'
                  ? 'bg-[#00236f] text-white font-bold shadow-xs'
                  : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
              }`}
            >
              GENEVA WEALTH (5)
            </button>
          </div>
        </div>

        {/* Brokerage Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3 pt-1">
          {filteredBrokers.map((b) => (
            <div
              key={b.id}
              className="p-3.5 bg-[#f8f9ff] hover:bg-white border border-[#e2e8f0] hover:border-[#1d4ed8] rounded-md transition-all shadow-2xs flex flex-col justify-between gap-3 group"
            >
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between font-mono-code text-[10px]">
                  <span className="flex items-center gap-1 text-[#64748b]">
                    <MapPin className="w-3 h-3 text-[#1d4ed8]" />
                    {b.city.toUpperCase()}
                  </span>
                  <span className="px-1.5 py-0.2 rounded font-bold uppercase bg-[#eff4ff] text-[#1d4ed8]">
                    {b.statusBadge}
                  </span>
                </div>

                <h3 className="font-display text-sm font-bold text-[#00236f] group-hover:text-[#1d4ed8] transition-colors">
                  {b.broker}
                </h3>
                <span className="font-mono-code text-[10px] text-[#64748b] truncate">
                  {b.role}
                </span>

                <p className="text-xs text-[#475569] leading-relaxed line-clamp-2 mt-1">
                  {b.notes}
                </p>
              </div>

              <div className="pt-2 border-t border-[#f1f5f9] flex items-center justify-between font-mono-code text-[11px]">
                <span className="text-[#006948] font-bold">{b.rateAnchor}</span>
                <span className="text-[#64748b] text-[10px] bg-white border border-[#e2e8f0] px-1.5 py-0.5 rounded">
                  {b.stage.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Interactive IAS 38 CapEx Amortization Simulator & C-Suite Soundboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* IAS 38 Financial Simulator (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-5 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9]">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-[#006948]" />
                <h3 className="font-display text-sm font-bold text-[#00236f]">
                  IAS 38 CAPEX AMORTIZATION // CFO EBITDA SIMULATOR
                </h3>
              </div>
              <span className="font-mono-code text-[10px] text-[#006948] bg-[#f0fdf4] px-2 py-0.5 rounded border border-[#bbf7d0] font-bold">
                IAS 38 §57 QUALIFIED
              </span>
            </div>

            <p className="text-xs text-[#64748b] mt-1.5 leading-relaxed">
              Demonstrates to enterprise CFOs how governed AI delivery enables intangible asset capitalization rather than suffering an immediate 100% OpEx P&amp;L hit.
            </p>

            {/* Slider */}
            <div className="space-y-2 mt-4 p-3.5 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md">
              <div className="flex justify-between font-mono-code text-xs">
                <span className="text-[#64748b]">Monthly AI Engineering Spend:</span>
                <span className="font-bold text-[#00236f]">{monthlySpend.toLocaleString()} € / month</span>
              </div>
              <input
                type="range"
                min="10000"
                max="100000"
                step="5000"
                value={monthlySpend}
                onChange={(e) => setMonthlySpend(parseInt(e.target.value))}
                className="w-full accent-[#006948] cursor-pointer h-2 bg-[#e2e8f0] rounded-lg"
              />
              <div className="flex justify-between font-mono-code text-[10px] text-[#64748b]">
                <span>10,000 € (Pilot Swarm)</span>
                <span>50,000 € (Delivery Pod)</span>
                <span>100,000 € (Transformation Scale)</span>
              </div>
            </div>

            {/* Financial Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3">
              <div className="p-3 bg-white border border-[#e2e8f0] rounded-md flex flex-col gap-1">
                <span className="font-mono-code text-[10px] text-[#64748b] uppercase">Annual Development Spend</span>
                <span className="font-display text-lg font-bold text-[#0b1c30]">
                  {annualSpend.toLocaleString()} €
                </span>
                <span className="text-[10px] text-[#94a3b8]">Gross Total Outlay</span>
              </div>

              <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-md flex flex-col gap-1">
                <span className="font-mono-code text-[10px] text-[#b12408] uppercase">Ungoverned OpEx P&amp;L Hit</span>
                <span className="font-display text-lg font-bold text-[#b12408]">
                  -{opexHitYear1.toLocaleString()} €
                </span>
                <span className="text-[10px] text-[#b12408]/70">100% Write-off Year 1</span>
              </div>

              <div className="p-3 bg-[#f0fdf4] border border-[#bbf7d0] rounded-md flex flex-col gap-1">
                <span className="font-mono-code text-[10px] text-[#006948] uppercase font-bold">Year 1 EBITDA Uplift</span>
                <span className="font-display text-lg font-bold text-[#006948]">
                  +{ebitdaUplift.toLocaleString()} €
                </span>
                <span className="text-[10px] text-[#006948]/70">3-Yr Capitalized Amortization</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-[#f0f4ff] rounded border border-[#dce9ff] text-xs text-[#00236f] flex items-center justify-between font-mono-code">
            <span>CFO VALUE PROPOSITION:</span>
            <span className="font-bold">EBITDA EXPANSION VIA AUDITED IAS 38 DELIVERABLES</span>
          </div>
        </div>

        {/* C-Suite Objection Soundboard (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-5 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9]">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#1d4ed8]" />
                <h3 className="font-display text-sm font-bold text-[#00236f]">
                  C-SUITE OBJECTION SOUNDBOARD
                </h3>
              </div>
              <span className="font-mono-code text-[10px] text-[#1d4ed8] font-bold">
                AUDITED RESPONSES
              </span>
            </div>

            <p className="text-xs text-[#64748b] mt-1.5">
              Tested positioning arguments for high-ticket advisory pitches.
            </p>

            {/* Objection Tabs */}
            <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1">
              {csuiteObjections.map((obj, i) => (
                <button
                  key={obj.role}
                  onClick={() => setActiveObjectionIndex(i)}
                  className={`px-2.5 py-1 rounded text-xs font-mono-code font-semibold whitespace-nowrap transition-all ${
                    activeObjectionIndex === i
                      ? 'bg-[#00236f] text-white shadow-xs'
                      : 'bg-[#f1f5f9] text-[#64748b] hover:bg-[#e2e8f0]'
                  }`}
                >
                  {obj.role.split('/')[0]}
                </button>
              ))}
            </div>

            {/* Active Card */}
            <div className="mt-3 p-4 bg-[#f8f9ff] border border-[#e2e8f0] rounded-lg flex flex-col gap-2">
              <span className="font-mono-code text-[10px] text-[#1d4ed8] font-bold uppercase">
                {csuiteObjections[activeObjectionIndex].role} OBJECTION:
              </span>
              <h4 className="font-display text-sm font-bold text-[#00236f] italic">
                "{csuiteObjections[activeObjectionIndex].question}"
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed mt-1">
                {csuiteObjections[activeObjectionIndex].answer}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-[#f1f5f9] flex items-center justify-between font-mono-code text-xs">
            <span className="text-[#64748b]">VALIDATED PROOF:</span>
            <span className="font-bold text-[#006948] bg-[#f0fdf4] px-2 py-0.5 rounded border border-[#bbf7d0]">
              {csuiteObjections[activeObjectionIndex].metric}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
