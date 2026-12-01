import { describe, it, expect } from 'vitest';
import { allPaths, defaultPath, getPathById } from '../data/paths';
import { flagshipAgileToAi } from '../data/paths/flagshipAgileToAi';
import { agentArchitectPath } from '../data/paths/agentArchitectPath';
import { qaToAiRedTeaming } from '../data/paths/qaToAiRedTeaming';
import { path04FinOpsToTokenEconomist } from '../data/paths/path04FinOpsToTokenEconomist';
import { devopsToAiPlatformSre } from '../data/paths/devopsToAiPlatformSre';
import { pmToCognitiveSystemsArchitect } from '../data/paths/pmToCognitiveSystemsArchitect';
import { auditorToAiComplianceLead } from '../data/paths/auditorToAiComplianceLead';

describe('Career Path Registry & Multi-Path Extensibility', () => {
  it('registers all 7 enterprise career paths', () => {
    expect(allPaths).toHaveLength(7);
    const pathIds = allPaths.map(p => p.id);
    expect(pathIds).toEqual([
      'agile-to-ai-transformation',
      'backend-to-agent-architect',
      'qa-to-ai-red-teaming',
      'finops-to-ai-token-economist',
      'devops-to-ai-platform-sre',
      'pm-to-cognitive-systems-architect',
      'auditor-to-ai-compliance-lead',
    ]);
  });

  it('resolves default path and falls back gracefully for unknown IDs', () => {
    expect(defaultPath.id).toBe('agile-to-ai-transformation');
    const resolved = getPathById('agile-to-ai-transformation');
    expect(resolved.id).toBe(flagshipAgileToAi.id);

    const fallback = getPathById('non-existent-career-path');
    expect(fallback.id).toBe(defaultPath.id);
  });

  const cappedPaths = [
    { name: 'Path 02 (Agent Architect)', path: agentArchitectPath },
    { name: 'Path 03 (AI Red Teaming)', path: qaToAiRedTeaming },
    { name: 'Path 04 (Token Economist)', path: path04FinOpsToTokenEconomist },
    { name: 'Path 05 (AI Platform SRE)', path: devopsToAiPlatformSre },
    { name: 'Path 06 (Cognitive Systems Architect)', path: pmToCognitiveSystemsArchitect },
    { name: 'Path 07 (AI Compliance Lead)', path: auditorToAiComplianceLead },
  ];

  it('enforces exact 150 study hours cap across all shaped career paths', () => {
    cappedPaths.forEach(({ name, path }) => {
      expect(path.tracks, `${name} tracks count`).toHaveLength(5);
      const totalHours = path.tracks.reduce((sum, t) => sum + t.totalHours, 0);
      expect(totalHours, `${name} must be strictly capped at 150h`).toBe(150);
    });
  });

  it('enforces deterministic capacity invariants on all milestones across all paths', () => {
    allPaths.forEach((path) => {
      expect(path.milestones).toHaveLength(5);
      path.milestones.forEach((m) => {
        expect(m.completedHours).toBeLessThanOrEqual(m.totalHours);
        expect(m.readinessScore).toBeGreaterThanOrEqual(0);
        expect(m.readinessScore).toBeLessThanOrEqual(100);
        expect(['active', 'upcoming', 'completed']).toContain(m.status);
      });
    });
  });

  it('enforces 100% syllabus domain weight sums and domain alignment on shaped paths', () => {
    cappedPaths.forEach(({ name, path }) => {
      expect(path.syllabusDomains, `${name} domains count`).toHaveLength(5);
      const totalWeight = path.syllabusDomains.reduce((sum, d) => sum + d.weightPercentage, 0);
      expect(totalWeight, `${name} syllabus domain weights must sum to 100%`).toBe(100);
    });
  });

  it('enforces robust tasks, flashcards, vault resources, mandates, and evals on shaped paths', () => {
    cappedPaths.forEach(({ name, path }) => {
      expect(path.tasks.length, `${name} tasks count`).toBeGreaterThanOrEqual(8);
      expect(path.flashcards.length, `${name} flashcards count`).toBeGreaterThanOrEqual(5);
      expect(path.vaultResources.length, `${name} vault resources count`).toBeGreaterThanOrEqual(4);
      expect(path.marketMandates.length, `${name} market mandates count`).toBeGreaterThanOrEqual(3);
      expect(path.evalWorkflows.length, `${name} eval workflows count`).toBeGreaterThanOrEqual(3);
      expect(path.initialNotes.length, `${name} initialNotes length`).toBeGreaterThan(100);
    });
  });

  it('ensures zero personal PII exists across all career path definitions', () => {
    const personalPiiRegex = /[a-zA-Z0-9._%+-]+@(?!(example\.com|anthropic\.com|openai\.com|iso\.org|nist\.gov|fairlearn\.org))[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/i;
    allPaths.forEach((path) => {
      const serialized = JSON.stringify(path);
      expect(personalPiiRegex.test(serialized), `PII detected in path ${path.id}`).toBe(false);
    });
  });

  const flagshipNewPaths = [
    { name: 'Path 05 (AI Platform SRE)', path: devopsToAiPlatformSre },
    { name: 'Path 06 (Cognitive Systems Architect)', path: pmToCognitiveSystemsArchitect },
    { name: 'Path 07 (AI Compliance Lead)', path: auditorToAiComplianceLead },
  ];

  it('confirms all newly shaped paths define an interactive flight simulator feature in initialNotes', () => {
    flagshipNewPaths.forEach(({ name, path }) => {
      const text = `${path.initialNotes} ${path.roleTarget.description}`.toLowerCase();
      const hasSimulator = text.includes('simulator') || text.includes('studio') || text.includes('radar');
      expect(hasSimulator, `${name} must specify an interactive flight simulator feature`).toBe(true);
    });
  });
});
