<div align="center">

# SkillsUp Workbench
### The Open-Source Enterprise AI Flight Simulator

<h4>Practice DORA multi-model failovers, prompt red-teaming, and FinOps CapEx math in your browser — zero API keys, zero token burn, zero risk.</h4>

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Release](https://img.shields.io/github/v/release/aroucadi/skillsup-workbench?style=flat-square&color=blueviolet)](https://github.com/aroucadi/skillsup-workbench/releases)
[![CI](https://github.com/aroucadi/skillsup-workbench/actions/workflows/ci.yml/badge.svg)](https://github.com/aroucadi/skillsup-workbench/actions/workflows/ci.yml)
[![NVIDIA SkillEvaluator](https://img.shields.io/badge/NVIDIA%20SkillEvaluator-100%2F100%20Grade%20A-76B900.svg?style=flat-square&logo=nvidia)](SKILL.md)
[![Live Cockpit](https://img.shields.io/badge/Live%20Cockpit-Cloud%20Run-blue?style=flat-square&logo=googlecloud)](https://skillsup-workbench-592834219346.europe-west1.run.app)

<p>
  <a href="#-quickstart-3-ways-to-take-the-cockpit">Quickstart</a> &middot;
  <a href="#-system-architecture">Architecture</a> &middot;
  <a href="#-7-production-career-transition-paths">Paths Matrix</a> &middot;
  <a href="#-nvidia-skillevaluator-audit-perfect-100--100-grade-a">NVIDIA Audit</a> &middot;
  <a href="#-contributing">Contributing</a>
</p>

</div>

---

> [!NOTE]
> **The Core Axiom:**  
> **Pilots don't practice dual-engine failure on a live plane with 300 passengers.**  
> *Don't test enterprise AI governance on your production systems.*

SkillsUp Workbench is an open-source flight deck and universal agent skill (`SKILL.md`) that simulates live enterprise AI failures, multi-model failovers, and regulatory compliance audits right in your browser memory — **100% sovereign, zero API keys required, and zero cloud credit burn**.

---

![SkillsUp Workbench Flight Deck](assets/demo.gif)

---

## ⚡ Quickstart: 3 Ways to Take the Cockpit

<table><tbody><tr valign="top">
<td width="33%">

### 1. 🌐 Live Web Cockpit
**Zero Install · In-Browser Simulation**

Experience enterprise AI failovers directly in your browser with zero setup:

👉 **[Launch Live Cockpit](https://skillsup-workbench-592834219346.europe-west1.run.app)**

* Runs 100% in local browser memory.
* Practice DORA Art. 28 model failover (Claude ➔ Gemini ➔ Local Enclave).
* Calculate IAS 38 CapEx FinOps balance-sheet savings.

</td>
<td width="33%">

### 2. 💻 Local Quickstart
**3 Commands · Mac, Linux & Windows**

Clone and launch locally in under 30 seconds:

```bash
git clone https://github.com/aroucadi/skillsup-workbench.git
cd skillsup-workbench/app
npm install
npm run dev
```

Open `http://localhost:5173` to take the flight controls.

</td>
<td width="33%">

### 3. 🤖 Wire to Your Agent
**Claude Code, Cursor, Antigravity**

Install the standard agent skill into your coding assistant:

```bash
# Claude Code
git clone --depth 1 https://github.com/aroucadi/skillsup-workbench.git ~/.claude/skills/skillsup-workbench

# Google Antigravity
git clone --depth 1 https://github.com/aroucadi/skillsup-workbench.git ~/.gemini/config/skills/skillsup-workbench
```

</td>
</tr></tbody></table>

<details>
<summary><strong>Alternative run methods (Docker Compose, Python CLI, Windows/Unix scripts)</strong></summary>

#### Docker Compose
Run the fully packaged web app container locally on port `8080`:

```bash
docker compose up -d
```

#### Zero-Dependency Python CLI
Launch the terminal simulation runner (requires Python 3.10+, stdlib only):

```bash
python quickstart.py
```

#### Windows & Unix 1-Click Launchers
* **Windows:** Double-click `start.bat` or run `.\start.bat` in PowerShell.
* **Linux / macOS:** Run `chmod +x start.sh && ./start.sh`.

</details>

<details>
<summary><strong>Supported Agent Harnesses (Claude Code, Cursor, Antigravity, Codex, Pi)</strong></summary>

SkillsUp Workbench adheres strictly to the **Open Agent Skills Standard** (`standard: "open-agent-skills/v1"` in `SKILL.md`). You can install it into any compatible harness:

| Agent Harness | Installation Path / Command |
| :--- | :--- |
| **Claude Code** | `git clone https://github.com/aroucadi/skillsup-workbench.git ~/.claude/skills/skillsup-workbench` |
| **Google Antigravity** | `git clone https://github.com/aroucadi/skillsup-workbench.git ~/.gemini/config/skills/skillsup-workbench` |
| **Cursor / Windsurf** | Add repository path to `.cursorrules` or workspace skills directory |
| **OpenCode / Hermes / Pi** | Symlink repo root into your harness's discovery root directory |

</details>

---

## 🏗️ System Architecture

SkillsUp Workbench operates as a dual-surface architecture: an avionics browser cockpit running in local memory, paired with a universal agent skill driven by zero-dependency deterministic verifiers.

```mermaid
flowchart TD
    subgraph ClientCockpit["Avionics Cockpit (Browser Client)"]
        UI["Avionics Header (UTC Clock · Path Switcher · Floor Lock)"]
        Sidebar["Chassis Sidebar (5 Operational Bays)"]
        DAG["Code Evals DAG Bay (DORA Art. 28 Failover Engine)"]
        Radar["Broker Radar Bay (IAS 38 CapEx FinOps Calculator)"]
        Rack["Tactile Chassis Rack (Mechanical Switches · Flashcards)"]
        Audit["Cryptographic Audit Log (SHA-256 Merkle Ledger)"]
    end

    subgraph SimulationCore["Sovereign Simulation Engine (Local Memory)"]
        Registry["Career Path Registry (7 Extensible Paths)"]
        Chaos["Chaos Injection Engine (Latency · Drift · Jailbreaks)"]
        Crypto["W3C Web Crypto Subsystem (Tamper-Proof Ledger)"]
    end

    subgraph AgentHarness["Universal Agent Skill (Open Agent Skills Standard)"]
        SkillMD["SKILL.md (NVIDIA Audited 100/100 Grade A)"]
        PyVerify["Deterministic Verifier (verify_pivot_milestones.py)"]
        PyAudit["Cryptographic Verifier (audit_compliance_hash.py)"]
    end

    UI --> Registry
    Sidebar --> DAG & Radar & Rack & Audit
    DAG --> Chaos
    Audit --> Crypto
    SkillMD --> PyVerify & PyAudit
```

---

## 🎯 The Enterprise AI Dilemma (What Are We Transforming?)

Enterprise AI is currently trapped in a dangerous three-way standoff:
1. **The CEO & Board** are demanding immediate Generative AI deployment to stay competitive.
2. **Developers** are building fragile, unmonitored prompt wrappers with toy APIs that hallucinate and leak data.
3. **Legal, Compliance & Security** are slamming the emergency brakes over EU AI Act fines, DORA bank outages, and runaway cloud token bills.

**SkillsUp Workbench transforms all three dimensions into governed production capability:**

| Dimension | The Fragile Status Quo | The Governed AI Transformation |
| :--- | :--- | :--- |
| **👤 The Career** | Anxious Tech & Agile Leads watching routine coding & sprint tasks get automated by LLMs. | **Enterprise AI Systems Architect & Governance Lead** ($180k–$250k+ / 1,200€/day) who designs resilient AI stacks and signs off on C-suite deployments. |
| **⚙️ The Tech Stack** | Fragile "ChatGPT wrappers" that crash during provider outages or leak customer PII. | **DORA Article 28 Multi-Model Resilient Architecture** (Claude ➔ Gemini ➔ Local Enclave) with automated Promptfoo CI/CD gates. |
| **💶 The Balance Sheet** | Burning unpredictable monthly OpEx cloud token bills. | Capitalizing AI engineering as an **IAS 38 CapEx software asset** (+€202k/yr EBITDA relief). |

---

## 🗺️ 7 Production Career Transition Paths

SkillsUp Workbench is an **extensible platform** powered by a modular `CareerPath` registry (`app/src/data/paths/`). Every path is capped at **exactly 150 study hours** and backed by interactive flight simulator features and automated test suites:

| Path ID | Status | Origin Role | Target AI Architecture Role | Key Verifications & Simulators |
| :--- | :--- | :--- | :--- | :--- |
| **Path 01** *(Flagship)* | ✅ **Production Ready** | Agile & Tech Leadership | **Governed AI Systems Architect** | DORA Art. 28 failover, IAS 38 CapEx FinOps, Promptfoo CI/CD, IAPP AIGP |
| **Path 02** | ✅ **Production Ready** | Full-Stack / Backend Dev | **Autonomous Agent & Evals Architect** | MCP swarms, context caching economics, latency waterfalls |
| **Path 03** | ✅ **Production Ready** | QA & Test Automation Lead | **AI Red-Teaming & Security Specialist** | Prompt injection defense, jailbreak vector audits, OWASP Top 10 for LLMs |
| **Path 04** | ✅ **Production Ready** | Data Analyst / FinOps | **Enterprise AI Token Economist** | Token tier arbitrage, cache hit-rate optimization, GPU vs API unit economics |
| **Path 05** | ✅ **Production Ready** | DevOps & SRE Lead | **AI Platform SRE & Sovereign Inference Infrastructure Lead** | vLLM / TensorRT clusters, PagedAttention KV-cache saturation, DORA Art. 28 failover, GPU Xid chaos |
| **Path 06** | ✅ **Production Ready** | Product Manager / Owner (PM/PO) | **Cognitive Systems Product Architect & Agentic UX Strategist** | Non-deterministic architecture, eval-driven PRDs (Promptfoo/LangSmith), Generative UI intent grounding |
| **Path 07** | ✅ **Production Ready** | IT Auditor / GRC Specialist | **Statutory AI Compliance Auditor & Algorithmic Assurance Lead** | EU AI Act Annex III conformity & FRIA, ISO/IEC 42001 AIMS audits, statistical bias assurance (Fairlearn/EEOC 80%) |

---

## 🏆 NVIDIA SkillEvaluator Audit: Perfect 100 / 100 Grade A

SkillsUp Workbench has been independently audited using **NVIDIA’s Enterprise SkillEvaluator** (`v1.3.1`), achieving the highest quality score:

```text
              NVIDIA SkillEvaluator Validation Results
┌────────────────────────────────┬────────┬──────────────────────────────────────┐
│ Metric / Validator             │ Status │ Score / Details                      │
├────────────────────────────────┼────────┼──────────────────────────────────────┤
│ QUALITY SCORE                  │  PASS  │ 100.0 / 100 (Grade: A)               │
│ • Correctness                  │  PASS  │ 100 / 100                            │
│ • Discoverability              │  PASS  │ 100 / 100                            │
│ • Reliability                  │  PASS  │ 100 / 100                            │
│ • Efficiency                   │  PASS  │ 100 / 100                            │
│ PII & Local Identifiers Scan   │  PASS  │ Zero PII or private candidate data   │
│ Code Risk Analysis (Bandit)    │  PASS  │ Zero AST-level code vulnerabilities  │
│ Secrets Detection (Gitleaks)   │  PASS  │ Zero API keys or tokens leaked       │
│ Open Agent Skills Standard     │  PASS  │ Zero critical, high, or medium smells│
└────────────────────────────────┴────────┴──────────────────────────────────────┘
```

<details>
<summary><strong>Agent Harness Compatibility Verification Workpapers (7 of 7 Load Cleanly)</strong></summary>

```text
┌─ Harness compatibility · skillsup-workbench ────────────────────────────────┐
│  ✓ claude-code   ✓ codex   ✓ copilot-cli   ✓ hermes   ✓ openclaw   ✓        │
│  opencode   ✓ pi                                                            │
│                                                                             │
│  ✓ claude-code  loads cleanly                                               │
│  ✓ codex        loads cleanly                                               │
│  ✓ copilot-cli  loads cleanly                                               │
│  ✓ hermes       loads cleanly                                               │
│  ✓ openclaw     loads cleanly                                               │
│  ✓ opencode     loads cleanly                                               │
│  ✓ pi           loads cleanly                                               │
└───────────────────────────────────────────────────────────── ✓ 7 of 7 load ─┘
```

</details>

---

## 🧭 Key Avionics Flight Simulator Bays

* **DORA Art. 28 Failover Simulation:** In the `Code Evals DAG Bay`, inject chaos (`TOOL_TIMEOUT` 5000ms stall) to watch traffic automatically reroute: Primary (`Claude 3.7`) ➔ Secondary (`Gemini 2.5`) ➔ Air-gapped (`Local Enclave`).
* **IAS 38 CapEx FinOps Amortization:** Compute balance-sheet capitalization vs. OpEx burn in real time in the `Broker Radar Bay`.
* **Tactile DIN-Rail Hardware Rack:** Physical mechanical switch UI for Pomodoro study blocks, flashcard drills, and chaos injection.
* **Chained Cryptographic Audit Ledger:** Native browser Web Crypto API (`SHA-256`) linking completed milestones into tamper-evident compliance proof.

---

## 🔑 FAQ: Zero-Key Sovereign Architecture

> **THE SHORT ANSWER: NO.**  
> You do **NOT** need an Anthropic account, an OpenAI key, a credit card, or a cloud billing setup.

<details>
<summary><strong>Read full security & privacy details</strong></summary>

* **Sovereign In-Memory Execution:**  
  The entire platform executes **100% locally in browser memory**. It acts like an airplane flight simulator: practice emergency multi-model failovers, latency chaos, and regulatory compliance audits without spending a single penny on AI tokens.
* **Optional BYOK (Bring Your Own Key):**  
  If you want live model verification, click **`[KEY: SOVEREIGN]`** in the top navigation bar and paste your Anthropic, Gemini, or OpenAI key.  
  * **Privacy Guarantee:** Keys are stored **strictly in your browser's local memory (`localStorage`)**. They are **never** transmitted to any server, database, or telemetry proxy.

</details>

---

## 🤝 Contributing

We welcome community contributions! Please read our [Contributing Guide](CONTRIBUTING.md) to get started.

```bash
# Verify local suite before submitting a PR
cd app
npm test
npm run build
cd ..
python scripts/verify_pivot_milestones.py
python scripts/audit_compliance_hash.py
```

See also our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 🔒 Security

For vulnerability disclosures and security policies, please see [SECURITY.md](SECURITY.md).  
SkillsUp Workbench enforces strict Content Security Policies (CSP) and zero server-side telemetry.

---

## 💬 Support

Community support is provided through [GitHub Discussions](https://github.com/aroucadi/skillsup-workbench/discussions) and [GitHub Issues](https://github.com/aroucadi/skillsup-workbench/issues). See [SUPPORT.md](SUPPORT.md).

---

## 📜 Releases & Changelog

See [CHANGELOG.md](CHANGELOG.md) for full version history and release notes.

---

## 📈 Star History

<div align="center">
  <a href="https://star-history.com/#aroucadi/skillsup-workbench&Date">
    <img src="https://api.star-history.com/chart?repos=aroucadi/skillsup-workbench&type=Date" alt="Star History Chart" width="700"/>
  </a>
</div>

---

## 📄 License

Licensed under the [Apache License, Version 2.0](LICENSE).  
Copyright (c) 2026 SkillsUp Workbench Contributors.
