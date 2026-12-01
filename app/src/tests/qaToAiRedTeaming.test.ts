import { describe, it, expect } from 'vitest';
import { qaToAiRedTeaming } from '../data/paths/qaToAiRedTeaming';
import { getPathById, allPaths } from '../data/paths';

describe('Path 03: QA Lead -> AI Red-Teaming & Security Specialist', () => {
  it('should be registered in allPaths and retrievable by ID', () => {
    expect(allPaths.some(p => p.id === 'qa-to-ai-red-teaming')).toBe(true);
    const retrieved = getPathById('qa-to-ai-red-teaming');
    expect(retrieved).toBeDefined();
    expect(retrieved.id).toBe('qa-to-ai-red-teaming');
    expect(retrieved.title).toContain('AI Red-Teaming');
  });

  it('should have exactly 5 curriculum tracks totaling exactly 150 hours', () => {
    expect(qaToAiRedTeaming.tracks).toHaveLength(5);
    const totalTrackHours = qaToAiRedTeaming.tracks.reduce((sum, t) => sum + t.totalHours, 0);
    expect(totalTrackHours).toBe(150);
  });

  it('should enforce deterministic capacity invariants on all milestones', () => {
    expect(qaToAiRedTeaming.milestones).toHaveLength(5);
    qaToAiRedTeaming.milestones.forEach((m) => {
      expect(m.completedHours).toBeLessThanOrEqual(m.totalHours);
      expect(m.readinessScore).toBeGreaterThanOrEqual(0);
      expect(m.readinessScore).toBeLessThanOrEqual(100);
      expect(['active', 'upcoming', 'completed']).toContain(m.status);
    });
  });

  it('should contain robust tasks, syllabus domains, and eval workflows', () => {
    expect(qaToAiRedTeaming.tasks.length).toBeGreaterThanOrEqual(8);
    expect(qaToAiRedTeaming.syllabusDomains).toHaveLength(5);
    expect(qaToAiRedTeaming.flashcards.length).toBeGreaterThanOrEqual(5);
    expect(qaToAiRedTeaming.vaultResources.length).toBeGreaterThanOrEqual(4);
    expect(qaToAiRedTeaming.evalWorkflows.length).toBeGreaterThanOrEqual(3);
  });

  it('should match the market rate anchor of 1,250 €/day', () => {
    expect(qaToAiRedTeaming.roleTarget.marketRateAnchor).toContain('1,250 €/day');
    expect(qaToAiRedTeaming.marketMandates.some(m => m.rateNum >= 1200)).toBe(true);
  });
});
