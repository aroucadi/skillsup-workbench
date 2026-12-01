import { describe, it, expect } from 'vitest';
import { pmToCognitiveSystemsArchitect } from '../data/paths/pmToCognitiveSystemsArchitect';
import { getPathById, allPaths } from '../data/paths';

describe('Path 05: Product Manager / Owner ➔ Cognitive Systems Product Architect & Agentic UX Strategist', () => {
  it('should be registered in allPaths and retrievable by ID', () => {
    expect(allPaths.some(p => p.id === 'pm-to-cognitive-systems-architect')).toBe(true);
    const retrieved = getPathById('pm-to-cognitive-systems-architect');
    expect(retrieved).toBeDefined();
    expect(retrieved.id).toBe('pm-to-cognitive-systems-architect');
    expect(retrieved.title).toContain('Cognitive Systems Product Architect');
  });

  it('should have exactly 5 curriculum tracks totaling exactly 150 hours', () => {
    expect(pmToCognitiveSystemsArchitect.tracks).toHaveLength(5);
    const totalTrackHours = pmToCognitiveSystemsArchitect.tracks.reduce((sum, t) => sum + t.totalHours, 0);
    expect(totalTrackHours).toBe(150);
  });

  it('should enforce deterministic capacity invariants on all milestones', () => {
    expect(pmToCognitiveSystemsArchitect.milestones).toHaveLength(5);
    pmToCognitiveSystemsArchitect.milestones.forEach((m) => {
      expect(m.completedHours).toBeLessThanOrEqual(m.totalHours);
      expect(m.readinessScore).toBeGreaterThanOrEqual(0);
      expect(m.readinessScore).toBeLessThanOrEqual(100);
      expect(['active', 'upcoming', 'completed']).toContain(m.status);
    });
  });

  it('should contain robust tasks, syllabus domains, flashcards, vault resources, and eval workflows', () => {
    expect(pmToCognitiveSystemsArchitect.tasks.length).toBeGreaterThanOrEqual(8);
    expect(pmToCognitiveSystemsArchitect.syllabusDomains).toHaveLength(5);
    
    // Check syllabus domain weight sum == 100%
    const totalWeight = pmToCognitiveSystemsArchitect.syllabusDomains.reduce((sum, d) => sum + d.weightPercentage, 0);
    expect(totalWeight).toBe(100);

    expect(pmToCognitiveSystemsArchitect.flashcards.length).toBeGreaterThanOrEqual(6);
    expect(pmToCognitiveSystemsArchitect.vaultResources.length).toBeGreaterThanOrEqual(4);
    expect(pmToCognitiveSystemsArchitect.evalWorkflows.length).toBeGreaterThanOrEqual(4);
    expect(pmToCognitiveSystemsArchitect.marketMandates.length).toBeGreaterThanOrEqual(4);
  });

  it('should match the market rate anchor of 1,350 €/day and include agentic value creation delta', () => {
    expect(pmToCognitiveSystemsArchitect.roleTarget.marketRateAnchor).toContain('1,350 €/day');
    expect(pmToCognitiveSystemsArchitect.roleTarget.targetCapExDelta).toContain('Agentic Value Creation');
    expect(pmToCognitiveSystemsArchitect.marketMandates.some(m => m.rateNum >= 1350)).toBe(true);
  });

  it('should include dedicated multi-agent DAG confidence, Promptfoo PRD, and generative UI eval workflows', () => {
    const workflows = pmToCognitiveSystemsArchitect.evalWorkflows;
    expect(workflows.some(w => w.id === 'eval-dag-confidence')).toBe(true);
    expect(workflows.some(w => w.id === 'eval-prd-assertions')).toBe(true);
    expect(workflows.some(w => w.id === 'eval-genui-schema')).toBe(true);
    expect(workflows.some(w => w.id === 'eval-token-margin')).toBe(true);
  });
});
