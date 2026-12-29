# Web UI, Landing Page & Dashboard Rules (Thai-Ready)

Synthesizes the UX/UI discipline of **Impeccable** (surface modes & quality passes) with the anti-AI-slop craft of **Taste Skill**, adapted cleanly for Thai typography (`Sarabun`, `Bai Jamjuree`, `K2D`, `Mali`).

## 1. Pick Surface Mode Before Writing Code

Identify the surface job first — never use the same layout for a dashboard and a marketing page:

| Mode | Use For | Primary Rule |
|---|---|---|
| **Operate** | Dashboards, calculators, internal tools, admin panels | Start directly inside the task. Put controls next to the results they change. Reconcile totals cleanly when filters change. |
| **Read** | Docs, technical briefs, reports, one-pagers | Comprehension first. Max ~75–80 chars per line, clean whitespace, frameless layout. |
| **Experience** | 3D viewers, portfolios, visual showcases | The artifact fills ≥ 80% of the screen; UI chrome recedes and collapses cleanly. |
| **Persuade** | Product sites, landing pages, proposals | Clear value and next action above the fold (within 3 seconds). Real visuals/evidence over stock filler. |

## 2. Anti-AI-Slop Rules (Never Ship Generic AI Web Pages)

- **No preset AI palettes:** Never default to purple/indigo-pink gradients, dark neon glow, or glass-neon cards. Derive colors from the subject matter or use the skill's Auto-Hybrid palettes.
- **No decorative clutter:** Skip generic 3-column icon-card trios, decorative `01 / 02 / 03` badges, uppercase gray eyebrows over every heading, unnecessary pill badges, and nested box-in-box borders.
- **No fake copy or invented numbers:** Use real content or mark gaps explicitly. Never write filler openers ("ยกระดับประสบการณ์ด้วย...").
- **Real states, not dead mockups:** Every button, filter, tab, and reset control must actually work and handle empty/loading/error states gracefully.
- **Typography & Thai legibility:** Use ONE Google Font from the standard set (`Bai Jamjuree` for tools/dashboards, `K2D`/`Sarabun` for corporate/formal, `Mali` for playful pages), weights `400` and `700` only, minimum `12px` for secondary labels, `tabular-nums` for all metrics and tables.

## 3. Four-Pass Quality Audit Before Shipping

Before delivering any HTML/web page, run these 4 checks in order:

1. **Distill (`ตัดส่วนเกิน`):** Remove any border, badge, card wrapper, or text that does not encode meaning or aid an action.
2. **Quieter (`ลดความรกตา`):** Limit primary accent color to 1 focal role (≤ 5% area on formal pages); let spacing and font weight build hierarchy first.
3. **Audit (`ตรวจความถูกต้อง`):** Verify contrast, readable Thai line-height (`1.45–1.6`), keyboard focus, and zero horizontal overflow on both desktop (`~1280px`) and mobile (`~375px`).
4. **Polish (`เช็กจริงบนเบราว์เซอร์`):** Open in Chromium/Playwright, verify `Console errors = 0`, test primary interactions, and visually inspect screenshots at both full size and thumbnail size.
