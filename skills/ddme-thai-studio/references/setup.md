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
