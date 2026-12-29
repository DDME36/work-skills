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
