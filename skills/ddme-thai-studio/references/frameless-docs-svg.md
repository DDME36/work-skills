# Frameless Document Layout & SVG Craft Rules

Combines the **Subtractive Layout Rule** (no unnecessary boxes or meta-chrome) with crisp Thai typography and high-clarity inline SVGs.

## 1. Subtractive Layout (Frameless by Default)

- **No box-in-box nesting:** Place charts, tables, and process diagrams **directly on the clean white page**. Do not wrap every section in a rounded card with borders and shadows.
- **Use whitespace and subtle hairlines (`#E2E8F0` / `#CBD5E1`)** to separate sections and table rows instead of heavy rectangles.
- **No decorative gray eyebrows:** Do not put `SECTION 03 · ...` or `DOC-04 · ...` above every heading. Cover the eyebrow with your hand — if the main heading still makes sense alone, delete the eyebrow.
- **Finding-first headings:** Write what the reader needs to know (`เข้าเครื่องยกได้ 60 ถุงเต็ม อีก 2 ถุงแกะแบ่ง`) rather than generic labels (`ข้อมูลวัตถุดิบ`).
- **Hierarchy by spacing & weight first:** Use generous top margin (`36–52px` between major sections) and `700` bold vs `400` regular before adding color or boxes.

## 2. Color Tokens (Auto-Hybrid)

### A. Formal Crisp (Reports, Proposals, Executive Briefs)
- Paper: `#FFFFFF`
- Ink primary: `#0F1F33` · Secondary: `#475569` · Muted: `#64748B` · Hairline: `#CBD5E1`
- Single focal accent (≤ 5% of page): `#1B365D` (soft fill `#EEF2F7`)
- *(Note: Use warm parchment `#F5F4ED` only if the user explicitly asks for an editorial/book feel.)*

### B. Explainer Clean (Technical Briefs, Process Flows, Multi-Series Charts)
- Paper: `#FFFFFF`
- Ink / Main flow: `#162D45` · Secondary text: `#4F6478` · Hairline: `#D2DCE4`
- Role colors (1 color = 1 meaning):
  - `#006C68` (soft `#EAF4F3`) — Confirmed / OK / Return loop
  - `#B3561E` (soft `#FDF3EC`) — Material / Open scope / Over-limit highlight
  - `#24568A` (soft `#EEF5FC`) — Secondary branch / Manual dosing / Partial bag
  - `#B42318` (soft `#FEF1EF`) — Hard limit / Alert (`> 150 cm`)

### C. Playful Bright (Fun Web / Cards with `Mali`)
- Clean light ground (`#FFFFFF` or `#FAFBFD`) + max 2 bright primary accents.

## 3. Google Fonts Loading & Print PDF Safety

For an online design with remote assets allowed, include Google Fonts in `<head>` for web viewing, and keep offline system fallback in the stack:

```html
<!-- Pick ONE family matching the job -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bai+Jamjuree:wght@400;700&display=swap" rel="stylesheet">
```

- Always declare `font-variant-numeric: tabular-nums;` on tables, KPIs, and chart labels.
- For wide reports, consider A4 Landscape (`@page { size: A4 landscape; margin: 7mm 9mm; }`) with `print-color-adjust: exact;`.

## 4. Inline SVG Chart & Diagram Craft

### Data Charts
- **Bar charts MUST start at baseline `0`** and use true-to-scale pixel height (`px_per_unit * value`).
- **Direct labeling:** Place values directly inside/above bars and reference lines (`1 พาเลท = 40 ถุง`) so readers do not jump back and forth to a legend.
- **100% stacked reconciliation bar:** Show both absolute total (`40 กก.`) and percentage (`57%`) on the segments.

### Process Flows & System Diagrams
- **Complexity budget:** Target ≤ 9 primary nodes per diagram. If more, split into two diagrams.
- **Explainer mode (`examples/process-flow-frameless.svg`):** Draw recognizable real-world silhouettes (pallet stack with legs & stretch wrap, funnel hopper, sealed drums, melting tanks) with smooth Bezier curves and a clean horizontal legend row at the bottom.
- **Formal mode (`examples/formal-flow-single-accent.svg`):** Use crisp `rx="4"` geometry, 90° orthogonal connectors, and highlight only 1–2 focal nodes in `#1B365D` (`#EEF2F7` fill); keep everything else neutral.
- **Line semantics:** Distinguish solid main flow, dashed open/TBD scope, dashed manual/aux branch, and dashed return loop — when line styles vary include a graphical legend. Use the localized equivalent of `ผังแนวคิด · ไม่ตามมาตราส่วน` when not to scale.
- **Zero collisions:** Always draw connectors before nodes, add white mask rects behind text that crosses a line, and keep SVG text readable (`>= 9px` in wide `1020px` viewBox, `>= 12px` in compact embeds).

For offline assets use local or permitted embedded fonts. Keep SVG labels and legends in the requested language. A diagram marked “Concept only · Not to scale” can communicate layout. It cannot establish a clearance. Label shares with their actual denominators. Preserve site safety and brand color conventions.
