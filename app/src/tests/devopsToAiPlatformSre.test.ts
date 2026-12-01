import { describe, it, expect } from 'vitest';
import { devopsToAiPlatformSre } from '../data/paths/devopsToAiPlatformSre';
import { getPathById, allPaths } from '../data/paths';

describe('Path 05: DevOps & SRE Lead -> AI Platform SRE & Sovereign Inference Infrastructure Lead', () => {
  it('should be registered in allPaths and retrievable by ID', () => {
    expect(allPaths.some(p => p.id === 'devops-to-ai-platform-sre')).toBe(true);
    const retrieved = getPathById('devops-to-ai-platform-sre');
    expect(retrieved).toBeDefined();
    expect(retrieved.id).toBe('devops-to-ai-platform-sre');
    expect(retrieved.title).toContain('AI Platform SRE');
    expect(retrieved.badge).toBe('INFRASTRUCTURE PATH 05');
  });

  it('should have exactly 5 curriculum tracks totaling exactly 150 hours', () => {
    expect(devopsToAiPlatformSre.tracks).toHaveLength(5);
    const totalTrackHours = devopsToAiPlatformSre.tracks.reduce((sum, t) => sum + t.totalHours, 0);
    expect(totalTrackHours).toBe(150);
  });

  it('should enforce deterministic capacity invariants on all milestones', () => {
    expect(devopsToAiPlatformSre.milestones).toHaveLength(5);
    devopsToAiPlatformSre.milestones.forEach((m) => {
      expect(m.completedHours).toBeLessThanOrEqual(m.totalHours);
      expect(m.readinessScore).toBeGreaterThanOrEqual(0);
      expect(m.readinessScore).toBeLessThanOrEqual(100);
      expect(['active', 'upcoming', 'completed']).toContain(m.status);
    });
  });

  it('should contain robust tasks, syllabus domains, and eval workflows', () => {
    expect(devopsToAiPlatformSre.tasks.length).toBeGreaterThanOrEqual(8);
    expect(devopsToAiPlatformSre.syllabusDomains).toHaveLength(5);

    // Assert sum of weightPercentage is exactly 100
    const totalWeight = devopsToAiPlatformSre.syllabusDomains.reduce((sum, d) => sum + d.weightPercentage, 0);
    expect(totalWeight).toBe(100);

    expect(devopsToAiPlatformSre.flashcards.length).toBeGreaterThanOrEqual(6);
    expect(devopsToAiPlatformSre.vaultResources.length).toBeGreaterThanOrEqual(4);
    expect(devopsToAiPlatformSre.evalWorkflows.length).toBeGreaterThanOrEqual(4);
    expect(devopsToAiPlatformSre.marketMandates.length).toBeGreaterThanOrEqual(4);
  });

  it('should match the market rate anchor of 1,350 €/day', () => {
    expect(devopsToAiPlatformSre.roleTarget.marketRateAnchor).toContain('1,350 €/day');
    expect(devopsToAiPlatformSre.marketMandates.some(m => m.rateNum >= 1300)).toBe(true);
    expect(devopsToAiPlatformSre.marketMandates.some(m => m.city === 'Geneva' && m.rateNum >= 1500)).toBe(true);
  });

  it('should have all evalWorkflows pass with standard compliant categories', () => {
    const validStandards = ['EU_AI_ACT', 'DORA_ART_28', 'IAS_38_CAPEX', 'NIST_AI_RMF'];
    devopsToAiPlatformSre.evalWorkflows.forEach((ew) => {
      expect(validStandards).toContain(ew.standard);
      expect(ew.status).toBe('PASS');
      expect(ew.assertionCount).toBeGreaterThan(0);
      expect(ew.executionTimeMs).toBeGreaterThan(0);
      expect(ew.cryptographicHash).toBeDefined();
    });
  });
});
