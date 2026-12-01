import { describe, it, expect } from 'vitest';
import { path04FinOpsToTokenEconomist } from '../data/paths/path04FinOpsToTokenEconomist';
import { getPathById, allPaths } from '../data/paths';

describe('Path 04: Data Analyst / FinOps -> Enterprise AI Token Economist & FinOps Architect', () => {
  it('should be registered in allPaths and retrievable by ID', () => {
    expect(allPaths.some(p => p.id === 'finops-to-ai-token-economist')).toBe(true);
    const retrieved = getPathById('finops-to-ai-token-economist');
    expect(retrieved).toBeDefined();
    expect(retrieved.id).toBe('finops-to-ai-token-economist');
    expect(retrieved.title).toContain('AI Token Economist');
  });

  it('should have exactly 5 curriculum tracks totaling exactly 150 hours', () => {
    expect(path04FinOpsToTokenEconomist.tracks).toHaveLength(5);
    const totalTrackHours = path04FinOpsToTokenEconomist.tracks.reduce((sum, t) => sum + t.totalHours, 0);
    expect(totalTrackHours).toBe(150);
  });

  it('should enforce deterministic capacity invariants on all milestones', () => {
    expect(path04FinOpsToTokenEconomist.milestones).toHaveLength(5);
    path04FinOpsToTokenEconomist.milestones.forEach((m) => {
      expect(m.completedHours).toBeLessThanOrEqual(m.totalHours);
      expect(m.readinessScore).toBeGreaterThanOrEqual(0);
      expect(m.readinessScore).toBeLessThanOrEqual(100);
      expect(['active', 'upcoming', 'completed']).toContain(m.status);
    });
  });

  it('should contain robust tasks, syllabus domains, flashcards, vault resources, and eval workflows', () => {
    expect(path04FinOpsToTokenEconomist.tasks.length).toBeGreaterThanOrEqual(8);
    expect(path04FinOpsToTokenEconomist.syllabusDomains).toHaveLength(5);
    expect(path04FinOpsToTokenEconomist.flashcards.length).toBeGreaterThanOrEqual(6);
    expect(path04FinOpsToTokenEconomist.vaultResources.length).toBeGreaterThanOrEqual(4);
    expect(path04FinOpsToTokenEconomist.evalWorkflows.length).toBeGreaterThanOrEqual(4);
  });

  it('should match the market rate anchor of 1,150 €/day and include IAS 38 EBITDA uplift', () => {
    expect(path04FinOpsToTokenEconomist.roleTarget.marketRateAnchor).toContain('1,150 €/day');
    expect(path04FinOpsToTokenEconomist.roleTarget.targetCapExDelta).toContain('EBITDA');
    expect(path04FinOpsToTokenEconomist.marketMandates.some(m => m.rateNum >= 1150)).toBe(true);
  });

  it('should include dedicated token tier arbitrage, context caching, and vLLM breakeven eval workflows', () => {
    const workflows = path04FinOpsToTokenEconomist.evalWorkflows;
    expect(workflows.some(w => w.id === 'eval-tier-arbitrage')).toBe(true);
    expect(workflows.some(w => w.id === 'eval-prompt-cache')).toBe(true);
    expect(workflows.some(w => w.id === 'eval-gpu-breakeven')).toBe(true);
    expect(workflows.some(w => w.id === 'eval-ias38-capex')).toBe(true);
  });
});
