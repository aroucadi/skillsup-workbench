# First-Time Setup & Execution Guide (For Anyone)

Welcome to **SkillsUp Workbench**! Whether you are an enterprise software engineer, an Agile/Product leader, or a technology consultant transitioning into AI Governance & Architecture, this guide will get you up and running locally in under **60 seconds**.

---

## ⚡ Step 1: Choose How You Want to Run

### Method A: 1-Click Double-Click (Windows)
1. Clone or download the repository:
   ```bash
   git clone https://github.com/aroucadi/skillsup-workbench.git
   cd skillsup-workbench
   ```
2. Double-click the file named **`start.bat`**.
3. Your browser will automatically open to `http://localhost:5173`. That's it!

---

### Method B: Standard 3-Command Terminal (Mac / Linux / Windows)
```bash
git clone https://github.com/aroucadi/skillsup-workbench.git
cd skillsup-workbench
npm run dev
```
Open your browser to: **`http://localhost:5173`**

---

### Method C: Docker (No Node.js or npm Required)
If you don't have Node.js installed on your machine:
```bash
git clone https://github.com/aroucadi/skillsup-workbench.git
cd skillsup-workbench
docker compose up
```
Open your browser to: **`http://localhost:8080`**

---

### Method D: Zero Install (Instant Cloud Access)
If you just want to test the interactive flight deck right now without downloading anything:
👉 **[Open the Live Google Cloud Run Demo](https://skillsup-workbench-592834219346.europe-west1.run.app)**

---

## 🔑 Step 2: "Do I Need a Claude or Gemini API Key?"

> **THE SHORT ANSWER: NO.**
> You do **NOT** need an Anthropic Claude account, an OpenAI key, a Google Cloud account, or a credit card to run this workbench.

### How it works out-of-the-box (Sovereign In-Memory Mode):
* All DORA Article 28 failover stress tests, Promptfoo DAG evaluation chains, IAS 38 CapEx FinOps amortization calculators, and SHA-256 cryptographic ledgers run **100% locally in browser memory**.
* It acts like an **airplane flight simulator**: you can practice emergency model failovers, latency chaos, and regulatory compliance audits without spending a single penny on AI tokens.

---

## 🧭 Step 3: Where Do I Put My Key if I WANT to Connect Live Models?

If you already have your own **Anthropic Claude API key** (`sk-ant-...`), **Google Gemini key** (`AIza...`), or **OpenAI key** (`sk-...`), you can optionally connect them:

```
┌────────────────────────────────────────────────────────────────────────┐
│  SKILLSUP WORKBENCH // FLIGHT DECK     [UTC: 18:30Z]   [KEY: SOVEREIGN]│ ◄── Click here!
└────────────────────────────────────────────────────────────────────────┘
```

1. Look at the top-right navigation bar of the application.
2. Click the button that says: **`[KEY: SOVEREIGN]`**.
3. A modal titled **"API KEY ARCHITECTURE // BYOK ENGINE"** will pop up.
4. Paste your key into the corresponding field (e.g. `Anthropic Claude API Key`).
5. Click **`[TEST KEY]`** right next to the field:
   * The app will perform an immediate live round-trip ping to the provider.
   * If valid, you'll see a green confirmation: `✓ Live Claude 3.5 Haiku ping successful! Key is valid.`
6. Click **`SAVE CONFIG`**:
   * The top button will switch from `[KEY: SOVEREIGN]` to **`[🟢 KEY: LIVE BYOK]`**.

### 🔒 Where is my key stored? Is it safe?
* **100% Local Privacy:** Your key is stored **only in your browser's local memory (`localStorage`)**.
* It is **NEVER** sent to our servers, any proxy, or any telemetry service.
* To remove your key at any time, open the modal and click **`CLEAR KEYS`**.

---

## 🎯 Step 4: 3 Cool Things to Try in Your First 2 Minutes

### 1. Trigger a Live DORA Art. 28 Failover
* In the left sidebar, click **`Code Evals DAG`**.
* Look at the bottom right box titled **`CHAOS INJECTION BANK`**.
* Click **`TOOL_TIMEOUT`** (5000ms stall).
* Watch the **FAILOVER TARGET** dynamically switch from `CLAUDE 3.7` ➔ `GEMINI 2.5` in real time, simulating an emergency ICT failover.

### 2. Calculate IAS 38 CapEx FinOps Balance Sheet Uplift
* In the left sidebar, click **`Broker Radar`**.
* Explore the executive CAC40 advisory mandates and observe how capitalizing AI software development under **IAS 38** produces **+€202,400 / yr EBITDA relief** compared to pure OPEX burn.

### 3. Inspect the Tamper-Proof Cryptographic Ledger
* Scroll down to the bottom of the page.
* Every milestone transition, chaos test, and study session generates a **SHA-256 Merkle hash** verifying complete audit integrity.

---

## 🛠️ Troubleshooting & Support

* **Port 5173 already in use?**
  Run `npm run dev -- --port 5174` or choose another free port.
* **Want to reset to a factory state?**
  In the left sidebar, click **`Resource Vault`** and click **`Reset Defaults`**.
* **Have feedback or ideas?**
  Open an issue or submit a pull request on GitHub: [https://github.com/aroucadi/skillsup-workbench](https://github.com/aroucadi/skillsup-workbench).
