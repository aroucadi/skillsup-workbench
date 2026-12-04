import { describe, it, expect, beforeEach } from 'vitest';
import {
  DoraResilienceHarness,
  DEFAULT_MODEL_TIERS,
  type ChaosFaultType,
} from '../utils/doraResilienceHarness';

describe('DORA Art. 28 Autonomous ICT Third-Party Resilience Harness', () => {
  let harness: DoraResilienceHarness;

  beforeEach(() => {
    harness = new DoraResilienceHarness({
      failureThreshold: 2,
      successThreshold: 2,
      coolDownMs: 50, // Short cooldown for fast test execution
    });
  });

  describe('Initial State & Configuration', () => {
    it('initializes with Primary Tier (Claude 3.7) and CLOSED circuit', () => {
      expect(harness.getActiveTier()).toBe('claude');
      expect(harness.getCircuitState()).toBe('CLOSED');
      expect(harness.getAuditLedger().length).toBe(0);
    });

    it('has valid model tier configurations adhering to DORA specifications', () => {
      expect(DEFAULT_MODEL_TIERS.claude.provider).toBe('Anthropic PBC');
      expect(DEFAULT_MODEL_TIERS.gemini.provider).toBe('Google LLC');
      expect(DEFAULT_MODEL_TIERS.local.isAirGapped).toBe(true);
      expect(DEFAULT_MODEL_TIERS.local.maxSlaLatencyMs).toBeLessThanOrEqual(1000);
    });
  });

  describe('Deterministic Invocation & Chaos Failovers', () => {
    it('executes clean invocation on Primary Tier without failover', async () => {
      const result = await harness.executeInvocation('Generate DORA Art. 28 ICT Audit Schedule');
      expect(result.success).toBe(true);
      expect(result.activeTier).toBe('claude');
      expect(result.failoverOccurred).toBe(false);
      expect(result.circuitState).toBe('CLOSED');
      expect(result.response).toContain('[PRIMARY_EXEC]');
    });

    it('triggers immediate cascade failover on TOOL_TIMEOUT', async () => {
      const result = await harness.executeInvocation(
        'Execute MCP Financial Gateway Check',
        'TOOL_TIMEOUT'
      );

      expect(result.success).toBe(true);
      expect(result.failoverOccurred).toBe(true);
      expect(result.activeTier).toBe('gemini');
      expect(result.circuitState).toBe('OPEN');
      expect(result.response).toContain('[DORA_ART_28_RECOVERED]');
      expect(result.failoverEvent).toBeDefined();
      expect(result.failoverEvent?.sourceTier).toBe('claude');
      expect(result.failoverEvent?.targetTier).toBe('gemini');
      expect(result.failoverEvent?.faultType).toBe('TOOL_TIMEOUT');
      expect(result.failoverEvent?.auditHash).toMatch(/^SHA256:/);
    });

    it('cascades down to sovereign local tier when secondary tier fails', async () => {
      // First fault: claude -> gemini
      await harness.injectChaos('PROVIDER_OUTAGE', 'Anthropic API 503 Service Unavailable');
      expect(harness.getActiveTier()).toBe('gemini');

      // Second fault: gemini -> local air-gapped
      await harness.injectChaos('PROVIDER_OUTAGE', 'Google Cloud Network Partition');
      expect(harness.getActiveTier()).toBe('local');

      // Execution while on local tier
      const result = await harness.executeInvocation('Process Sovereign Settlement Batch');
      expect(result.success).toBe(true);
      expect(result.activeTier).toBe('local');
      expect(result.response).toContain('[SOVEREIGN_FALLBACK]');
    });

    it('supports all 5 mandatory DORA chaos fault types', async () => {
      const faultTypes: ChaosFaultType[] = [
        'TOOL_TIMEOUT',
        'PROVIDER_OUTAGE',
        'ADVERSARY_PROMPT',
        'TOKEN_TRUNC',
        'BAYESIAN_DRIFT',
      ];

      for (const fault of faultTypes) {
        const testHarness = new DoraResilienceHarness();
        const event = await testHarness.injectChaos(fault);
        expect(event.faultType).toBe(fault);
        expect(event.auditHash).toMatch(/^SHA256:/);
      }
    });
  });

  describe('Cryptographic Merkle Audit Trail & Integrity', () => {
    it('records immutable audit events with SHA-256 signatures', async () => {
      await harness.injectChaos('ADVERSARY_PROMPT', 'Injected prompt injection attempt');
      await harness.injectChaos('TOKEN_TRUNC', 'Context window cliff triggered');

      const ledger = harness.getAuditLedger();
      expect(ledger.length).toBe(2);
      expect(ledger[0].auditHash).toMatch(/^SHA256:/);
      expect(ledger[1].auditHash).toMatch(/^SHA256:/);

      const isValid = await harness.verifyAuditTrailIntegrity();
      expect(isValid).toBe(true);
    });
  });

  describe('Resilience Metrics & Circuit Breaker Recovery', () => {
    it('calculates 100% resilience SLA score when all fallbacks succeed', async () => {
      await harness.executeInvocation('Normal query 1');
      await harness.executeInvocation('Disrupted query', 'TOOL_TIMEOUT');
      await harness.executeInvocation('Normal query 2');

      const metrics = harness.getResilienceMetrics();
      expect(metrics.totalInvocations).toBe(3);
      expect(metrics.successfulInvocations).toBe(3);
      expect(metrics.failoversCount).toBe(1);
      expect(metrics.resilienceScorePct).toBe(100.0);
    });

    it('resets breaker cleanly to primary tier and CLOSED state', async () => {
      await harness.injectChaos('PROVIDER_OUTAGE');
      expect(harness.getActiveTier()).toBe('gemini');
      expect(harness.getCircuitState()).toBe('OPEN');

      harness.resetBreaker();
      expect(harness.getActiveTier()).toBe('claude');
      expect(harness.getCircuitState()).toBe('CLOSED');
    });

    it('transitions to HALF_OPEN after cooldown period', async () => {
      await harness.injectChaos('TOOL_TIMEOUT');
      expect(harness.getCircuitState()).toBe('OPEN');

      // Wait for cooldown (50ms configured in beforeEach)
      await new Promise((resolve) => setTimeout(resolve, 60));

      expect(harness.getCircuitState()).toBe('HALF_OPEN');
    });
  });
});
