# Security Policy

The SkillsUp Workbench team takes security, user privacy, and data sovereignty seriously.

---

## 🛡️ Sovereign Privacy Architecture

SkillsUp Workbench is designed as a **100% sovereign, client-side application**:

1. **Zero Remote Data Exfiltration:**
   All career data, simulation logs, Pomodoro timers, and flashcard progress are stored exclusively in your browser's local storage (`localStorage`). No database, telemetry proxy, or tracking server is contacted.

2. **Client-Side BYOK Isolation:**
   If you choose to use the Bring Your Own Key (BYOK) modal for Anthropic Claude, Google Gemini, or OpenAI:
   - Your API keys are stored **strictly in your browser (`localStorage`)**.
   - Outbound requests connect **directly** from your browser to official provider endpoints over TLS (`api.anthropic.com`, `generativelanguage.googleapis.com`, `api.openai.com`).
   - Keys are **never** transmitted to or logged by our Cloud Run host server.

3. **Content Security Policy (CSP):**
   Our Nginx production headers enforce strict Content Security Policies, restricting outbound connections exclusively to verified AI provider endpoints.

---

## 🚨 Reporting a Vulnerability

If you discover a security vulnerability, credential leak, or Content Security Policy bypass in SkillsUp Workbench:

- **Do NOT open a public GitHub issue.**
- Please report the issue privately by emailing **security@skillsup-workbench.org** or contacting the lead maintainer directly via GitHub Security Advisories.
- Please include:
  - A description of the vulnerability and its potential impact.
  - Step-by-step reproduction instructions or a minimal proof of concept.
  - Affected browsers, harnesses, or runtime environments.

### Response Timeline
- **Initial Response:** Within 48 hours.
- **Triage & Status Update:** Within 5 business days.
- **Resolution & Release:** We aim to release a patched version within 14 days of triage.

---

## 🔒 Automated Security Audits

Every release of SkillsUp Workbench is scanned by:
- **Gitleaks** for private key and secret detection.
- **Bandit** for AST-level Python code risk analysis.
- **NVIDIA SkillEvaluator** for cross-harness security and PII compliance.
