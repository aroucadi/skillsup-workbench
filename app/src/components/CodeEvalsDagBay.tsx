import React, { useState, useEffect } from 'react';
import { 
  GitBranch, 
  RotateCcw, 
  ShieldAlert
} from 'lucide-react';
import { trackEvent } from '../utils/telemetry';
import { DoraResilienceHarness, type ChaosFaultType } from '../utils/doraResilienceHarness';

interface CodeEvalsDagBayProps {
  onLogChaos?: (type: string, desc: string) => void;
}

export const CodeEvalsDagBay: React.FC<CodeEvalsDagBayProps> = ({ onLogChaos }) => {
  const [temperature, setTemperature] = useState<number>(0.21);
  const [activeModel, setActiveModel] = useState<'claude' | 'gemini' | 'local'>('claude');
  const [chaosLog, setChaosLog] = useState<string | null>(null);
  const [isCycleActive, setIsCycleActive] = useState<boolean>(true);
  const [harness] = useState(() => new DoraResilienceHarness());

  useEffect(() => {
    trackEvent('onboarding_step_completed', {
      step_name: 'code_evals_dag_bay',
      active_model: activeModel,
    });
  }, [activeModel]);

  const handleTriggerChaos = async (type: string, desc: string) => {
    // Dynamic DORA Art. 28 failover: harness cascade rerouting with cryptographic hash
    const event = await harness.injectChaos(type as ChaosFaultType, desc);
    setActiveModel(event.targetTier);
    setChaosLog(`[${event.timestamp.substring(11, 19)} UTC] DORA ART. 28 FAILOVER (${event.auditHash}): ${type} - ${desc}. Traffic rerouted: ${event.sourceTier.toUpperCase()} ➔ ${event.targetTier.toUpperCase()} (${event.latencyMs}ms latency).`);
    if (onLogChaos) {
      onLogChaos(type, `${desc} -> Rerouted to ${event.targetTier} [${event.auditHash}]`);
    }
    setTimeout(() => {
      setChaosLog(null);
    }, 6000);
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* 1. Main CAD Blueprint Drafting Studio */}
      <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 sm:p-6 shadow-[0_1px_4px_rgba(11,28,48,0.03)] relative overflow-hidden flex flex-col gap-4">
        {/* Subtle Cartesian & Blueprint Grid Underlay */}
        <div className="absolute inset-0 pointer-events-none opacity-25 blueprint-grid"></div>

        {/* Blueprint Canvas Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#f1f5f9]">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#00236f] text-white rounded">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-base font-bold text-[#00236f] tracking-tight">
                  DAG SYNTHESIZER SCHEMATIC // MULTI-AGENT RUNTIME
                </h2>
                <span className="font-mono-code text-[10px] text-[#006948] bg-[#f0fdf4] px-2 py-0.5 rounded border border-[#bbf7d0] font-bold">
                  ACTIVE [P=0.992]
                </span>
              </div>
              <p className="text-xs text-[#64748b]">
                Real-time topological execution trace, Anthropic MCP routing, and recursive checkpoint validation.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono-code text-[10px]">
            <div className="flex items-center gap-1 bg-[#f0f4ff] px-2.5 py-1 rounded border border-[#dce9ff]">
              <span className="text-[#64748b]">ORIGIN:</span>
              <span className="font-bold text-[#00236f]">[X: 042.8 // Y: 118.4]</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] ml-1"></span>
            </div>
            <div className="flex items-center gap-1 bg-[#f8f9ff] px-2.5 py-1 rounded border border-[#e2e8f0]">
              <span className="text-[#64748b]">GRID:</span>
              <span className="font-semibold text-[#00236f]">24px CARTESIAN</span>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive DAG Pipeline (SVG Vector Canvas) */}
        <div className="relative z-10 w-full py-4 min-h-[440px] flex flex-col justify-center">
          {/* SVG Connecting Wires Underlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ zIndex: 1 }}>
            <defs>
              <marker id="arrow-blue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#1d4ed8" />
              </marker>
              <marker id="arrow-orange" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#fd651e" />
              </marker>
            </defs>
            {/* Wire: Node 01 -> Node 02 */}
            <path d="M 230 110 L 310 110" fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx="270" cy="110" r="3.5" fill="#1d4ed8" className="animate-ping" />
            {/* Wire: Node 02 -> Node 03 */}
            <path d="M 530 110 L 610 110" fill="none" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
            {/* Wire: Node 03 Loopback -> Node 04 */}
            <path d="M 750 200 C 750 320, 520 320, 480 320" fill="none" stroke="#fd651e" strokeWidth="2" strokeDasharray="4 2" markerEnd="url(#arrow-orange)" />
          </svg>

          {/* Node Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 items-start">
            {/* NODE 01: Prompt Ingest */}
            <div className="bg-white rounded-lg border border-[#e2e8f0] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.06)] hover:shadow-md transition-all relative group">
              <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#00236f]"></div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#00236f]"></div>

              <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9]">
                <span className="font-mono-code text-[11px] font-bold text-[#00236f]">NODE_01</span>
                <span className="font-mono-code text-[9px] bg-[#f0fdf4] text-[#006948] px-1.5 py-0.5 rounded font-bold">
                  CONVERGED
                </span>
              </div>

              <h4 className="font-display text-base font-bold text-[#00236f] mt-2">
                Prompt Ingest &amp; Triage
              </h4>
              <p className="text-xs text-[#64748b] mt-1">
                Contextual embedding &amp; semantic similarity gate.
              </p>

              <div className="mt-3 pt-3 border-t border-[#f1f5f9] space-y-1.5 font-mono-code text-[11px]">
                <div className="flex justify-between text-[#64748b]">
                  <span>Embedding:</span>
                  <span className="text-[#00236f] font-semibold">512 DIMS (Ada-003)</span>
                </div>
                <div className="flex justify-between text-[#64748b]">
                  <span>Latency:</span>
                  <span className="text-[#006948] font-bold">18 ms</span>
                </div>
                <div className="flex justify-between text-[#64748b]">
                  <span>Cosine Sim:</span>
                  <span className="text-[#1d4ed8] font-bold">0.994 NOMINAL</span>
                </div>
              </div>
            </div>

            {/* NODE 02: Parallel Swarm Orchestrator */}
            <div className="bg-white rounded-lg border border-[#e2e8f0] p-4 shadow-[0_2px_8px_rgba(15,23,42,0.06)] hover:shadow-md transition-all relative group">
              <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#1d4ed8]"></div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#1d4ed8]"></div>

              <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9]">
                <span className="font-mono-code text-[11px] font-bold text-[#1d4ed8]">NODE_02</span>
                <span className="font-mono-code text-[9px] bg-[#eff4ff] text-[#1d4ed8] px-1.5 py-0.5 rounded font-bold">
                  FAN-OUT [3 SWARMS]
                </span>
              </div>

              <h4 className="font-display text-base font-bold text-[#00236f] mt-2">
                Parallel Agent Swarm
              </h4>
              <p className="text-xs text-[#64748b] mt-1">
                Multi-perspective agentic reasoning &amp; spec refinement.
              </p>

              <div className="mt-3 pt-3 border-t border-[#f1f5f9] space-y-1.5 font-mono-code text-[11px]">
                <div className="flex items-center justify-between bg-[#f8f9ff] p-1.5 rounded">
                  <span className="text-[#64748b]">α: CoT Governance</span>
                  <span className="text-[#006948] font-bold">[OK 210tok]</span>
                </div>
                <div className="flex items-center justify-between bg-[#f8f9ff] p-1.5 rounded">
                  <span className="text-[#64748b]">β: Tree-of-Thought</span>
                  <span className="text-[#1d4ed8] font-bold">94% EVAL</span>
                </div>
                <div className="flex items-center justify-between bg-[#f8f9ff] p-1.5 rounded">
                  <span className="text-[#64748b]">γ: DORA Compliance</span>
                  <span className="text-[#006948] font-bold">[STABLE]</span>
                </div>
              </div>
            </div>

            {/* NODE 03: Focused Active Router MCP */}
            <div className="bg-white rounded-lg border-2 border-[#1d4ed8] p-4 shadow-[0_8px_20px_rgba(29,78,216,0.12)] relative">
              <div className="absolute -top-2.5 left-4 px-2 py-0.5 bg-[#1d4ed8] text-white font-mono-code text-[9px] font-bold uppercase rounded tracking-wider">
                ACTIVE MCP ROUTER [LOCKED]
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9] pt-1">
                <span className="font-mono-code text-[11px] font-bold text-[#00236f]">NODE_03</span>
                <span className="font-mono-code text-[9px] text-[#fd651e] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-[#fd651e] rounded-full animate-ping"></span>
                  POLLING TOOLS
                </span>
              </div>

              <h4 className="font-display text-base font-bold text-[#00236f] mt-2">
                TOOL_ROUTER_MCP
              </h4>
              <p className="text-xs text-[#64748b] mt-1">
                Model Context Protocol standard JSON-RPC 2.0 tool execution.
              </p>

              <div className="mt-3 pt-3 border-t border-[#f1f5f9] space-y-1.5 font-mono-code text-[10px]">
                <div className="flex items-center justify-between p-1.5 bg-[#f0f4ff] rounded">
                  <span className="text-[#00236f] font-semibold">MCP.SQL_SYNTH</span>
                  <span className="text-[#006948] font-bold">[ACK 4ms]</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-[#f0f4ff] rounded">
                  <span className="text-[#00236f] font-semibold">MCP.DORA_EXIT_SIM</span>
                  <span className="text-[#fd651e] font-bold">[EXEC 412b]</span>
                </div>
                <div className="flex items-center justify-between p-1.5 bg-[#f0f4ff] rounded">
                  <span className="text-[#00236f] font-semibold">MCP.IAS38_CALCULATOR</span>
                  <span className="text-[#006948] font-bold">[CAPEX ACK]</span>
                </div>
              </div>
            </div>
          </div>

          {/* NODE 04: Recursion Gate Loopback */}
          <div className="w-full flex justify-center mt-6">
            <div className="w-full md:w-96 bg-white border border-[#e2e8f0] rounded-lg p-3.5 shadow-sm flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#fff7ed] text-[#fd651e] rounded">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-code text-[11px] font-bold text-[#fd651e]">NODE_04</span>
                    <span className="font-mono-code text-[10px] text-[#64748b]">// SYNTH_RECURSION</span>
                  </div>
                  <span className="font-mono-code text-xs font-semibold text-[#00236f]">
                    Iteration: 2 of 4 Max Loops
                  </span>
                </div>
              </div>

              <div className="text-right font-mono-code text-[11px]">
                <span className="text-[#006948] font-bold block">Entropy Δ: -0.0034</span>
                <span className="text-[#64748b] text-[10px]">CONVERGING</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Sub-HUD Telemetry Ribbon under Canvas */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-3 bg-[#f8f9ff] border border-[#e2e8f0] rounded-md font-mono-code text-[11px]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-[#64748b]">ACTIVE TRACER:</span>
              <span className="font-bold text-[#1d4ed8]">T={temperature.toFixed(2)} [PRECISE]</span>
            </div>
            <span className="text-[#cbd5e1]">|</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[#64748b]">CONTEXT WINDOW:</span>
              <span className="font-semibold text-[#00236f]">12,410 tok (2.0%)</span>
            </div>
            <span className="text-[#cbd5e1] hidden sm:inline">|</span>
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-[#64748b]">MEMORY ALLOC:</span>
              <span className="font-semibold text-[#006948]">4.2GB / NUMA_0</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#64748b]">FAILOVER TARGET:</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveModel('claude')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  activeModel === 'claude' ? 'bg-[#00236f] text-white shadow-xs' : 'bg-[#e2e8f0] text-[#64748b]'
                }`}
                title="Primary Model: Anthropic Claude 3.7"
              >
                CLAUDE 3.7
              </button>
              <button
                onClick={() => setActiveModel('gemini')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  activeModel === 'gemini' ? 'bg-[#00236f] text-white shadow-xs' : 'bg-[#e2e8f0] text-[#64748b]'
                }`}
                title="Secondary Model: Google Gemini 2.5"
              >
                GEMINI 2.5
              </button>
              <button
                onClick={() => setActiveModel('local')}
                className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                  activeModel === 'local' ? 'bg-[#00236f] text-white shadow-xs' : 'bg-[#e2e8f0] text-[#64748b]'
                }`}
                title="Air-gapped Fallback: Local Mistral / Enclave"
              >
                LOCAL ENCLAVE
              </button>
            </div>
          </div>
        </div>

        {/* Chaos Notice Banner */}
        {chaosLog && (
          <div className="p-3 bg-[#fef2f2] border border-[#fecaca] rounded-md text-xs font-mono-code text-[#b12408] flex items-center justify-between animate-pulse">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#b12408]" />
              <span>{chaosLog}</span>
            </div>
            <span className="font-bold text-[#006948] bg-white px-2 py-0.5 rounded border border-[#bbf7d0]">
              DORA ART. 28 RECOVERY OK
            </span>
          </div>
        )}
      </div>

      {/* 2. Interactive Control Matrix & Chaos Testing Bank */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chassis Sliders & Calibration */}
        <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#1d4ed8]"></span>
              <h3 className="font-display text-sm font-bold text-[#00236f]">
                AGENT SAMPLING TEMPERATURE &amp; CONTROLS
              </h3>
            </div>
            <span className="font-mono-code text-xs font-bold text-[#1d4ed8] bg-[#eff4ff] px-2 py-0.5 rounded">
              T={temperature.toFixed(2)} [PRECISE]
            </span>
          </div>

          <div className="space-y-2 py-2">
            <div className="flex justify-between font-mono-code text-[11px] text-[#64748b]">
              <span>0.15 (Strict Deterministic Proof)</span>
              <span>0.40</span>
              <span>0.70 (Creative Exploration)</span>
            </div>
            <input
              type="range"
              min="0.15"
              max="0.70"
              step="0.01"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full accent-[#1d4ed8] cursor-pointer h-2 bg-[#e2e8f0] rounded-lg"
            />
          </div>

          <div className="pt-2 border-t border-[#f1f5f9] grid grid-cols-2 gap-2 font-mono-code text-[11px]">
            <div className="p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded flex items-center justify-between">
              <span className="text-[#64748b]">CYCLE MODE:</span>
              <button
                onClick={() => setIsCycleActive(!isCycleActive)}
                className={`font-bold px-2 py-0.5 rounded ${
                  isCycleActive ? 'bg-[#006948] text-white' : 'bg-[#e2e8f0] text-[#64748b]'
                }`}
              >
                {isCycleActive ? 'AUTONOMOUS' : 'MANUAL'}
              </button>
            </div>
            <div className="p-2 bg-[#f8f9ff] border border-[#e2e8f0] rounded flex items-center justify-between">
              <span className="text-[#64748b]">SCHEMA FORCING:</span>
              <span className="text-[#00236f] font-bold">PYDANTIC V2</span>
            </div>
          </div>
        </div>

        {/* Chaos Injection Matrix */}
        <div className="bg-white border border-[#e2e8f0] rounded-lg p-4 shadow-[0_1px_4px_rgba(11,28,48,0.03)] flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#f1f5f9]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#fd651e]"></span>
              <h3 className="font-display text-sm font-bold text-[#b12408]">
                CHAOS INJECTION BANK // DORA STRESS TESTS
              </h3>
            </div>
            <span className="font-mono-code text-[10px] text-[#006948] bg-[#f0fdf4] px-2 py-0.5 rounded border border-[#bbf7d0] font-bold">
              99.88% MTBF
            </span>
          </div>

          <p className="text-xs text-[#64748b]">
            Inject adversarial stimuli into runtime to test DORA Art. 28 multi-model failover thresholds.
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1 font-mono-code text-xs">
            <button
              onClick={() => handleTriggerChaos('TOOL_TIMEOUT', 'Injected 5000ms latency stall on primary MCP tool')}
              className="p-2.5 bg-[#f8f9ff] hover:bg-[#fff7ed] border border-[#e2e8f0] hover:border-[#fd651e] rounded text-left transition-all active:translate-y-0.5 group"
            >
              <div className="flex items-center justify-between text-[#00236f] font-bold group-hover:text-[#fd651e]">
                <span>TOOL_TIMEOUT</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#fd651e]/40"></span>
              </div>
              <span className="text-[10px] text-[#64748b] block mt-0.5">5000ms stall</span>
            </button>

            <button
              onClick={() => handleTriggerChaos('ADVERSARY_PROMPT', 'Injected prompt injection & jailbreak vector spoof')}
              className="p-2.5 bg-[#f8f9ff] hover:bg-[#fef2f2] border border-[#e2e8f0] hover:border-[#b12408] rounded text-left transition-all active:translate-y-0.5 group"
            >
              <div className="flex items-center justify-between text-[#00236f] font-bold group-hover:text-[#b12408]">
                <span>ADVERSARY_PROMPT</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#b12408]/40"></span>
              </div>
              <span className="text-[10px] text-[#64748b] block mt-0.5">Jailbreak vector</span>
            </button>

            <button
              onClick={() => handleTriggerChaos('TOKEN_TRUNC', 'Spoofed context cliff and token truncation')}
              className="p-2.5 bg-[#f8f9ff] hover:bg-[#f0f4ff] border border-[#e2e8f0] hover:border-[#1d4ed8] rounded text-left transition-all active:translate-y-0.5 group"
            >
              <div className="flex items-center justify-between text-[#00236f] font-bold group-hover:text-[#1d4ed8]">
                <span>TOKEN_TRUNC</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#1d4ed8]/40"></span>
              </div>
              <span className="text-[10px] text-[#64748b] block mt-0.5">Context cliff</span>
            </button>

            <button
              onClick={() => handleTriggerChaos('HALLUCINATION', 'Distorted Bayesian priors to verify hallucination checks')}
              className="p-2.5 bg-[#f8f9ff] hover:bg-[#f0fdf4] border border-[#e2e8f0] hover:border-[#006948] rounded text-left transition-all active:translate-y-0.5 group"
            >
              <div className="flex items-center justify-between text-[#00236f] font-bold group-hover:text-[#006948]">
                <span>HALLUCINATION</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#006948]/40"></span>
              </div>
              <span className="text-[10px] text-[#64748b] block mt-0.5">Bayesian drift</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
