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
