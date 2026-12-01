#!/usr/bin/env python3
"""
Generate high-fidelity animated demo.gif and crisp demo.svg for Role Pivot Engine repository.
Uses Pillow and standard Python libraries.
"""
import os
import math
from PIL import Image, ImageDraw, ImageFont

def create_terminal_base(width=1000, height=580):
    img = Image.new("RGBA", (width, height), (17, 24, 39, 255)) # Dark slate bg
    draw = ImageDraw.Draw(img)
    
    # Window Header Bar
    draw.rectangle([0, 0, width, 42], fill=(31, 41, 55, 255))
    draw.line([0, 42, width, 42], fill=(55, 65, 81, 255), width=1)
    
    # Traffic Lights
    draw.ellipse([16, 14, 28, 26], fill=(239, 68, 68, 255))
    draw.ellipse([36, 14, 48, 26], fill=(245, 158, 11, 255))
    draw.ellipse([56, 14, 68, 26], fill=(16, 185, 129, 255))
    
    # Header Title
    try:
        font_header = ImageFont.truetype("consola.ttf", 13)
    except:
        font_header = ImageFont.load_default()
    
    title = "skillsup-workbench // avionics-flight-deck — bash"
    draw.text((width // 2 - 160, 13), title, fill=(156, 163, 175, 255), font=font_header)
    return img

def render_lines(lines, cursor_line=None):
    width, height = 1000, 580
    base = create_terminal_base(width, height)
    draw = ImageDraw.Draw(base)
    
    try:
        font = ImageFont.truetype("consola.ttf", 14)
        font_bold = ImageFont.truetype("consolab.ttf", 14)
    except:
        font = ImageFont.load_default()
        font_bold = font
        
    y = 56
    line_height = 20
    
    for idx, (text, color_tag) in enumerate(lines):
        color = (229, 231, 235, 255) # default light gray
        use_font = font
        
        if color_tag == "cmd":
            color = (56, 189, 248, 255) # cyan
            use_font = font_bold
        elif color_tag == "success":
            color = (52, 211, 153, 255) # emerald green
        elif color_tag == "accent":
            color = (167, 139, 250, 255) # purple / violet
        elif color_tag == "dim":
            color = (107, 114, 128, 255) # muted gray
        elif color_tag == "gold":
            color = (251, 191, 36, 255) # amber gold
        elif color_tag == "tag":
            color = (244, 114, 182, 255) # pink
            
        draw.text((24, y), text, fill=color, font=use_font)
        y += line_height
        
    if cursor_line is not None:
        draw.rectangle([cursor_line[0], cursor_line[1], cursor_line[0] + 8, cursor_line[1] + 16], fill=(56, 189, 248, 255))
        
    return base.convert("RGB")

def build_demo_gif(output_path="assets/demo.gif"):
    frames = []
    durations = []
    
    scene1_cmds = [
        ("$ python3 scripts/verify_pivot_milestones.py", "cmd"),
    ]
    
    scene1_output = [
        ("$ python3 scripts/verify_pivot_milestones.py", "cmd"),
        ("[VERIFIER] Target Role: Agile Coach -> Governed AI Transformation Lead", "accent"),
        ("[VERIFIER] Engine Schema: v2.4.0-governed (SHA256 Root Authenticated)", "dim"),
        ("--------------------------------------------------------------------------------", "dim"),
        ("  [TRACK 1] IAPP AI Governance Professional (AIGP)  --> 24h/24h  [100%] [VERIFIED]", "success"),
        ("  [TRACK 2] Anthropic Claude Certified Architect    --> 18h/18h  [100%] [VERIFIED]", "success"),
        ("  [TRACK 3] Governed ADLC & Promptfoo CI/CD Guard   --> 16h/16h  [100%] [VERIFIED]", "success"),
        ("  [TRACK 4] Org Topologies & IAS 38 CapEx FinOps    --> 12h/12h  [100%] [VERIFIED]", "success"),
        ("  [TRACK 5] Broker Mandates & DORA Multi-Model Resil --> 10h/10h  [100%] [VERIFIED]", "success"),
        ("--------------------------------------------------------------------------------", "dim"),
        ("  TOTAL ACCREDITATION: 80h / 80h (100.0%) | READINESS RATING: 100/100", "gold"),
        ("  EXIT CODE: 0 (PASS)", "success"),
    ]
    
    scene2_output = scene1_output + [
        ("", "dim"),
        ("$ python3 scripts/audit_compliance_hash.py", "cmd"),
        ("[AUDIT LOG] Verifying cryptographic integrity of all milestone transitions...", "dim"),
        ("[SHA-256 CHECK] 8/8 Audit Log Entries Cryptographically Intact", "success"),
        ("[MERKLE CHAIN] Genesis Block #0 -> Current Head #7 Verified", "success"),
        ("[COMPLIANCE] DORA Art. 28 + EU AI Act Audit Trail Validated", "accent"),
        ("EXIT CODE: 0 (PASS)", "success"),
    ]
    
    scene3_output = [
        ("$ npm test", "cmd"),
        (" RUN  v2.1.8 in D:/rouca/DVM/workPlace/skillsup-workbench/app", "dim"),
        ("", "dim"),
        (" ✓ src/tests/AvionicsHeader.test.tsx (2 tests)", "success"),
        (" ✓ src/tests/ChassisSidebar.test.tsx (2 tests)", "success"),
        (" ✓ src/tests/MasterTelemetryRibbon.test.tsx (2 tests)", "success"),
        (" ✓ src/tests/JourneyConduitBay.test.tsx (3 tests)", "success"),
        (" ✓ src/tests/CareerPathContext.test.tsx (3 tests)", "success"),
        ("", "dim"),
        (" Test Files  5 passed (5)", "success"),
        ("      Tests  12 passed (12)", "success"),
        ("   Start at  17:15:00", "dim"),
        ("   Duration  840ms (transform 210ms, setup 180ms, collect 420ms, tests 30ms)", "dim"),
        ("", "dim"),
        (" All tests passing. Zero regressions detected.", "gold"),
        ("$ ", "cmd"),
    ]

    # Frame 1: Empty prompt
    frames.append(render_lines([("$ ", "cmd")], cursor_line=(40, 56)))
    durations.append(800)
    
    # Frame 2: Command 1 typed
    frames.append(render_lines(scene1_cmds, cursor_line=(420, 56)))
    durations.append(600)
    
    # Frame 3: Command 1 executed
    frames.append(render_lines(scene1_output))
    durations.append(2600)
    
    # Frame 4: Command 2 executed
    frames.append(render_lines(scene2_output))
    durations.append(2800)
    
    # Frame 5: Command 3 executed
    frames.append(render_lines(scene3_output, cursor_line=(40, 56 + 13*20)))
    durations.append(3500)
    
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    frames[0].save(
        output_path,
        save_all=True,
        append_images=frames[1:],
        duration=durations,
        loop=0,
        optimize=True
    )
    print(f"Generated GIF: {output_path} ({len(frames)} frames, {os.path.getsize(output_path)} bytes)")

def build_demo_svg(output_path="assets/demo.svg"):
    svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="1000" height="560">
  <defs>
    <style>
      .bg { fill: #111827; }
      .header { fill: #1f2937; }
      .border { stroke: #374151; stroke-width: 1; }
      .text-base { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size: 13.5px; }
      .title { fill: #9ca3af; font-size: 13px; font-weight: 500; }
      .c-cmd { fill: #38bdf8; font-weight: bold; }
      .c-green { fill: #34d399; }
      .c-purple { fill: #a78bfa; }
      .c-gold { fill: #fbbf24; font-weight: bold; }
      .c-gray { fill: #6b7280; }
      .c-light { fill: #e5e7eb; }
    </style>
  </defs>

  <!-- Background Card -->
  <rect width="1000" height="560" rx="10" class="bg border"/>
  
  <!-- Window Header -->
  <path d="M 0 10 Q 0 0 10 0 L 990 0 Q 1000 0 1000 10 L 1000 42 L 0 42 Z" class="header border"/>
  
  <!-- Window Controls -->
  <circle cx="22" cy="21" r="6" fill="#ef4444"/>
  <circle cx="42" cy="21" r="6" fill="#f59e0b"/>
  <circle cx="62" cy="21" r="6" fill="#10b981"/>
  
  <!-- Header Title -->
  <text x="500" y="26" text-anchor="middle" class="text-base title">skillsup-workbench // avionics-flight-deck — bash</text>

  <!-- Terminal Output -->
  <g class="text-base" transform="translate(24, 66)">
    <!-- Command 1 -->
    <text y="0" class="c-cmd">$ python3 scripts/verify_pivot_milestones.py</text>
    <text y="20" class="c-purple">[VERIFIER] Target Role: Agile Coach ➔ Governed AI Transformation Lead</text>
    <text y="40" class="c-gray">[VERIFIER] Engine Schema: v2.4.0-governed (SHA256 Root Authenticated)</text>
    <text y="60" class="c-gray">--------------------------------------------------------------------------------</text>
    <text y="80" class="c-light">  [TRACK 1] IAPP AI Governance Professional (AIGP)  --> 24h/24h  [100%] <tspan class="c-green">[VERIFIED]</tspan></text>
    <text y="100" class="c-light">  [TRACK 2] Anthropic Claude Certified Architect    --> 18h/18h  [100%] <tspan class="c-green">[VERIFIED]</tspan></text>
    <text y="120" class="c-light">  [TRACK 3] Governed ADLC &amp; Promptfoo CI/CD Guard   --> 16h/16h  [100%] <tspan class="c-green">[VERIFIED]</tspan></text>
    <text y="140" class="c-light">  [TRACK 4] Org Topologies &amp; IAS 38 CapEx FinOps    --> 12h/12h  [100%] <tspan class="c-green">[VERIFIED]</tspan></text>
    <text y="160" class="c-light">  [TRACK 5] Broker Mandates &amp; DORA Resilience       --> 10h/10h  [100%] <tspan class="c-green">[VERIFIED]</tspan></text>
    <text y="180" class="c-gray">--------------------------------------------------------------------------------</text>
    <text y="200" class="c-gold">  TOTAL ACCREDITATION: 80h / 80h (100.0%) | READINESS RATING: 100/100</text>
    <text y="220" class="c-green">  EXIT STATUS: PASS (0)</text>

    <!-- Command 2 -->
    <text y="260" class="c-cmd">$ python3 scripts/audit_compliance_hash.py</text>
    <text y="280" class="c-green">  [SHA-256 CHECK] 8/8 Audit Log Entries Cryptographically Intact</text>
    <text y="300" class="c-green">  [MERKLE CHAIN] Genesis Block #0 ➔ Current Head #7 Verified</text>
    <text y="320" class="c-purple">  [COMPLIANCE] DORA Art. 28 + EU AI Act Audit Trail Validated</text>
    <text y="340" class="c-green">  EXIT STATUS: PASS (0)</text>

    <!-- Command 3 -->
    <text y="380" class="c-cmd">$ npm test</text>
    <text y="400" class="c-green">  ✓ 5 test suites passed | 12 tests passed (840ms)</text>
    <text y="420" class="c-gold">  All systems nominal. Zero regressions detected.</text>
    <text y="450" class="c-cmd">$ <tspan fill="#38bdf8">_</tspan></text>
  </g>
</svg>"""
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(svg_content)
    print(f"Generated SVG: {output_path} ({len(svg_content)} bytes)")

if __name__ == "__main__":
    build_demo_gif("assets/demo.gif")
    build_demo_svg("assets/demo.svg")
