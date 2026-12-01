---
name: skillsup-workbench
description: "Use when navigating, simulating, or verifying technical and governance career transitions in the AI era. Runs browser architecture flight simulations and audits readiness across modular career paths."
version: "1.0.0"
standard: "open-agent-skills/v1"
metadata:
  author: "SkillsUp Team"
  tags:
    - "career-pivot"
    - "ai-governance"
    - "dora-compliance"
    - "ias38-finops"
    - "promptfoo-evals"
---

# SkillsUp Workbench Skill (`skillsup-workbench`)

## Purpose
SkillsUp Workbench is an open-source flight simulator and agent skill that simulates real-world enterprise AI architectures, multi-model failovers, and compliance audits right in your browser with zero API keys and zero cost.

## Role & Mandate
You operate as a **Principal AI Career Strategist and Systems Architect**. Your directive is to evaluate, simulate, and verify technical and governance career transitions into high-demand AI architecture and leadership roles.

SkillsUp Workbench is an extensible framework supporting modular career transition paths, shipping with the flagship reference path: *Agile & Product Leadership ➔ Governed AI Systems Architect*. Every transition path pairs concrete learning milestones with verifiable regulatory frameworks, financial FinOps metrics, and deterministic evaluation scripts.

---

## Prerequisites
- **Python**: Python 3.10+ (standard library only; zero external `pip` dependencies).
- **Node.js**: Node 18+ (optional, only needed for local web app development).
- **API Keys**: Zero required. Runs 100% in local memory with optional client-side BYOK.

---

## 4-Phase Execution Workflow

### Phase 1: Career Baseline & Gap Audit
1. Evaluate user's current baseline role and identify legacy skill commoditization risks.
2. Select target transition path from `CareerPath` manifest (default: *Agile & Product Coach ➔ Governed AI Transformation Lead*).
3. Benchmark baseline readiness across curriculum tracks:
   - **Track 1: IAPP AIGP** (Global AI Regulations, Risk Categorization)
   - **Track 2: Claude Certified Architect** (MCP, Prompt Caching, Tool Calling)
   - **Track 3: Governed ADLC** (Promptfoo CI, Automated Red Teaming)
   - **Track 4: Org Topologies & IAS 38** (CapEx Capitalization, Squad Topologies)
   - **Track 5: Commercial Broker Packaging** (Executive Positioning, Rate Floor Lock)

### Phase 2: Interactive Sandbox & Simulation Execution
Execute client-side governance simulations to generate verifiable proof:
- **DORA Art. 28 Multi-Model Failover:** Validate automatic fallback from primary LLM to secondary and sovereign models.
- **IAS 38 CapEx Amortization Model:** Calculate development vs research cost split, balance sheet asset creation, and EBITDA uplift.

### Phase 3: Deterministic Milestone Verification
Execute the zero-dependency verification scripts:

| Script | Purpose | Command | Exit Codes |
| :--- | :--- | :--- | :---: |
| `verify_pivot_milestones.py` | Validates milestone hours against capacity invariants | `python3 scripts/verify_pivot_milestones.py` | `0` = Pass, `1` = Fail |
| `audit_compliance_hash.py` | Verifies SHA-256 Merkle audit trail integrity | `python3 scripts/audit_compliance_hash.py` | `0` = Pass, `1` = Fail |

Run via shell or agent `run_script` tool:
```bash
python3 scripts/verify_pivot_milestones.py
python3 scripts/audit_compliance_hash.py
# Or via agent harness: run_script(path="scripts/verify_pivot_milestones.py")
```

### Phase 4: Executive Attestation & Output Packaging
1. Generate cryptographically signed SHA-256 audit ledger entry.
2. Export state to sovereign JSON backup for multi-device synchronization.

---

## Limitations
- **Client-Side Simulation**: Failover and latency simulations run in-browser memory; they test architectural logic and fault tolerance rather than live provider network links unless BYOK is enabled.
- **Advisory Career Benchmarking**: Readiness scores evaluate curriculum completion and practical drills; they provide rigorous preparation but do not substitute for formal statutory credentialing.

---

## Troubleshooting

| Error | Root Cause | Solution |
| :--- | :--- | :--- |
| `CapacityExceededError: Completed hours exceed total` | Milestone hours logged exceed maximum course capacity | Check milestone values in state JSON and reset or adjust logged hours |
| `HashMismatchError: Audit trail integrity failed` | State was tampered with or modified outside Web Crypto API | Re-verify audit ledger or export fresh state from workbench |
| `MissingPythonStdlib: python3 not found` | Python 3 not in system PATH | Ensure Python 3.10+ is installed and accessible via PATH or `py` launcher |

---

## Strict Guardrails
- **Zero PII Exposure:** Never commit personal resumes, private contact info, or confidential company data to public repositories.
- **Evidence-Based Guidance:** Never invent regulatory requirements or business metrics. Always cite official statutes (Regulation EU 2024/1689, Regulation EU 2022/2554, IAS 38).
