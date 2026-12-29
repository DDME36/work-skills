---
name: ddme-thai-studio
description: "Personal Thai engineering & visual communication studio skill. Use whenever creating or refining Thai documents, PDF briefs, executive summaries, SVG charts/diagrams, HTML one-pagers, websites, dashboards, PowerPoint outlines, or interactive 3D WebGL2 (Three.js) product/material viewers. Enforces pre-flight clarification (ask before guessing), natural Thai copy (Thai Humanizer), frameless subtractive layout, Google Fonts Thai standard (Sarabun, Bai Jamjuree, K2D, Mali), auto-hybrid color tones, anti-AI-slop web UI craft, and visual QA before delivery."
---

# DDME Thai Studio (v1.0)

Core personal workflow for clear, frameless, natural-Thai engineering documents, diagrams, charts, and interactive 3D WebGL2 viewers.

## 1. Pre-flight Clarification & Gap Check (Ask Before Guessing)

Before building any deliverable, check whether missing information would change the structure:

- **Ask first (max 2–4 concise questions with options)** ONLY when a gap changes the whole output:
  - Unclear audience or decision goal (e.g. executive approval vs. shop-floor brief).
  - Unclear target deliverable format (PDF, PPTX, 3D HTML, or plain text).
  - Conflicting numbers, units, or specifications across source files.
- **Proceed without nagging** when the request is a quick edit or enough facts exist to draft cleanly. Mark non-blocking missing facts visibly as `รอยืนยัน` — **never invent numbers, disclaimers, or scope boundaries**.
- **Raw data intake (Gap Check):** When given mixed raw inputs (tables, photos, chat logs), briefly separate what is **confirmed** vs. **missing/unconfirmed** before finalizing.
- **No silent assumptions:** Do not add unrequested labels (such as "for vendor", "OPEN ZONE", or old process steps) without asking in one short line first.

## 2. Auto-Hybrid Tone, Color & Google Fonts Policy

Pick tone and font automatically from the job — the user should never need to specify hex codes unless they want a custom brand color. Use **one font family per deliverable** (never mix Thai and Latin font families).

| Job Type | Tone & Palette | Google Font (Primary) | Offline Fallback |
|---|---|---|---|
| Formal report, executive brief, spec, proposal | **Formal Crisp:** Pure white `#FFFFFF`, ink `#0F1F33`, single accent `#1B365D` (≤ 5% area) | `Sarabun` or `K2D` | `'Noto Sans Thai', 'Tahoma', sans-serif` |
| Process flow, data chart, technical brief, 3D viewer, dashboard | **Explainer Clean:** Pure white `#FFFFFF`, 4 role colors (`#162D45` main, `#006C68` ok/loop, `#B3561E` material/open, `#24568A` split/manual) | `Bai Jamjuree` | `'Noto Sans Thai', 'Tahoma', sans-serif` |
| Fun / friendly web page, card, light explainer | **Playful Bright:** Clean light ground + max 2 bright primary colors | `Mali` | `'Noto Sans Thai', 'Tahoma', sans-serif` |

- Use **only weights `400` and `700`** (avoid `500`/`600` which render inconsistently in Thai PDF exports).
- Never split a number from its unit (`white-space: nowrap` on `25 กก.`, `3.0 ชม.`).

## 3. Delivery Format Rules (Source vs. Final Deliverable)

- **Formal documents / briefs / reports:** Author in **HTML + inline SVG**, then export and deliver as **`.pdf`** (never send raw `.html` as a formal document).
- **Editable slide decks:** Deliver native **`.pptx`** (pair with `ppt-master` or `pptx` skill; specify installed Thai font such as `Sarabun` / `Bai Jamjuree` / `Leelawadee UI`).
- **3D materials / packaging / interactive viewers:** Deliver as a **single self-contained offline `.html`** (WebGL2 via Three.js — never require external CDNs or WebGPU for general sharing). Bundle alongside `.pdf` in a `.zip` when sending externally.
- **2D diagrams for PDF/print:** Author as crisp inline **SVG** (never blurry raster screenshots).

## 4. Progressive Reference Map (Read Only What the Task Needs)

- **Thai writing / polishing / summarizing:** Read `references/thai-humanizer.md`.
- **Documents, charts, process flows, frameless layout:** Read `references/frameless-docs-svg.md` and inspect matching files in `examples/`:
  - `examples/bar-chart-frameless.svg` (true-to-scale bar chart)
  - `examples/process-flow-frameless.svg` (explainer process flow with real equipment shapes)
  - `examples/formal-flow-single-accent.svg` (formal 90° orthogonal flow, single `#1B365D` accent)
- **Websites, landing pages, web apps & dashboards:** Read `references/web-ui-rules.md` (surface modes, anti-AI-slop craft, 4-pass UI audit).
- **3D WebGL2 viewers (Three.js):** Read `references/3d-viewer-ux.md` (and load only needed specialist skills from `threejs-skills`: `fundamentals`, `geometry`, `materials`, `textures`, `lighting`, `labels`, `interaction`, `animation`).

## 5. Mandatory Visual QA Before Delivery

Never claim a file is ready without checking the rendered output:

1. **PDF / HTML documents:** Export PDF → render every page to PNG (`pdftoppm -png -r 150`) → visually inspect for clipped Thai vowels/tone marks, overlapping labels, orphan headings, or page spillover.
2. **SVG charts & diagrams:** Verify zero text-on-line collisions, base-0 bar scale, horizontal legend alignment, and exact number reconciliation against the source table.
3. **3D HTML viewers:** Open in headless Chromium (Playwright) → confirm `Console errors = 0`, objects rest solidly on ground/pallet (nothing floating), labels do not block the model, and UI controls work.
4. **Honest reporting:** If a check cannot be run in the current environment, state clearly what was and was not verified.
