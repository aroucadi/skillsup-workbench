# Contributing to SkillsUp Workbench

Thank you for your interest in contributing to **SkillsUp Workbench**! Whether you are adding a new career transition path, creating evaluation rubrics, refining avionics UI components, or optimizing agent skills, your contributions are welcome.

---

## 📜 Core Principles & Quality Standards

All contributions to SkillsUp Workbench must satisfy the **NVIDIA Enterprise Skill Standards** and the **Open Agent Skills Standard**:

1. **Zero Personal PII:** Never commit candidate-specific resumes, personal emails, or private phone numbers. All transition paths must use generic persona models.
2. **Deterministic Verification:** Every new path or skill script must run using the **Python 3 standard library** (zero external `pip` dependencies) and return explicit exit codes (`0` = Pass, `1` = Findings, `2` = Error).
3. **Bounded Token Budget:** `SKILL.md` files must remain strictly under **500 lines** (target: 80–200 lines) with valid YAML frontmatter. Deep reference materials belong in `references/` or `docs/`.
4. **Anti-Generic UI / Industrial Avionics:** Maintain our tactile **Industrial Avionics / Flight Deck** design language (Space Grotesk + JetBrains Mono, mechanical DIN-rail depression, WCAG 2.1 AA $\ge 48\text{px}$ touch targets).
5. **Zero Compiler Warnings or Broken Types:** All TypeScript code must compile cleanly (`tsc -b`), pass linter checks, and pass all unit tests (`npm test`).

---

## 🛠️ Contribution Workflow

### 1. Set Up Your Local Workspace
```bash
git clone https://github.com/aroucadi/skillsup-workbench.git
cd skillsup-workbench
git checkout -b feat/your-feature-name
```

### 2. Define a New Career Path (Optional)
To contribute a new transition path (e.g., *DevOps ➔ AI Platform Engineer*):
1. Create a path manifest under `app/src/data/paths/yourPath.ts` implementing the `CareerPath` interface from `app/src/types.ts`.
2. Register your path in `app/src/data/paths/index.ts`.
3. Add a companion Vitest suite in `app/src/tests/yourPath.test.ts` verifying:
   - Total curriculum hours strictly capped at $\le 150\text{h}$.
   - Milestone completed hours $\le$ total hours.
   - All required syllabus domains and flashcard drills are populated.

### 3. Run Verification Gates
Before opening a Pull Request, run the local verification suite:

```bash
# 1. Run Web App Tests & Build
npm test
npm run build

# 2. Run Open Agent Skills Standard Audit
python3 ~/.gemini/config/skills/skill-forge/scripts/audit_skill_repo.py .

# 3. (Optional) Run NVIDIA SkillEvaluator
cd ../SkillEvaluator
./skilleval.bat quality-check "../skillsup-workbench"
```

### 4. Submit Your Pull Request
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`).
- Fill out the [Pull Request Template](.github/pull_request_template.md).
- Ensure all CI status checks are green.

---

## 📄 License
By contributing to SkillsUp Workbench, you agree that your contributions will be licensed under the [Apache License, Version 2.0](LICENSE).
