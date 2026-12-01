# VHS Recording Tape for SkillsUp Workbench
# Output: assets/demo.gif
# Tool: https://github.com/charmbracelet/vhs

Output assets/demo.gif

Set FontSize 14
Set Width 1200
Set Height 600
Set Padding 20
Set Theme "Catppuccin Mocha"

Type "python3 scripts/verify_pivot_milestones.py"
Enter
Sleep 2s

Type "python3 scripts/audit_compliance_hash.py"
Enter
Sleep 2s

Type "npm test"
Enter
Sleep 3s
