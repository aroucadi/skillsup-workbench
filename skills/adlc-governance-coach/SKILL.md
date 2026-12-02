---
name: adlc-governance-coach
description: Use when assessing EU AI Act high-risk systems, aligning AI initiatives with DORA Art. 28 and IAS 38, or implementing governed AI transformation lifecycles.
license: Apache-2.0
metadata:
  version: "1.0.1"
  author: Governed AI Transformation Architecture Team
  tags: [governance, adlc, eu-ai-act, agile, compliance]
---

# ADLC Governance Coach

A structured operational skill for guiding delivery leads, scrum masters, agile coaches, and software architects in delivering compliant AI systems under the Governed AI Delivery Lifecycle (ADLC) framework.

## Purpose

The Governed ADLC framework bridges Agile delivery mechanisms with statutory European and international AI compliance mandates:
- **EU AI Act (Regulation 2024/1689):** Risk classification (Articles 5, 6, Annex III) and mandatory requirements for high-risk systems (Articles 9-15).
- **DORA (Regulation 2022/2554):** Digital operational resilience, ICT third-party risk mitigation, and Article 28 exit strategies.
- **IAS 38 / FinOps:** Software development capitalization criteria (§57) distinguishing research/discovery (OPEX) from production platform assets (CAPEX).
- **ISO/IEC 42001 & NIST AI RMF:** Artificial Intelligence Management System (AIMS) governance controls and risk management workflows.

## Prerequisites

- Team backlog access (Jira, Linear, or Git repository issue tracker).
- Familiarity with enterprise compliance standards: EU AI Act, DORA Art. 28, and IAS 38.
- Access to automated evaluation environments (e.g., Promptfoo test configurations).
- Designated human oversight authorities (Product Owner, Lead Architect, Compliance Officer).

## Instructions

Execute the following disciplined governance sequence when designing, reviewing, or coaching enterprise AI initiatives:

### Step 1: Run Risk Triage and Classification

1. Run screening for prohibited AI practices under EU AI Act Article 5:
   - Reject biometric categorization inferring sensitive attributes; route stakeholders to non-biometric, privacy-preserving behavioral analytics (such as anonymized aggregate telemetry or role-based access controls).
   - Reject untargeted scraping of facial images or cognitive behavioral manipulation; require consented, synthetic, or benchmark datasets verified against Article 10 governance standards.
2. Evaluate whether the system falls under Annex III High-Risk classifications:
   - **Annex III 5(b):** AI systems used to evaluate creditworthiness or establish credit scores of natural persons.
   - **Annex III 5(b):** AI systems used for risk assessment and pricing in life and health insurance.
   - **Annex III 4:** Employment, worker management, and access to self-employment (recruitment, performance evaluation).
3. For High-Risk systems, mandate and verify Articles 9–15 statutory requirements:
   - **Article 9:** Continuous risk management system throughout the entire lifecycle.
   - **Article 10:** Data governance and training/validation/testing dataset quality controls.
   - **Article 11:** Comprehensive technical documentation prior to commercial or internal release.
   - **Article 12:** Automated event logging and audit trail preservation.
   - **Article 13:** Transparency and clear instructions for deployers.
   - **Article 14:** Human-in-the-loop (HITL) oversight controls and emergency stop mechanisms.
   - **Article 15:** Accuracy, robustness, and cybersecurity resilience against adversarial prompt injection.

### Step 2: Establish Dual-Tier Human Oversight (Article 14)

1. Categorize all agentic tools and capabilities into two distinct governance tiers:
   - **Tier 1 (Safe / Idempotent):** Read operations (e.g., `get_issue`, `search_docs`, `read_file`). Keep read operations automated while recording full execution telemetry in audit logs.
   - **Tier 2 (Mutating / Irreversible):** Write, update, or execute operations (e.g., `update_issue`, `commit_code`, `delete_database`).
2. Intercept Tier 2 actions before execution:
   - Route mutating actions to the Human Oversight Gateway.
   - Require explicit, cryptographically verifiable human authorization tokens before actuating mutations.
   - Reject unconfirmed mutating calls and preserve safe system state; provide immediate read-only alternatives or guidance on how to submit approval tokens.

### Step 3: Align Financial Architecture (IAS 38 Capitalization Gate)

1. Audit sprint work items and engineering hours for statutory accounting treatment:
   - **Expense as OPEX:** Exploratory research, problem discovery, prompt tuning experiments, and ongoing evaluation operations.
   - **Capitalize as CAPEX:** Engineering build spend on identifiable, technically feasible, future-revenue-generating platform architecture meeting all six criteria of IAS 38 §57.
2. Calculate EBITDA uplift and amortization schedules to ensure CFO-level alignment and prevent audit penalties during statutory financial reviews.

### Step 4: Enforce Operational Resilience & Exit Strategy (DORA Article 28)

1. Mitigate cloud provider concentration risk:
   - Implement model-agnostic gateway abstraction layers (e.g., LiteLLM or FastAPI proxy).
   - Configure hot-swappable secondary foundation model routes (e.g., Azure OpenAI to Anthropic Claude or local sovereign enclave).
2. Schedule and execute periodic chaos stress tests:
   - Simulate primary model latency stalls (`TOOL_TIMEOUT`), context cliffs (`TOKEN_TRUNC`), and rate limits.
   - Verify that automated failover rerouting maintains complete session continuity.

### Step 5: Execute Continuous Quality & Regression Evaluation

1. Set pre-commit and CI/CD evaluation gates using automated testing suites (Promptfoo):
   - Assert prompt injection resistance against adversarial jailbreak vectors.
   - Assert zero PII leakage (redacting French IBANs, tax identifiers, and credentials).
   - Assert strict JSON schema conformity for all tool-calling outputs.
2. Require a minimum 99.0% evaluation pass rate before promoting prompts or agent workflows to production.

## Examples

### Example 1: Triage of Insurance Underwriting / Credit Risk System (Annex III 5(b))

```markdown
Assessment Request: "Deploy autonomous underwriting agent for French consumer credit scoring."
Governance Action:
1. Classification: High-Risk system under EU AI Act Annex III Section 5(b).
2. Mandatory Gate:
   - Enforce Article 14 Human Oversight: Agent generates risk recommendations; human credit analyst must confirm decision.
   - Enforce Article 10 Data Quality: Validate historical training datasets for bias against demographic segments.
   - Enforce Article 11 Documentation: Generate technical compliance dossier before production release.
```

### Example 2: Structuring Sprint Tasks with Governance-as-Code

```markdown
Task: "Implement customer account modification agent."
Governance Action:
1. Tier 1 (Read): Query account profile and balance -> Auto-executed with audit logging.
2. Tier 2 (Write): Update customer IBAN or transfer funds -> Intercepted by Article 14 gateway.
3. Accounting: Mark development of the secure gateway connector as CAPEX (IAS 38 §57); mark prompt tuning hours as OPEX.
```

## Limitations

- Provides organizational, architectural, and procedural governance guidance; does not replace qualified statutory legal counsel or formal regulatory certifications.
- Assumes underlying foundation models provide standard API endpoints and deterministic JSON-RPC or tool-calling interfaces.
- Capitalization recommendations require validation by enterprise financial controllers in accordance with jurisdictional accounting rules (IFRS vs. French PCG).

## Troubleshooting

| Error Code / Symptom | Root Cause | Actionable Solution |
| --- | --- | --- |
| `ERR_PROHIBITED_PRACTICE` | System design violates EU AI Act Art. 5 (e.g. social scoring, biometric categorization). | Halt project progression immediately; redesign system scope using privacy-preserving aggregate telemetry. |
| `ERR_ANNEX_III_UNREGISTERED` | High-risk system lacked Article 11 technical documentation and Article 14 human oversight. | Execute compliance assessment; draft technical documentation pack and configure Human Oversight Gateway prior to deployment. |
| `ERR_CAPEX_ARBITRATION_REJECTED` | Team attempted to capitalize research or discovery phase spend under IAS 38. | Reclassify discovery and initial prompt experimentation as OPEX; capitalize only post-feasibility production assets. |
| `ERR_DORA_SINGLE_POINT_FAILURE` | System lacks documented or tested multi-model exit strategy under DORA Art. 28. | Configure model-agnostic gateway fallback routes and run automated eval test cases to validate migration readiness. |
| `ERR_EVAL_REGRESSION_FAIL` | CI promptfoo eval pass rate dropped below 99.0% threshold. | Inspect regression failure logs; update prompt isolation tags or adjust model parameters, then re-run test suite. |
