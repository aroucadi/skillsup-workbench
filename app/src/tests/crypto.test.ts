import { describe, it, expect } from 'vitest';
import { generateAuditHash } from '../utils/crypto';

describe('Cryptographic Audit Hashing', () => {
  it('generates a valid SHA-256 hash prefix string', async () => {
    const hash = await generateAuditHash('TASK_DONE:task-1:2026-12-01');
    expect(hash).toMatch(/^SHA256:[0-9a-fA-F]{8,}/);
  });

  it('generates deterministic hashes for identical inputs', async () => {
    const hash1 = await generateAuditHash('EVAL_PASS:DORA_ART28:99.8');
    const hash2 = await generateAuditHash('EVAL_PASS:DORA_ART28:99.8');
    expect(hash1).toBe(hash2);
  });

  it('generates different hashes for different inputs', async () => {
    const hash1 = await generateAuditHash('ACTION_A:STATUS_OK');
    const hash2 = await generateAuditHash('ACTION_B:STATUS_OK');
    expect(hash1).not.toBe(hash2);
  });
});
