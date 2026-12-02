---
name: governed-adlc-tools
description: Use when invoking DORA failover routing, calculating IAS 38 software capitalization, or managing Jira human oversight gates.
license: Apache-2.0
metadata:
  version: "1.0.1"
  author: Governed AI Transformation Architecture Team
  tags: [dora, ias-38, capex, jira, hitl, tools]
---

# Governed ADLC Tools

Standardized executable tools and interface contracts supporting the Governed AI Delivery Lifecycle (ADLC). These tools provide operational compliance for DORA Article 28 failover resilience, IAS 38 financial software capitalization, and EU AI Act Article 14 Human Oversight gating.

## Purpose

Enterprise AI architectures in regulated environments require deterministic operational tools:
1. `dora_failover_router`: Automated multi-model failover ensuring zero vendor lock-in and audit-proof exit strategies under DORA Article 28.
2. `ias38_capex_calculator`: Financial accounting calculator distinguishing OPEX discovery spend from CAPEX development asset creation under IAS 38 §57.
3. `jira_human_oversight_gateway`: Dual-tier action dispatcher executing read actions automatically and intercepting mutating updates behind verifiable human approvals.

## Prerequisites

- Execution environment supporting JSON-RPC 2.0 or Model Context Protocol (MCP) tool routing.
- Configured model provider credentials (e.g., Azure OpenAI, Anthropic Bedrock, or local sovereign endpoints).
- Jira Cloud or Data Center API endpoint with valid service account permissions.
- Designated authorized reviewer credentials for cryptographic oversight sign-off.

## Instructions

Execute and manage the three operational tools following the schemas and procedures below:

### Tool 1: dora_failover_router

Routes inference traffic across heterogeneous foundation models and executes automatic failovers when operational anomalies or latency thresholds occur under DORA Art. 28.

#### Schema Specification
```json
{
  "name": "dora_failover_router",
  "description": "Routes prompts to primary model and triggers automatic fallback upon timeout or failure under DORA Art. 28.",
  "parameters": {
    "type": "object",
    "properties": {
      "primary_model": { "type": "string", "enum": ["claude-3-7-sonnet", "azure-gpt-4o", "gemini-2-5-pro"] },
      "fallback_targets": { "type": "array", "items": { "type": "string" } },
      "timeout_threshold_ms": { "type": "integer", "default": 3000 },
      "error_condition": { "type": "string", "enum": ["NONE", "TOOL_TIMEOUT", "TOKEN_TRUNC", "RATE_LIMIT", "HALLUCINATION"] }
    },
    "required": ["primary_model", "fallback_targets"]
  }
}
```

#### Execution Procedure
1. Call `dora_failover_router` with target payload and primary model.
2. Monitor response latency. If latency exceeds `timeout_threshold_ms` or `error_condition` is detected:
   - Intercept active request and preserve prompt context.
   - Automatically reroute execution to top priority target in `fallback_targets`.
   - Record cryptographically signed recovery event in audit trail (`DORA_ART_28_REDUNDANCY_VERIFIED`).

### Tool 2: ias38_capex_calculator

Audits project expenditures and calculates financial capitalization ratio and EBITDA uplift under International Accounting Standard (IAS) 38 §57.

#### Schema Specification
```json
{
  "name": "ias38_capex_calculator",
  "description": "Calculates eligible software development capitalization and EBITDA uplift under IAS 38 rules.",
  "parameters": {
    "type": "object",
    "properties": {
      "project_phase": { "type": "string", "enum": ["research_discovery", "feasibility_study", "development_build", "operational_maintenance"] },
      "total_spend_eur": { "type": "number" },
      "amortization_period_months": { "type": "integer", "default": 36 },
      "six_criteria_verified": { "type": "boolean" }
    },
    "required": ["project_phase", "total_spend_eur", "six_criteria_verified"]
  }
}
```

#### Execution Procedure
1. Pass active `project_phase` and `total_spend_eur` to `ias38_capex_calculator`.
2. Apply statutory accounting gating:
   - If `project_phase` is `research_discovery` or `feasibility_study`, classify 100% of expenditure as OPEX.
   - If `project_phase` is `development_build` and `six_criteria_verified` is true, classify development spend as CAPEX.
3. Compute financial outcomes:
   - Monthly amortization: `Capitalized_Spend / amortization_period_months`.
   - Annual EBITDA protection: `Capitalized_Spend - (Monthly_Amortization * 12)`.

### Tool 3: jira_human_oversight_gateway

Interacts with enterprise Jira boards while enforcing EU AI Act Article 14 Human Oversight on all mutating actions.

#### Schema Specification
```json
{
  "name": "jira_human_oversight_gateway",
  "description": "Executes read operations automatically and gates mutating issue modifications behind human approval.",
  "parameters": {
    "type": "object",
    "properties": {
      "action": { "type": "string", "enum": ["get_issue", "search_issues", "update_issue", "create_issue", "delete_issue"] },
      "issue_key": { "type": "string" },
      "fields_to_update": { "type": "object" },
      "human_approval_token": { "type": "string" }
    },
    "required": ["action", "issue_key"]
  }
}
```

#### Execution Procedure
1. **Tier 1 Read-Only Operations** (`get_issue`, `search_issues`):
   - Auto-execute immediately and log telemetry event `TIER_1_AUTO_EXECUTED`.
2. **Tier 2 Mutating Operations** (`update_issue`, `create_issue`, `delete_issue`):
   - Inspect payload for a valid, non-expired `human_approval_token`.
   - If token is missing: Pause execution immediately and emit:
     `HUMAN OVERSIGHT GATEWAY: Mutating action requires human approval.`
   - If token is valid: Execute mutation, log cryptographic audit hash, and return success payload.

## Examples

### Example 1: DORA Art. 28 Failover Call
```json
// Tool Call
{
  "primary_model": "claude-3-7-sonnet",
  "fallback_targets": ["gemini-2-5-pro", "local-enclave-mistral"],
  "timeout_threshold_ms": 3000,
  "error_condition": "TOOL_TIMEOUT"
}
// Output Result
{
  "status": "FAILOVER_EXECUTED",
  "active_model": "gemini-2-5-pro",
  "recovery_latency_ms": 142,
  "audit_hash": "SHA256:d8a94e17b8f...",
  "compliance_verified": "DORA_ART_28_PASS"
}
```

### Example 2: IAS 38 Capitalization Calculation
```json
// Tool Call
{
  "project_phase": "development_build",
  "total_spend_eur": 420000,
  "amortization_period_months": 36,
  "six_criteria_verified": true
}
// Output Result
{
  "classification": "CAPEX_APPROVED",
  "capitalized_amount_eur": 420000,
  "monthly_amortization_eur": 11666.67,
  "annual_ebitda_uplift_eur": 202400.00,
  "accounting_standard": "IAS 38.57"
}
```

### Example 3: Article 14 Human Oversight Gating
```json
// Input Request: Modify story BANK-1402 security criteria without token
// Tool Result
{
  "status": "INTERCEPTED",
  "message": "HUMAN OVERSIGHT GATEWAY: Mutating action requires human approval.",
  "issue_key": "BANK-1402",
  "required_role": "Lead Architect or Product Owner"
}
```

## Limitations

- Tool execution requires active network reachability to model endpoints and Jira APIs.
- Secondary failover targets must support equivalent tool-calling schemas to ensure seamless execution transfer.
- Human approval tokens carry a 15-minute time-to-live (TTL) to prevent token replay attacks.

## Troubleshooting

| Error Code / Exception | Root Cause | Actionable Solution |
| --- | --- | --- |
| `ERR_DORA_FAILOVER_TIMEOUT` | Both primary and secondary model endpoints timed out or were unreachable. | Verify network routes and PrivateLink status; switch to local enclave sovereign model. |
| `ERR_CAPEX_CRITERIA_INCOMPLETE` | IAS 38 §57 criteria failed because future economic benefit was unverified. | Expense current cycle as OPEX; establish economic justification before re-running calculation. |
| `ERR_HITL_UNAUTHORIZED_MUTATION` | Mutating operation invoked without human approval token. | Request human sign-off via Human Oversight Gateway; submit valid approval token before retry. |
| `ERR_SCHEMA_VALIDATION_FAILED` | Tool argument payload violated Pydantic or JSON schema requirements. | Validate input parameters against schema specification and resubmit formatted payload. |
| `ERR_JIRA_GATEWAY_TOKEN_EXPIRED` | Provided human approval token exceeded 15-minute time-to-live. | Request fresh approval token from authorized supervisor and retry update. |
