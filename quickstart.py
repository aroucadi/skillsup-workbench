#!/usr/bin/env python3
"""
SkillsUp Workbench - Interactive Quickstart CLI
Zero external dependencies (Python 3 standard library only).
Works out-of-the-box on Windows, macOS, and Linux.
"""
import sys
import os
import subprocess
import webbrowser

REPO_DIR = os.path.dirname(os.path.abspath(__file__))
APP_DIR = os.path.join(REPO_DIR, "app")
CLOUD_DEMO_URL = "https://skillsup-workbench-592834219346.europe-west1.run.app"

def print_banner():
    print("\n" + "=" * 70)
    print("  SKILLSUP WORKBENCH // INTERACTIVE QUICKSTART CLI")
    print("=" * 70)
    print("  Flagship Path: Agile & Product Coach ➔ Governed AI Transformation Lead")
    print("  Execution Mode: Sovereign In-Memory (Zero API Keys Required Out-of-the-Box)")
    print("=" * 70)
    print("  [1] Launch Local Web Flight Deck      (http://localhost:5173)")
    print("  [2] Run Deterministic Milestone Audit (scripts/verify_pivot_milestones.py)")
    print("  [3] Audit Cryptographic Audit Ledger  (scripts/audit_compliance_hash.py)")
    print("  [4] Run DORA Art. 28 Resilience Audit (scripts/verify_dora_resilience.py)")
    print("  [5] Run Regression Test Suite         (npm test)")
    print("  [6] Open Live Hosted Cloud Demo       (Google Cloud Run)")
    print("  [7] View First-Time Setup FAQ         (docs/first-time-setup.md)")
    print("  [0] Exit")
    print("=" * 70)

def launch_local_app():
    print("\n[LAUNCH] Checking environment for Local Web Flight Deck...")
    node_modules = os.path.join(APP_DIR, "node_modules")
    
    # Check if npm is available
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    try:
        subprocess.run([npm_cmd, "--version"], capture_output=True, check=True)
    except Exception:
        print("[ERROR] 'npm' was not found in your PATH.")
        print("Please install Node.js 18+ from https://nodejs.org or use Option [5] for the Cloud Demo.")
        return

    if not os.path.exists(node_modules):
        print("[SETUP] Installing dependencies in ./app (one-time setup)...")
        subprocess.run([npm_cmd, "install"], cwd=APP_DIR)

    print("\n[LAUNCH] Arming flight deck on http://localhost:5173 ...")
    print("Press Ctrl+C anytime to stop.\n")
    try:
        subprocess.run([npm_cmd, "run", "dev"], cwd=REPO_DIR)
    except KeyboardInterrupt:
        print("\n[STOP] Flight deck stopped.")

def run_milestones_audit():
    print("\n[AUDIT] Running deterministic milestone verification...")
    script_path = os.path.join(REPO_DIR, "scripts", "verify_pivot_milestones.py")
    subprocess.run([sys.executable, script_path])

def run_crypto_audit():
    print("\n[CRYPTO] Verifying SHA-256 tamper-evident compliance ledger...")
    script_path = os.path.join(REPO_DIR, "scripts", "audit_compliance_hash.py")
    subprocess.run([sys.executable, script_path])

def run_dora_audit():
    print("\n[DORA] Verifying DORA Art. 28 Autonomous Resilience Harness...")
    script_path = os.path.join(REPO_DIR, "scripts", "verify_dora_resilience.py")
    subprocess.run([sys.executable, script_path])

def run_tests():
    print("\n[TESTS] Executing Vitest test suite...")
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    subprocess.run([npm_cmd, "test"], cwd=REPO_DIR)

def open_cloud_demo():
    print(f"\n[CLOUD] Opening hosted demo in your default web browser...")
    print(f"URL: {CLOUD_DEMO_URL}")
    webbrowser.open(CLOUD_DEMO_URL)

def view_first_time_faq():
    guide_path = os.path.join(REPO_DIR, "docs", "first-time-setup.md")
    if os.path.exists(guide_path):
        print("\n" + "-" * 70)
        with open(guide_path, "r", encoding="utf-8") as f:
            print(f.read())
        print("-" * 70)
    else:
        print("[WARN] Setup guide not found at docs/first-time-setup.md")

def main():
    while True:
        print_banner()
        try:
            choice = input("\nEnter your choice [0-7]: ").strip()
        except (KeyboardInterrupt, EOFError):
            print("\nExiting. Goodbye!")
            break

        if choice == "1":
            launch_local_app()
        elif choice == "2":
            run_milestones_audit()
        elif choice == "3":
            run_crypto_audit()
        elif choice == "4":
            run_dora_audit()
        elif choice == "5":
            run_tests()
        elif choice == "6":
            open_cloud_demo()
        elif choice == "7":
            view_first_time_faq()
        elif choice == "0":
            print("\nThank you for using SkillsUp Workbench. Happy building!")
            break
        else:
            print("\n[!] Invalid option. Please enter a number between 0 and 7.")

if __name__ == "__main__":
    main()
