import { describe, it, expect } from 'vitest';
import { auditorToAiComplianceLead } from '../data/paths/auditorToAiComplianceLead';
import { getPathById, allPaths } from '../data/paths';

describe('Path 07: IT Auditor / GRC Specialist ➔ Statutory AI Compliance Auditor & Algorithmic Assurance Lead', () => {
  it('should be registered in allPaths and retrievable by ID', () => {
    expect(allPaths.some(p => p.id === 'auditor-to-ai-compliance-lead')).toBe(true);
    const retrieved = getPathById('auditor-to-ai-compliance-lead');
    expect(retrieved).toBeDefined();
    expect(retrieved.id).toBe('auditor-to-ai-compliance-lead');
    expect(retrieved.title).toContain('Statutory AI Compliance Auditor');
    expect(retrieved.badge).toBe('STATUTORY & GRC PATH 07');
  });

  it('should have exactly 5 curriculum tracks totaling exactly 150 hours', () => {
    expect(auditorToAiComplianceLead.tracks).toHaveLength(5);
    const totalTrackHours = auditorToAiComplianceLead.tracks.reduce((sum, t) => sum + t.totalHours, 0);
    expect(totalTrackHours).toBe(150);
  });

  it('should enforce deterministic capacity invariants on all milestones', () => {
    expect(auditorToAiComplianceLead.milestones).toHaveLength(5);
    auditorToAiComplianceLead.milestones.forEach((m) => {
      expect(m.completedHours).toBeLessThanOrEqual(m.totalHours);
      expect(m.readinessScore).toBeGreaterThanOrEqual(0);
      expect(m.readinessScore).toBeLessThanOrEqual(100);
      expect(['active', 'upcoming', 'completed']).toContain(m.status);
    });
  });

  it('should contain robust tasks, syllabus domains, flashcards, vault resources, and eval workflows', () => {
    expect(auditorToAiComplianceLead.tasks.length).toBeGreaterThanOrEqual(8);
    expect(auditorToAiComplianceLead.syllabusDomains).toHaveLength(5);

    // Assert sum of weightPercentage is exactly 100
    const totalWeight = auditorToAiComplianceLead.syllabusDomains.reduce((sum, d) => sum + d.weightPercentage, 0);
    expect(totalWeight).toBe(100);

    expect(auditorToAiComplianceLead.flashcards.length).toBeGreaterThanOrEqual(6);
    expect(auditorToAiComplianceLead.vaultResources.length).toBeGreaterThanOrEqual(4);
    expect(auditorToAiComplianceLead.evalWorkflows.length).toBeGreaterThanOrEqual(4);
    expect(auditorToAiComplianceLead.marketMandates.length).toBeGreaterThanOrEqual(4);
  });

  it('should match the market rate anchor of 1,350 €/day and include statutory fine exposure reduction', () => {
    expect(auditorToAiComplianceLead.roleTarget.marketRateAnchor).toContain('1,350 €/day');
    expect(auditorToAiComplianceLead.roleTarget.targetCapExDelta).toContain('Statutory Fine Exposure');
    expect(auditorToAiComplianceLead.marketMandates.some(m => m.rateNum >= 1350)).toBe(true);
    expect(auditorToAiComplianceLead.marketMandates.some(m => m.city === 'Geneva' && m.rateNum >= 1500)).toBe(true);
  });

  it('should have all evalWorkflows pass with standard compliant categories and cryptographic hashes', () => {
    const validStandards = ['EU_AI_ACT', 'DORA_ART_28', 'IAS_38_CAPEX', 'NIST_AI_RMF'];
    auditorToAiComplianceLead.evalWorkflows.forEach((ew) => {
      expect(validStandards).toContain(ew.standard);
      expect(ew.status).toBe('PASS');
      expect(ew.assertionCount).toBeGreaterThan(0);
      expect(ew.executionTimeMs).toBeGreaterThan(0);
      expect(ew.cryptographicHash).toBeDefined();
    });

    // Check specific statutory assurance eval workflows
    const workflowIds = auditorToAiComplianceLead.evalWorkflows.map(w => w.id);
    expect(workflowIds).toContain('eval-annex-iii-triage');
    expect(workflowIds).toContain('eval-disparate-impact');
    expect(workflowIds).toContain('eval-iso42001-aims');
    expect(workflowIds).toContain('eval-dora-art30-supply-chain');
    expect(workflowIds).toContain('eval-annex-vii-dossier');
  });
});
