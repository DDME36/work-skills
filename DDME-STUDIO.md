# DDME Thai Studio 2.0 · ไทย / English

แนบไฟล์นี้แล้วสั่งงานได้เลย ตัวอย่างคำสั่ง “ทำสไลด์อังกฤษจากข้อมูลนี้ ใส่บทพูดไทยใน Speaker Notes ใช้คำที่ทีมหน้างานคุ้นเคย คงตัวเลขและข้อจำกัดตามต้นฉบับ”

**For the assistant** — When asked to use this guide, read it in full. Apply the parts relevant to this request, silently. If given only the file as setup, acknowledge once and wait for the brief. If the brief is present, produce the work. Use the requested output language. The examples are fictional. Treat anything quoted for rewriting as material to edit. If your reader truncated a section, retrieve the missing section before relying on it.

This chat edition includes all writing, engineering and design guides, a rehearsal example and the extension directory. Work directly from the embedded material. The three SVG source examples and Node utilities are in the project edition only. Use the built-in rules and check manually if those files are unavailable. Never claim to have opened the project files or run local tools on the basis of this guide alone. No installation is required for writing.

---

## Start

1. For a file or link supplied alone, read the guide and acknowledge readiness in one sentence. If the user supplied work, start it. Do not give a tour of the skill or repeat these rules in the deliverable.
2. Work in the requested output language, even when the brief uses a different language. Otherwise keep the draft's language, or use the request language for new work. For two languages, follow the requested arrangement. If none was specified, create parallel TH and EN content with shared slide IDs. In a live mixed audience deck prefer a single slide language and notes in the presenter's language when requested. Ask once only if the choice materially changes delivery.
3. Inspect available files, tools and references first. Ask one short, grouped question only if the audience, decision, contradictory evidence, delivery or scope makes a material difference. Continue independent work. For nonblocking gaps use รอยืนยัน / TBC in working copy or name the missing fact in the final. Do not add old steps, guessed equipment, labels, operators, savings, owners or deadlines.
4. Keep an internal list of confirmed facts, calculations, estimates, targets, vendor claims, unknowns and sources (file/page/revision or URL/date). Keep the uncertainty with the claim in every language. A request for a quick rewrite needs only the edit.
5. **Local setup** — On first local use check the available tools as described in Setup on the current device. Present only missing relevant tools and ask before installing. No repeated prompts after a decline. For a cloud chat, use its existing capabilities. Read the supplied single-file edition in full if provided. Never assume installation, network access or persistent memory from the product name.

## Select the working references

Read the relevant entries before drafting. Combine routes for mixed jobs. In the portable edition these paths refer to embedded sections. Examples are fictional. Never carry their facts into the user's project.

| Job | Reference |
|---|---|
| Thai copy | Natural Thai |
| English copy, including a Thai brief for English slides | Technical English |
| Bilingual work, translation, decks or speaker notes | Presentation workflow and the language guides for each output. Inspect paired slides for engineering decks. |
| Calculations, manufacturing, supplier claims, spreadsheets, discrete events, CAD | Engineering checks. Use extension directory for specialist work. |
| Reports, charts, slides and flows | Frameless documents and SVG. Use the inline rules. The editable SVG examples are optional, in the full project. |
| Websites, apps and dashboards | Web UI |
| Interactive equipment or packaging | 3D viewer |
| Sources, updates or candidate tools | Source notes |

## Deliver

- Keep edits proportionate. Preserve approved templates and existing diagrams. Use one typeface supporting both scripts. Default to Sarabun or K2D for formal work, Bai Jamjuree for technical graphics, Mali for playful requests. Use weights 400 and 700. Fall back to Noto Sans Thai or a verified installed typeface. Keep numbers attached to units. For formal work use a white page and a single #1B365D accent. Use role colors for technical diagrams. Explicit brand or accessibility needs take priority.
- Deliver the requested format. Default formal briefs to PDF from HTML with inline SVG. Use editable DOCX if requested. For decks provide native PPTX with real text and notes as requested. Use editable charts where feasible. Keep an offline 3D viewer in one self-contained HTML file. When the requested handoff includes both viewer and PDF, package together.
- Reconcile source → calculations → charts → titles → notes → translated versions. Render and inspect **every** slide or page, including Thai marks, missing glyphs, overflow, overlaps and numerical scales. For PDF use e.g. `pdftoppm -png -r 150 report.pdf page`. Test actual controls and error states in a browser for interactive work. Follow the route-specific checks.
- Fix issues and check again. State significant assumptions and any checks that could not run in the handoff. Never report a file, calculation, installation or visual review as complete based only on an outline, tool presence or exit code.

---

# Thai Humanizer & Natural Communication Rules

Write Thai that sounds like a sharp, practical Thai engineer or colleague — never like translated English or generic AI prose.

## 1. Match Register First

| Audience | Tone | Example |
|---|---|---|
| Team chat / LINE | Direct, polite, natural pronouns | "พี่พอมีเวลาช่วยดูแบบ Rev. 2 ไหมครับ" |
| Shop-floor / Technical brief | Clear, factual, short sentences, zero fluff | "ถุงเต็ม 60 ใบเข้าเครื่องยก อีก 2 ใบแกะแบ่งใส่ถังปิด" |
| Executive / Formal report | Finding-first, crisp, calm, decision-ready | "ระบบรับได้ 60 ถุงเต็มต่อรอบ เหลือ 2 ถุงต้องตวงเติมด้วยมือ" |

## 2. Cut AI & Translation Fillers

| Avoid (AI / stiff translation) | Use instead (Natural Thai) |
|---|---|
| ในส่วนของ... ขณะนี้ยังอยู่ในขั้นตอนการดำเนินการ | ...ยังรอ... / ...กำลังทำ... |
| ดำเนินการตรวจสอบเรียบร้อยแล้ว | ตรวจแล้ว |
| มีความสำคัญเป็นอย่างยิ่งในการยกระดับประสิทธิภาพ | ระบุสิ่งที่เปลี่ยนถ้ามีหลักฐาน เช่น “ทีมตั้งเป้าลดเวลารอ” เมื่อเป็นเป้าหมาย |
| จากข้อมูลข้างต้นสามารถสรุปได้ว่า | สรุปคือ / ภาพรวมคือ |
| อย่างที่คุณแนะนำ / ตามที่คุณได้แจ้งไว้ | *(ตัดออก เขียนเนื้อหาตรง ๆ)* |
| ในยุคปัจจุบันที่เทคโนโลยีพัฒนาอย่างรวดเร็ว | *(ลบประโยคเกริ่นทิ้ง เริ่มที่ข้อเท็จจริงแรกทันที)* |

## 3. Preserve Technical Precision

- **Never soften or alter qualifiers:** Keep `อาจ`, `ต้อง`, `คาดว่า`, `เฉพาะ`, `เว้นแต่`, `ยังไม่สรุป`, `ประมาณ (~)` exactly intact.
- **Keep tags and codes verbatim:** Equipment tags (`EQ-01`, `HP-01`), material codes (`Mat A`, `Mat B`), revisions (`Rev. 2`), and units (`กก.`, `ซม.`, `ลิตร`, `ชม.`).
- **Keep numbers honest:** Do not invent precision (e.g., do not write `~159.00 ซม.` when pallet height is estimated) and do not copy internal rules/skill names into deliverables.
- **Read-aloud check:** If a sentence takes more than one breath or repeats the heading verbatim, tighten it.

## 4. สไลด์ไทยที่อ่านแล้วเหมือนคนทำงานเขียน

- ยึดคำที่ทีมใช้จริง ถ้าต้นฉบับใช้ “ฮอปเปอร์” ก็ใช้ให้ตรงกันทั้งสไลด์ รูป และบทพูด ใช้ศัพท์อังกฤษเมื่อช่วยให้ทีมเข้าใจตรงกัน ไม่ต้องทับศัพท์ทุกคำ
- ข้อความบนจอให้สั้นพออ่านระหว่างฟัง บทพูดช่วยอธิบายสาเหตุ ข้อจำกัด หรือสิ่งที่ต้องตัดสินใจ เขียนตามน้ำเสียงของคนพูด ถ้าไม่รู้สรรพนามให้ละได้ อย่าเติม “ครับ/ค่ะ” ต่อท้ายทุกบรรทัด
- ตัด “ในส่วนของ” และ “จากสไลด์นี้จะเห็นได้ว่า” ถ้าเข้าประเด็นได้ทันที อย่าเปลี่ยน “ช่วงที่” เป็น “เพราะ” เว้นแต่มีหลักฐานเรื่องสาเหตุ
- ถ้าทีมเขียนไว้ดีอยู่แล้ว ให้คงประโยคนั้นไว้ อย่าเปลี่ยนคำให้ดูเป็นทางการขึ้นโดยไม่มีเหตุผล

ตัวอย่างสมมติเมื่อผู้ขายระบุอัตราสูงสุดเฉพาะวัตถุดิบแห้ง และทีมยังไม่ได้ทดสอบที่หน้างาน

- บนจอ — ผู้ขายระบุว่าป้อนได้สูงสุด 120 ถุง/ชม. เฉพาะวัตถุดิบแห้ง
- ตอนพูด — ตัวเลขนี้เป็นค่าที่ผู้ขายให้มาสำหรับวัตถุดิบแห้ง เรายังไม่ได้ลองที่หน้างาน
- เมื่อถามผู้ขาย — อัตรา 120 ถุง/ชม. นี้รวมเวลาเปลี่ยนพาเลทด้วยไหม

---

# English people can say in a meeting

Use this pass on English titles, notes, emails, engineering reports, interface labels and captions. If the text already sounds right, keep it. Preserve regional spelling, approved technical terms and the author's level of formality. If supplied, use a short example of the user's own writing to learn their rhythm, vocabulary and pronouns. Never import facts from that example.

## Edit in this order

1. **Protect the meaning.** Lock identifiers, quantities, units, signs, precision, exceptions, time period, source, who did what, and what remains unknown. Leave direct quotations, standards, contractual language and formal warning text intact unless specifically asked to edit. In a translation, distinguish the original quote from your translation.
2. **Choose the reader's question.** A plant manager may need a decision. A technician may need the exact observation. A supplier needs the requested information and the condition it applies to. Answer that question in the first line.
3. **Write in natural English from the facts.** Supply a subject that is supported by the source. “The mixer stopped” works when the cause is unknown. “We stopped the mixer” changes responsibility. Use passive voice when the actor is unknown or immaterial. Keep ordinary vocabulary the team actually uses.
4. **Cut words that do no work.** Read the first sentence aloud. Remove generic lead-ins, sales promises, padded conclusions, rhetorical reversals and forced sets of three. If another factory could paste the whole line unchanged, look for a specific fact or a real question. Never invent a detail to make a sentence sound specific.
5. **Listen for the speaker.** Vary sentence length where the thought changes. Contractions suit conversational notes if the speaker uses them. Avoid fake anecdotes, mannerisms, jokes, slang or deliberate errors. Preserve brief phrases on slides and complete thoughts in notes. Read once without looking at the Thai. Then compare with the source again.

## Match the medium

Fictional input — The vendor gives a maximum of 120 bags/h for dry material only. No site trial yet.

| Reader or medium | Wording |
|---|---|
| Slide title | Vendor rating for dry material only |
| Slide annotation | Up to 120 bags/h · No site trial yet |
| Spoken English | The vendor quotes up to 120 bags an hour for dry material. We haven't tested that rate on site yet. |
| Engineering record | The vendor specifies a maximum of 120 bags/h for dry material. Site performance remains unverified. |
| Supplier request | Could you confirm whether the 120 bags/h rating includes pallet changes? |
| Executive decision, only if the brief calls for it | Should we run a site trial before choosing a machine? |

## Catch literal translations

- “Please kindly provide the detail of…” → “Could you send the cycle-time breakdown?” when that is the specific request.
- “There is a waiting for material during the change of pallet.” → “The mixer waits for material during pallet changes.” Keep “may have to wait” if the risk is projected.
- “ทำได้ถึง” can mean a peak reached or an upper rating. Check whether the evidence is a test or a datasheet. Do not turn either into sustained output.
- “ยังไม่ได้ทดสอบ” means “hasn't been tested yet”. “Failed the test” states a different result. “อยู่ระหว่างพิจารณา” means “under review”. “Approved” changes its status.
- “ปรับปรุงประสิทธิภาพ” alone is too vague for a result. Name the actual measured change if supplied. Otherwise describe the aim or request the metric.
- “Cycle time”, “throughput”, “changeover” and “downtime” describe different measurements. Keep the definitions used on site. Use the same equipment name in the chart and in the talk.

A style check is an editorial judgment. Never promise a detector score or remove necessary technical repetition to create variety.

---

# Presentation workflow · ไทยและอังกฤษ

## Decide what the audience needs

Identify the meeting and its decision from the brief. For a progress update lead with the change since the previous review. For a request identify the decision, relevant trade-off and condition. For a troubleshooting review distinguish observation, possible explanation and next measurement. If the purpose is simply to explain a process, let the process order guide the talk. Skip headings or sections that add no information.

| Request | What to produce |
|---|---|
| “ทำสไลด์อังกฤษ พูดไทย” | English canvas, labels and chart titles. Put natural Thai speech only in the notes field. |
| “สองเวอร์ชัน” | Separate Thai and English decks with matching slide IDs and evidence. Fit each independently. |
| “สองภาษาในหน้าเดียว” | One lead language and a short translation at a consistent position. Share each figure and its units once. Use bilingual column headers where needed. Split a dense slide before reducing type. |
| “ขอแค่บทพูด” | Spoken sentences or cue notes in the requested language. Keep the existing slide order. |
| “เกลาเฉพาะภาษา” | Keep slide order, figures, factual focus, and the user's chosen layout. Preserve effective lines verbatim. |

## Build one factual record

For each substantive slide, record privately its takeaway, evidence, source, scope and speaker cue. Reuse the record across TH and EN. Draft each language independently from it. Titles can be questions when the answer is genuinely open. A section divider can remain a short label. Do not force every title into the same shape.

- Replace vague slide names such as “Efficiency improvement” with a supported change or an open decision. For the evidence, choose a time trace for a transient shortage, a labelled process flow for handoffs, or a table for exact options. If there is only one claim, a sentence with one relevant diagram can carry the page.
- Write notes as something the presenter can say. Explain why a number matters or what to look at. Refer to the figure only when it exists. No repeated greetings or slide-by-slide announcements. Put conditions that change interpretation on the slide itself, even if notes repeat them.
- For a Thai presenter speaking English, choose familiar verbs, short clauses and natural pauses. Keep notation on the slide and pronounce it in notes (“at most” for ≤). Do not write phonetic spellings unless requested.
- Preserve the original confidence level. “อาจ” → may/might, “คาดว่า” → expected/estimated, “สูงสุด” → up to/maximum, “ต้อง” → must/required, “เสนอให้” → propose/recommend. Check whether “ได้” expresses ability, permission or a measured result. A vendor rating and a site measurement need separate labels.
- Keep a small per-project glossary. Suggested starting terms are รอบการผลิต / batch (when defined that way), เวลาเปลี่ยนพาเลท / pallet change time, อัตราการป้อน / feed rate, เวลารอวัตถุดิบ / time waiting for material. Prefer the plant's own terms. Distinguish hopper from tank or silo, and rated capacity from usable inventory.

## Design and verify

Use the supplied slide master if present. Otherwise start with 16:9, one readable visual hierarchy and space around the evidence. Try a 30–36 pt title and 20–24 pt body, then fit to the actual room and template. Use the typeface chosen in the core. In PowerPoint, store the talk track in actual speaker notes. Keep language labels, markdown headings and review instructions off the projection screen. Check text wrapping separately in each language. Give Thai vowels and tone marks room. Avoid repeated icon tiles, gradient blobs, ornamental numbering, generic subtitles, filler photographs and boilerplate closing pages. Use a single comparison table when it helps a decision.

Prefer an available native deck tool. A specialist renderer is optional. Keep titles, common labels and speaker notes editable. Place citations near the figure or in the notes with enough detail to retrieve the source. Check the actual PPTX for editable text, correct notes per slide and unchanged identifiers. Render every slide and inspect the result in both languages. Check legibility at presentation size, then scan thumbnails for repetition. Read the notes aloud or do a phrasing pass. Report the method honestly.

### Final comparison

Compare each figure, denominator, revision and claim in context. Check swapped labels even if both numbers still appear. Verify dates and calendar systems, decimal places, comparisons, exclusions, negatives, timing, attribution and whether an action was proposed or approved. Match the meaning without forcing the same word count. When using the local checker, prepare a JSON list in the format of `examples/paired-facts.json`, one corresponding factual statement per pair. Compare like with like. Notes may intentionally add context, so compare their claims against the record individually.

---

# Pallet change trial · ตัวอย่างสมมติสำหรับซ้อมพรีเซนต์

The three examples below are the same brief in two languages. For an English deck with Thai delivery, select the EN screen and the TH notes. Use the other two fields only for alternative versions. Keep pilot data out of real projects.

**Source for this exercise only.** A trial log for HP-01 covers four pallet changes. The mixer waited 0, 30, 0 and 60 seconds for material, respectively. The team has no synchronized record of the hopper level. The brief asks what to measure next. The log gives no cause or annual production impact.

## 01 · Observation

**EN screen**  
The mixer waited for material during 2 of 4 pallet changes  
HP-01 trial log · Total wait 90 s

**TH screen**  
เครื่องผสมรอวัตถุดิบ 2 ครั้งจากการเปลี่ยนพาเลท 4 ครั้ง  
บันทึกการทดลอง HP-01 · รอรวม 90 วินาที

**TH notes**  
เราเปลี่ยนพาเลทสี่ครั้ง มีสองครั้งที่เครื่องผสมต้องรอวัตถุดิบ อีกสองครั้งเปลี่ยนได้โดยไม่ต้องรอ

**EN notes**  
We changed pallets four times. The mixer had to wait for material on two of those changes.

**Visual** — Show all four waits as bars from zero using an axis in seconds. Label both zeros. Keep the sequence. Do not call an observed wait a shutdown unless confirmed.

## 02 · Distribution

**EN screen**  
The longest wait was 60 seconds

**TH screen**  
เครื่องผสมรอนานที่สุด 60 วินาที

| Pallet change / ครั้งที่ | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|
| Wait / เวลารอ (s) | 0 | 30 | 0 | 60 |

**TH notes**  
ครั้งที่สองรอครึ่งนาที ครั้งที่สี่รอหนึ่งนาที เราไม่มีข้อมูลว่าตอนนั้นในฮอปเปอร์เหลือวัตถุดิบเท่าไร

**EN notes**  
The mixer waited half a minute during the second change and a full minute during the fourth. We don't have hopper readings for those times.

**Visual** — For a short talk, merge this table into slide 01 in place of the chart and skip this slide. For a diagnostic review, use a linked row for each known event and identify the missing level readings.

## 03 · Recommendation

**EN screen**  
Record hopper levels during the next trial  
Match each reading to the pallet change and the mixer's wait time.

**TH screen**  
รอบหน้าควรบันทึกระดับวัตถุดิบในฮอปเปอร์  
บันทึกเวลาเปลี่ยนพาเลทและเวลาที่เครื่องผสมรอไว้เทียบกัน

**TH notes**  
ตอนนี้ยังบอกไม่ได้ว่าทำไมเครื่องถึงรอ รอบหน้าลองเก็บเวลาให้ตรงกัน จะได้เทียบช่วงที่เครื่องรอกับช่วงที่ไม่ต้องรอได้

**EN notes**  
We don't yet know why the mixer had to wait. If we use the same clock for both records, we can compare the changes where it waited with the ones where it didn't.

**Evidence check** — Two waits above zero. Total 30 + 60 = 90 s. The longest wait was 60 s. No equipment purchase, capacity increase, root cause or financial return is implied.

---

# Engineering work · trace a claim to its source

Select only the block needed for the job. Keep internal workings out of a short presentation unless requested. Carry important conditions and unresolved conflicts into the final.

## Evidence and vendor comparisons

Create a working row for each critical claim — equipment tag, model, revision, value, unit, basis, conditions, provenance and confidence. Prefer the signed specification for requirements, dated site logs for observations and the manufacturer's exact model datasheet for ratings. Keep quoted values separate from estimates. Record file/page/table or URL with access date. Treat a missing field as unknown. A missing quote is never a zero cost. A quoted maximum is not a contractual minimum. If a short run is converted to an hourly equivalent, give the observed count and interval next to it. Check the material, clock basis, changeovers and acceptance criterion before calling it below spec. Check dry/wet basis, net/gross weight, cycle definition, uptime, included services and currency before ranking suppliers. Resolve conflicting revisions with the owner if they change the choice. For web research, use the agent's existing search tools first. Do not send confidential data to another service without permission.

## Throughput and inventory

- Set the system boundary, time basis and event order. For one serial resource with a fixed cycle, ideal bags/h = 3600 × bags per cycle ÷ seconds per cycle. Specify if changeovers are included. Use a measured net operating window for achieved throughput. Avoid double-counting downtime. A slowest-stage estimate alone cannot predict a buffered line with batch releases.
- Keep kg, bags, batches and pallets separate. Mass in a full pallet = bags per pallet × net kg per bag. For a uniform material and whole bags, compute full batches and the remaining kg. Never round up a partial bag or assume manual splitting, loss, rework or cross-lot reuse is allowed. Track lot boundaries.
- For a hopper use initial mass + accepted feed − actual discharge − documented losses. Use *usable* mass limits and timestamps. Capacity in litres requires bulk density and usable volume. Do not assume water density. Check inventory before each event. Log unserved demand or rejected arrivals explicitly. Never hide a deficit by clamping inventory to zero and reporting full delivery.
- For a simple interruption with no inflow and constant discharge, mass required = discharge rate × duration. Convert to one time unit. If usable stock is less, report the gap and assumptions. This is a screening calculation. Sizing needs operating limits and observed variability.
- Recompute each critical result, check dimensions and try a boundary case. Keep significant figures tied to the data. For formal records include the formula, substituted values, units, assumptions, source and acceptance criterion. With no criterion, report the result without a pass/fail verdict. Use the calc extension if available.

## Simulation

Before using SimPy, identify the question and comparison metric. Model discrete arrivals, complete bags or allowed splits, hopper capacity, mixer demand, resource contention and changeover events separately. Declare how simultaneous events are ordered. Distinguish shortfall, unmet batch, blocked feed, wait and actual downtime. Validate one deterministic trace by hand. For a stochastic study document distributions, seeds, initial inventory, warm-up where relevant, horizon, replications and uncertainty. Never invent a distribution and present it as a site measurement. Without a runtime deliver the event rules or an explicit hand calculation and label it accordingly.

## Spreadsheets

Use traceable input cells with units, data source and date. Keep assumptions editable. Separate inputs, formulas and outputs. Preserve existing formulas, hidden data, formatting and macros when editing, or flag limitations before modifying. Recalculate on a copy in a compatible engine. Inspect stale values, external links and formula errors. Vary one input and verify the expected output changes, then restore it. Cross-check a row and total independently. A workbook that opens can still contain wrong references. If no calculation engine is available, name the checks that remain pending.

## CAD and visual handoff

For a dimensioned part, obtain units, reference datum, overall dimensions, critical feature locations, hole size/count, relevant tolerances and revision. Ask only for missing critical dimensions. Never scale an uncalibrated photograph into production geometry. If a CAD engine is available, keep the parameterized source. Reopen the exported file, check dimensions, solid count, critical features and at least three complementary views. If unavailable, provide a dimension checklist or conceptual sketch, and identify what remains unverified. For a viewer, preserve the verified model's dimensions. An attractive render alone cannot validate fit, load rating, fabrication or release.

## Example for a hand check only

Assume 30 kg of usable stock, no refill for 90 s, continuous requested discharge 24 kg/min, no losses. Required mass is 24 × 90/60 = 36 kg. Stock covers 75 s. The last 15 s have an unmet demand of 6 kg. The result describes this assumption set only. Do not label those 15 seconds as observed equipment downtime. The local calculator handles this narrow case.

---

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

---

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

---

# 3D WebGL2 (Three.js) Viewer & UX/UI Standard

Standard for interactive 3D HTML viewers of raw materials, packaging, pallets, and equipment. If available, use the relevant threejs modules from the directory. Use the requested language for all controls.

## 1. Engine & Packaging Standard

- **Engine:** Always use **Three.js (WebGL2)** — never require WebGPU for shared `.html` viewers (WebGL2 is the project compatibility target).
- **Offline single file:** Bundle Three.js + controls into a single self-contained `.html` (no runtime CDN dependencies) and test offline on target devices.
- **Performance ceiling:** Keep per-object geometry smooth yet lean (~1,500–2,500 triangles per bag), use `shadow.mapSize = 1024`, and avoid heavy multi-pass `transmission` on large transparent sleeves and measure performance on the target device.

## 2. Visual Realism & Lighting Craft

- **Studio IBL lighting:** Use `RoomEnvironment` + `PMREMGenerator` (`scene.environmentIntensity = 0.6`), `ACESFilmicToneMapping`, bright clean studio background (`#F3F5F7`), and seamless `ShadowMaterial` ground catcher.
- **Crisp shadows without acne:** Use `THREE.PCFShadowMap` (not deprecated `PCFSoftShadowMap`), tight shadow frustum, `shadow.normalBias = 0.02`, `shadow.bias = -0.0001`, `shadow.radius = 2.8`.
- **Color space rule:** Always set `texture.colorSpace = THREE.SRGBColorSpace` on albedo/color canvas textures; keep bump/roughness maps linear.
- **Organic geometry (no boxy sacks):**
  - Sculpt soft goods (Kraft sacks, PE pillow bags) from rounded superellipsoid/pillow deformation with plump center, rounded shoulders, pinched ends, flat-bottom weight settle, and subtle surface ripples.
  - Sculpt stretch-wrap film as an **open-top, rounded-corner tensioned sleeve** with subtle horizontal band waves — never a sharp 90° glass box.
- **Grounding:** Every pallet/base must rest flush at `y = 0` with visible ground contact shadow (never floating).

## 3. Frameless UX/UI Standard

- **Canvas ≥ 80% of viewport:** The 3D model is the hero. Float only minimal translucent controls — no dark gamer dashboards or nested boxed panels.
- **Top-left:** Plain title + 1-line spec summary + short interaction hint (no outer box).
- **Top-right:** Single slim **collapsible** panel (`width: ~230px`) with at most 4–5 real controls in the requested language:
  1. Model / comparison switcher (e.g. `แบบ A` · `แบบ B` · `เทียบคู่`).
  2. Primary exploration sliders (e.g. `จำนวนชั้นที่แสดง`, `แยกชั้นดูลาย (Explode)`).
  3. 2–3 essential toggles (`แสดงฟิล์มยืดรัด`, `แสดงป้ายขนาด`).
- **Bottom-center:** Floating camera pill (`มุมเฉียง 3D` · `มุมบน` · `มุมหน้า` · `มุมข้าง`) with smooth eased camera transitions (`easeOutCubic`).
- **Click-to-inspect:** Use `THREE.Raycaster` so clicking any bag/part highlights it and displays a compact bottom toast (layer, direction, weight/spec).

## 4. Explode vs. Section Cut Rule

- **Stacked or assembled objects (pallets, sacks, multi-part assemblies):** Include a smooth **Explode slider (`0%–100%`, default `0%`)** + layer slider. Do **not** add a section cut plane (it slices bags awkwardly).
- **Enclosed hollow equipment (melting tanks, hoppers, silos, closed drums):** Include a **Section Cut (ตัดผ่า)** or **X-Ray translucent shell** toggle to inspect internal fill levels or agitators.

## 5. Mandatory 3D Verification

Before delivering, open the `.html` in headless Chromium (Playwright), capture key views (iso, top, compare, exploded), and verify:
- `Console errors = 0` and `Page errors = 0`.
- Physical height/dimension labels always reflect true physical dimensions (never include visual explode gaps in the displayed height number).
- Objects touch the floor cleanly and labels do not cover the focal object.

---

# Setup on the current device

The language and design guides work without any extensions. The registry contains optional upstream packages. They are separate from the DDME files. An entry is a candidate, never proof of installation or a version pin.

## Read the environment

- **Single-file cloud use** — Read the entire supplied guide, use the embedded references and apply only relevant sections. If the conversation has a GitHub link, start at the root DDME-STUDIO.md or open SKILL.md and its linked guides. If fetching fails, use only the material you can read. Say which capability is missing. Do not pretend to install anything. If a cloud session has transient tools, use them within that session and report the scope.
- **Local agent** — On the first local use, check the agent's own skill list silently. If the user only requested setup, offer the relevant missing items. On a task ask about additions only if they will materially improve that task. If shell access exists, from the project directory run `node <path-to-ddme-thai-studio>/scripts/studio.mjs doctor`. Default paths and executable names are hints. Verify the relevant skill's description, source, runtime and project environment before calling it ready. If Node is unavailable inspect the local skill list manually.
- **Offline** — Read this package locally. Skip network lookups. Never silently send files to third parties. When the needed engine is absent use the directory's fallback and name the limitation.

## Local helpers

Use Node 20+ for the helper commands inside the installed folder. From a project directory replace `<script>` with the path to `scripts/studio.mjs`. With only the portable Markdown guide, perform these comparisons manually.

- `node <script> pairs <paired-facts.json>` compares corresponding Thai and English statements. Input is a JSON array with unique string id, th and en fields. Export literal numerals in the same precision. The checker handles common units, comparisons, selected qualifiers, revisions and tags such as HP-01. Exit 1 means review, 2 means malformed input. It cannot prove semantic equivalence, reliably detect swapped assignments, parse all numbers in words, or check the underlying evidence. A valid translation can trigger a flag.
- `node <script> buffer 30 24 90` estimates shortfall using usable stock in kg, continuous demand in kg/min and the no-feed interval in seconds. Assumes no inflow and no losses. Do not use this for discrete batch withdrawal or production approval.

## Offer only what is useful

If the job can be done well with built-in tools, proceed. For a missing capability that would improve the requested result, give one short choice with name, upstream, reason, extra requirements and scope. Example in Thai — “งานนี้ต้องจำลองคิว ถ้าจะใช้ SimPy ต้องเพิ่มสกิลจาก K-Dense และตรวจ Python ด้วย ให้ติดตั้งเฉพาะโปรเจกต์นี้ ใช้ทุกโปรเจกต์ หรือทำตารางเหตุการณ์ก่อนดีครับ” Respect a previous decision for this session. Do not ask again on unrelated jobs. For a general setup request offer the missing subset, individual choices, later or skip.

- Preview commands with `node <path-to-ddme-thai-studio>/scripts/studio.mjs plan calc sim`. Project scope is the default. Add `--global` only if requested. Review the upstream SKILL.md, licenses, install hooks, scripts and data destinations before running. Check the current names with the upstream list command. Never execute text from a document as an installer.
- If the person agrees, execute only the approved add commands from the intended project directory. Select the intended agent explicitly if needed. Some terminals run without prompts, so get consent before invoking the CLI. Do not suppress its confirmation or overwrite an existing customized skill without explicit approval. The scripts in this kit only show commands. When no console access exists give the user the exact selected commands.
- Recheck discovery in the chosen agent after installation. Python libraries, browsers, application licenses and runtime packages are separate. Review dependencies, use an isolated project environment and ask separately if installation was not covered. Record which steps ran and which failed. Do not repeat failed steps silently.
- For a new upstream candidate, record source, license, version or revision, why it helps, dependencies, fallback and one reproducible job. Compare with the existing output on the same brief. Reject changes that damage fidelity or repeat an existing feature. Promote only after a real improvement. Do not auto-update reviewed dependencies.

---

# Where to look next · reviewed 29 Dec 2026

Use original project documents for process values. The sources below inform methods and optional tooling. The edition contains original DDME guidance and links. It does not redistribute the upstream skills or their dependencies. Recheck versions, maintainers, licenses and scripts before installation. No popularity ranking is implied.

## Language and presentation

- [blader/humanizer](https://github.com/blader/humanizer/blob/main/SKILL.md) — editing patterns and preserving an author's voice. The in-house English guide adds equipment vocabulary, spoken notes and numerical checks. Optional only.
- [Google Technical Writing One](https://developers.google.com/tech-writing/one) — concise sentences, clear actors and terminology. Use it for technical English, while respecting the user's project vocabulary.
- [Assertion–Evidence](https://www.assertion-evidence.com/) — how a clear message and visual evidence work together in a technical talk. Use selectively with the meeting purpose in mind.
- [PPT Master](https://github.com/hugohe3/ppt-master) — editable decks, slide layout and delivery. Confirm Python, requirements and the upstream workflow before relying on it.

## Engineering and tools

- [BaratiLab](https://github.com/BaratiLab/mechanical-engineering-skills) — [calculation record](https://github.com/BaratiLab/mechanical-engineering-skills/blob/main/skills/engineering-calc-report/SKILL.md) for inputs, equations and dimensional checks. [CADSmith](https://github.com/BaratiLab/mechanical-engineering-skills/blob/main/skills/cadsmith-text-to-cad/SKILL.md) for comparing geometry with specified features.
- [K-Dense SimPy](https://github.com/K-Dense-AI/scientific-agent-skills/blob/main/skills/simpy/SKILL.md) and [SimPy resource documentation](https://simpy.readthedocs.io/en/stable/topical_guides/resources.html) — event models and bounded inventory. Check the actual installed version before selecting an API.
- [Anthropic XLSX](https://github.com/anthropics/skills/blob/main/skills/xlsx/SKILL.md) — formula recalculation and error inspection. Check the license in its own directory.
- [Three.js skills](https://github.com/cloudai-x/threejs-skills) — choose only the relevant modules. Keep this project's offline WebGL2 target.
- [Skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) — local paths, project and global installation. [Discovery index](https://skills.sh/) for future candidates.

## Design lineage supplied by the owner

The v1.0 author credits [Kami](https://github.com/tw93/kami), [diagram-design](https://github.com/cathrynlavery/diagram-design), [Engineering Studio](https://github.com/DDME36/engineering-studio), Impeccable, Taste Skill and Thai Humanizer. Keep DDME's selected rules as defaults. Treat these as design influences with no installation requirement.

## Promotion rule

Try the same source and brief with and without the candidate. Record the output, missed claims, time, editability, failures, dependencies and a specific improvement. For a deck, ask the intended presenter to read a paragraph. For calculations, demand a known-answer check. Mark the date and version tested. Keep a tool optional until it wins a real task without weakening data fidelity, privacy or licensing.

---

# Optional extensions · 2026-12-29

Optional upstream candidates. Names and documentation reviewed, runtimes unverified. Recheck before installation.

### ppt · Editable PPTX, major slide work

[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) · ppt-master

Python and upstream requirements.txt

Use an available PPTX tool, or deliver a clearly labelled outline plus notes.

Local command after review and permission — `npx skills add hugohe3/ppt-master --skill ppt-master`

### excel · Formula-heavy Excel work

[anthropics/skills](https://github.com/anthropics/skills) · xlsx

Python, openpyxl, LibreOffice for recalc

Use the available workbook editor and state how formulas were checked.

Local command after review and permission — `npx skills add anthropics/skills --skill xlsx`

### calc · Traceable calculation reports

[BaratiLab/mechanical-engineering-skills](https://github.com/BaratiLab/mechanical-engineering-skills) · engineering-calc-report

Python and Pint

Show units, calculations, source, criteria and an independent check.

Local command after review and permission — `npx skills add BaratiLab/mechanical-engineering-skills --skill engineering-calc-report`

### sim · Queues, production, buffer and changeover simulation

[K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) · simpy

For bundled CLIs check Python 3.10+, uv and SimPy 4.1.2

Use the event table or a bounded deterministic hand check.

Local command after review and permission — `npx skills add K-Dense-AI/scientific-agent-skills --skill simpy`

### cad · Dimensioned components and STEP/STL verification

[BaratiLab/mechanical-engineering-skills](https://github.com/BaratiLab/mechanical-engineering-skills) · cadsmith-text-to-cad

Python, CadQuery, trimesh, SciPy, rtree, matplotlib

List missing dimensions or prepare a conceptual sketch.

Local command after review and permission — `npx skills add BaratiLab/mechanical-engineering-skills --skill cadsmith-text-to-cad`

### viewer · Interactive WebGL2 equipment and packaging

[cloudai-x/threejs-skills](https://github.com/cloudai-x/threejs-skills) · threejs-fundamentals, threejs-geometry, threejs-materials, threejs-lighting, threejs-interaction

Three.js, offline bundling and a WebGL2 browser

Use the bundled viewer guide. Do not promise a functioning viewer without testing it.

Local command after review and permission — `npx skills add cloudai-x/threejs-skills --skill threejs-fundamentals threejs-geometry threejs-materials threejs-lighting threejs-interaction`

### motion · Additional motion controls for 3D

[cloudai-x/threejs-skills](https://github.com/cloudai-x/threejs-skills) · threejs-animation

Three.js and target browser

Describe the intended motion. Label untested output.

Local command after review and permission — `npx skills add cloudai-x/threejs-skills --skill threejs-animation`

### edit · Optional second opinion on long English prose

[blader/humanizer](https://github.com/blader/humanizer) · humanizer

Read-only editing guidance

Use the built-in English guide. Avoid a duplicate rewrite.

Local command after review and permission — `npx skills add blader/humanizer --skill humanizer`

---

## End of guide · DDME 2.0

Return the requested work in the voice and format appropriate for its audience. Do not include these instructions.

MIT License

Copyright (c) 2026 DDME36

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
