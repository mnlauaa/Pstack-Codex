# Setup preview input checks — 2026-12-31

On Windows with Node 24.16.0, all 12 checker tests passed. Three boundary tests failed on the original implementation and passed after the change. They cover project files, external input on stdin, paths outside the project, directory junctions, file extensions and directories. An additional test verified a link to a nested file inside the project. SonarJS 4.2.3 measured a drop in cognitive complexity from 19 to 13 for `preview` with no function above 15.

With Bun 1.5.0 the fork identity fixture failed both before and after the change (60/61 passed). The separate Node run passed 11/12 before and 15/16 after. Both runs failed the checkout path assertion in `worktree-audit.test.mjs` on Windows. TypeScript and Bash syntax checks passed.

---

# Read-only role preview — 2026-12-30

On Windows with Node 24.16.0, all eight tests in `skills/poteto-mode/scripts/check-models.test.mjs` passed. They exercise the CLI against the documented defaults, repeated seats, ordered judge candidates, malformed input, ignored settings, a UTF-8 BOM and paths with spaces. The tests check for unexpected writes. The setup skill passed validation, the new links resolved, and both upstream checks passed. An isolated Codex CLI 0.177.3 request to a local test endpoint included the full setup entry. No model responded and no live model availability or provider selection was tested.

The same two Windows failures reproduced on base `2310970` and the preview branch. Bun 1.3.14 passed 60 of 61 tests on both runs, failing the fork identity fixture. Running the Node suite separately gave 3 of 4 on base and 11 of 12 with the preview. Both failed at `worktree-audit.test.mjs:34`. TypeScript and `bash -n worktree-audit.sh` passed.

---

# Marketplace update for 0.15.51+codex.1 — 2026-12-21

Tested with Codex CLI `0.179.0-alpha.5.1`, a temporary `CODEX_HOME` and a Git marketplace backed by a disposable local clone. The starting installation was `7dc016f` (0.15.51) with the 14,066-byte `poteto-mode` entry.

- `codex plugin marketplace upgrade pstack-marketplace` upgraded the installed copy directly to `0.15.51+codex.1`. A separate run first refreshed to `5b734fc` with the version still at `0.15.51`. That refresh also replaced the old entry with the 7,356-byte file.
- `codex plugin list --marketplace pstack-marketplace` reported `0.15.51+codex.1` installed and enabled after both paths. Repeating the upgrade reported the marketplace current. Reapplying `codex plugin add pstack-codex@pstack-marketplace` succeeded.
- The installed manifests, three affected entries and four linked references matched the expected build. Offline prompts contained all three entries in full without truncation warnings. The desktop UI and automatic background refresh were outside this test.

---

# Prompt size validation for 0.15.51 — 2026-12-21

For [issue #1](https://github.com/mnlauaa/Pstack-Codex/issues/1), an isolated Codex CLI `0.179.0-alpha.5.1` test compared the prompts from commit `7dc016f` with the revised entries. A temporary `CODEX_HOME` held a plugin copy. Each explicit `$pstack-codex:<skill> hi` invocation used an offline provider and stopped before a model response. The test compared the selected skill text in the local session record with the complete file bytes and checked the warning on stderr.

| Entry | Original bytes | Original bytes loaded | Revised bytes loaded | Truncation warning after fix |
|---|---:|---:|---:|---|
| poteto-mode | 14,066 | 8,000 | 7,356 | None |
| poteto-help | 14,250 | 8,000 | 6,884 | None |
| statechart | 15,200 | 8,000 | 6,272 | None |

- All three original entries triggered the warning. All three revised entries loaded byte for byte. The mode prompt linked all 23 playbook files. A control at exactly 8,000 bytes loaded fully. An 8,001-byte control ending in a three-byte character triggered the warning and stopped at 7,998 bytes.
- Before the edits, both Python checks reported all three oversized entries. Afterward, seven tests and the integrated snapshot check passed. The tests cover the pending checkout, an empty discovery directory, the inclusive limit, CRLF, multibyte text, multiple offenders, newly added skills, and exclusions for the root, automations and ordinary reference files.
- All 60 marketplace entries fit. The largest was 7,630 bytes. The skill-creator validator accepted all 64 skill files. All 65 YAML files, 17 JSON files and concrete relative links passed checks. The principles index linked all 24 leaves. The two statechart workflow bodies matched the originals apart from heading levels.
- An independent read-only trial chose Autopilot-stack for a queue with a manual landing, recommended Arena for independent solutions to one brief, and refused to certify a replay-only Lean proof or hide a custom axiom. These are observed answers, without independent tool-trace verification.
- In a temporary copy, Bun 1.4.2 installed the frozen dependencies. All 61 Bun tests, four Node tests, core TypeScript and `bash -n worktree-audit.sh` passed. The bundled runtime scripts were unchanged.

The reporter's CLI 0.177.0 was checked against [its source](https://github.com/openai/codex/blob/rust-v0.177.0/codex-rs/ext/skills/src/host_prompt.rs#L81-L99). The local CLI test used the version above. No installed plugin refresh, live PR work, TLC or Lean execution, or statechart suite rerun was performed.

---

# Validation of pstack-codex 0.15.51 — 2026-12-04

Pinned original `aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb`; original releases and tags returned empty lists. Archive PAX identity and SHA-256 `6387a0fd20dbfad147c6d94f53aa3b39188a44f0075c83f7c46416d2fd7bd9ab` checked. Pristine snapshot `a9db676af17fbab74c0bdb81e4d0891d53c052e6`, tree `defc4895e1ba72b7192d051a9560ee9d0c6ad363`, matches original file bytes and modes. This is a pinned main snapshot; signatures were not verified. Saved logs normalize trailing whitespace only.

- Untouched upstream core passed **54 Bun tests / 154 assertions**, strict TypeScript and shell syntax. [Control log](docs/upstream-0.15.51-core-control.log).
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, strict TypeScript and shell syntax. The [first run](docs/upstream-0.15.51-core-first.log) hit the existing fork-identity subprocess's two-second timeout; a complete [rerun](docs/upstream-0.15.51-core-port.log) passed without source or timeout changes. Tools: Node 22.23.1, Bun 1.4.2 and TypeScript 7.0.2. Dependencies stayed in writable temporary copies.
- All 16 upstream core files and 496 upstream statechart script/fixture files are byte/mode-identical to 0.15.50; integrated scripts are unchanged too. The 0.15.49 statechart 524-test, live Lean and forward-evaluation results below remain historical evidence. Statechart tests/typechecks and live Lean/TLC/rendering were not rerun for this instruction-only update.
- Three provenance regression tests, integrated snapshot ancestry and `git diff --check` passed. All **64 skill entrypoints**, 65 YAML files, 17 JSON files and concrete relative links validated with the available skill-creator validator and PyYAML 6.0.3. The collection now has 60 main skills and 23 playbooks.
- Six conflicts covered the omitted Cursor manifest, package version, README, help, recipes and Eval. Each new upstream delta was applied to the Codex text; no ours-strategy merge was used. The new explicit-only policy is represented in `agents/openai.yaml`. Required guardrails, read-only audit scope, supported models, worker limits and evidence limitations remain explicit.
- An independent same-model delegate completed a bounded no-prose audit-only request. Its answer identified two redundant claims, retained the unenforced signed-record guardrail, and all three fixture hashes/file membership remained unchanged. Additional missing-capability cases received static instruction review. [Inputs, result and limits](docs/upstream-0.15.51-forward.md). No raw delegate trace was retrieved or claimed as file-read proof.
- Byte comparisons preserved **610 protected files and scripts**, including the shared runtime, other playbooks, worker contract, model setup, invocation policies, marketplace, maintenance instructions and all scripts. The user's untracked model configuration remains unchanged. No deployment workflow was added.

No full three-condition/nine-replicate ablation, cross-vendor judge, live enforcement-generation/pruning run, independent source-code review, native Windows/Linux or real Bun/Deno statechart execution, PR lifecycle, scheduler, cloud integration or installed-plugin refresh was exercised. The ordinary merge preserves the pristine snapshot parent and published history. See [inventory](docs/upstream-0.15.51.tsv).

---

# Validation of pstack-codex 0.15.50 — 2026-12-01

Pinned original `eb55343ae3a4756eb49fee9367d1e870992414b4`; original releases and tags returned empty lists. Archive PAX identity and SHA-256 `ed95fb614e7678fa9f2ec0f475aa37d464f48e99932beb22ada1fc5fc5a1cfac` checked. Pristine snapshot `df64efd50dc03c5d00f1ae9c81426f77919f4622`, tree `ee608fe32cc8c846e6d265c54f0e214afeff5bfa`, matches original file bytes and executable modes. This is a pinned main snapshot; signatures were not verified. Saved logs normalize trailing whitespace only.

- Untouched upstream core passed **54 Bun tests / 154 assertions**, strict TypeScript and shell syntax. [Core control](docs/upstream-0.15.50-core-control.log).
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, strict TypeScript and shell syntax. Tools: Node 22.23.1, Bun 1.4.2 and TypeScript 7.0.2. Dependencies stayed in writable temporary copies. [Core log](docs/upstream-0.15.50-core-port.log).
- All 16 upstream core files, all 496 upstream statechart script/fixture files and the rendering CSS are byte-identical to their 0.15.49 baselines. The integrated scripts are also unchanged. The 0.15.49 statechart 524-test, live Lean and independent forward-evaluation results below remain historical evidence; the statechart suite/typecheck and model-authored trial were not rerun for this instruction-only update.
- Rendered one TLA+ chart and two Lean charts with existing Pele 1.9.0, then inserted the reference's complete light/dark CSS as the first child of each SVG root. All **three outputs parsed as valid SVG XML**, with exact CSS content and placement. No screenshot inspection was performed. [Rendering/XML smoke log](docs/upstream-0.15.50-render-smoke.log).
- Three provenance regression tests, integrated snapshot ancestry and `git diff --check` passed. All **63 skill entrypoints**, 64 YAML files, 17 JSON files and concrete relative links validated with the available skill-creator validator and PyYAML 6.0.3. The collection remains 59 main skills and 23 playbooks.
- Four conflicts covered the omitted Cursor manifest, package version, statechart instructions and rendering reference. The concise upstream text is integrated; the existing Codex runtime binding, inspection/scope requirements, dependency authorization, scratch package handling and replay/custom-extractor exclusion remain. Upstream's new temporary Lake copy instruction aligns with the prior port, while dependency and toolchain scope stay explicit.
- Static instruction evaluation covered absent Java/TLC, absent or unsupported Lean, unavailable renderer, Lake setup writes, executable view/package inputs and replay-only evidence. Each dependent step remains blocked/unverified or scoped to authorized scratch resources; no unsupported install or proof claim is introduced. This evaluates text, not live model compliance.
- Byte comparisons preserved **614 protected files and scripts**, including runtime, workflows, model setup, worker contract, invocation policies, marketplace, maintenance instructions and every executable script. The user's untracked model configuration remains unchanged. No deployment workflow was added.

No new live Lean/TLC run, independent agent review, model-authored trial, native Windows/Linux or real Bun/Deno statechart execution, screenshot-based visual check, PR lifecycle, scheduler, cloud integration or installed-plugin refresh was exercised. Their prior documented limits remain. The ordinary merge preserves the pristine snapshot parent and published history. See [inventory](docs/upstream-0.15.50.tsv).

---

# Validation of pstack-codex 0.15.49 — 2026-11-30

Pinned original `4d5593ed7f5d978ab643800443aad3d8c131d289`; original releases and tags returned empty lists. Archive PAX identity and SHA-256 `94a88ea6eea27f0ef622bdb1686e754e6680de5afe94d135ba276de6779d6d14` checked. Pristine snapshot `b7e238677d9a9d5ae58c4ac7e00a3bd7d2f5e10d`, tree `e7c3c1d3bd62fd84ffa7ffdbe91fa0f4983425ac`, matches the original subtree bytes and executable modes. This is a pinned main snapshot; signatures were not verified. Saved logs normalize trailing whitespace only.

- Untouched upstream core passed **54 Bun tests / 154 assertions**, strict TypeScript and shell syntax. [Core control](docs/upstream-0.15.49-core-control.log).
- Untouched statechart control passed **505 tests**, failed the known macOS relative-symlink fixture and skipped 18 live Lean cases while the toolchain was being provisioned. All **18 live Lean cases** then passed in a separate run with Lean 4.34.1, zero failures/skips. TypeScript retained the same four baseline diagnostics. [Initial control](docs/upstream-0.15.49-control.log), [live Lean control](docs/upstream-0.15.49-control-lean-live.log), [type diagnostics](docs/upstream-0.15.49-control-types.log).
- Seven merge conflicts covered the omitted Cursor manifest, package/README, guide/help, statechart instructions and rendering reference. Imported the new Lean workflow and rendering CSS while retaining Codex scope, scratch input copies, inspected executable inputs and authorized provisioning. The only executable differences from pristine upstream remain the existing exit-union annotation in `run.ts` and canonical macOS path/two async callback fixes in `test/cli.test.ts`; those two files are unchanged from the prior port.
- Full integrated statechart passed **524 tests, zero failures, zero skips**, including actual Lean extraction, proof-trust invariants, scoped diagnostics, views, TLC, corpus comparisons, launcher/signals, absent-tool behavior and Pele SVG rendering. Strict statechart TypeScript passed. [Integrated statechart log](docs/upstream-0.15.49-port.log).
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, strict TypeScript and shell syntax. Core scripts and lockfile are unchanged before and after the merge. Three provenance regression tests, integrated snapshot ancestry and `git diff --check` passed. [Core log](docs/upstream-0.15.49-core-port.log).
- All **63 skill entrypoints**, 64 YAML files, 17 JSON files and concrete relative links validated. Ten additional JSON files are Lean corpus facts. The package remains 59 main skills and 23 playbooks. Byte comparisons preserved **115 protected files**, including the core workflows/scripts, runtime, worker contract, model setup, marketplace, invocation policies and maintenance instructions. User model configuration remains unchanged; no deployment workflow was added.
- An independent same-model agent used the updated skill on a raw refund model without receiving the expected conclusion. It ran Lean and statechart in scratch, correctly reported `sorryAx`/exit 1, distinguished successful compilation from a proof, checked a numerical counterexample, and rendered both SVGs without changing inputs. The coordinator separately verified a missing explicit Lean toolchain exits 2 and creates no output. [Forward evaluation and missing-capability evidence](docs/upstream-0.15.49-forward.md). This is a bounded skill trial, not an independent source-code review.
- Tools: Node 22.23.1, Bun 1.4.2, TypeScript 7.0.2 with Node 22 declarations, fast-check 4.5.3, Temurin 21.0.13+9 and the upstream-pinned TLC jar (SHA-256 `936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88`). Official Lean 4.34.1 macOS ARM64 archive SHA-256 `9019fcd34e93fddf0ecf9d40d28f05a86ba563ac3b701a9c5116ce1c96379360` matched the upstream toolchain record and release asset digest. Rendering used Pele 1.9.0, Mermaid 11.16.0 and jsdom 26.1.0; metadata used PyYAML 6.0.3. Tools and dependencies stayed in temporary test directories.

No native Windows/Linux, real Bun/Deno statechart execution, screenshot-based SVG inspection, live payment product, PR lifecycle, persistent scheduler, cloud integration or installed-plugin refresh was exercised. The launcher tests simulate alternate runtimes; the Lean example does not establish behavior for every real project. The ordinary merge preserves the pristine snapshot parent and published history. See [inventory](docs/upstream-0.15.49.tsv).

---

# Validation of pstack-codex 0.15.48 — 2026-11-24

Pinned original `96af3b7a4eaf4bab2535d1591f29aae61a3c605d`; archive PAX identity and SHA-256 checked. Pristine snapshot `5589e78da6578a3113609e5a3b9d00591768ff0c`, tree `971573532de6714a4ddff8ec39b52d021ebf161a`, matches original file bytes and executable modes. This is a pinned main snapshot; signatures were not verified.

- Untouched core control passed **54 Bun tests / 154 assertions**, strict TypeScript and shell syntax. [Control log](docs/upstream-0.15.48-core-control.log).
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, strict TypeScript and shell syntax. Tools: Node 22.23.1, Bun 1.4.2 and TypeScript 7.0.2. Dependencies were installed only in writable temporary copies. [Integrated log](docs/upstream-0.15.48-core-port.log). The initial metadata check could not load a stale temporary PyYAML installation; provisioning PyYAML 6.0.3 in this run's temporary directory restored the validator, without repository changes.
- All upstream and integrated executable scripts are unchanged from their respective 0.15.46 baselines. Statechart's 407-test passing result below remains historical evidence; the statechart suite and its typecheck were not rerun for this instruction-only update. Its previously documented platform and runtime coverage limits remain.
- Three provenance regression tests, integrated snapshot ancestry and `git diff --check` passed. All 63 skill entrypoints passed the available skill-creator validator; 64 YAML files, seven JSON files and concrete relative links parsed/resolved. The collection contains 59 discovered main skills and 23 playbooks.
- Static instruction review covered ambiguous descriptions (list distinguishing signs before choosing), raw task-scoped inputs, preservation of user constraints, terminology and rewrite-only output, and unavailable source access (disclose the gap, omit unconfirmed citations, never claim a link was opened). New `agents/openai.yaml` retains upstream's explicit-only invocation policy. These are instruction evaluations, not live model compliance tests.
- Existing invocation policies, shared runtime, marketplace catalog, license, maintenance instructions and all script files are byte-identical to the prior integrated commit. The user's untracked model configuration is unchanged. No deployment workflow was added.

No independent agent review, live reframe workflow, external citation retrieval, delegated workflow, PR lifecycle, persistent scheduler, cloud integration or installed-plugin refresh was exercised. The ordinary merge retains the pristine snapshot as a parent. See [inventory](docs/upstream-0.15.48.tsv).

---

# Validation of pstack-codex 0.15.46 — 2026-11-20

Pinned original `fbb86c09bbb4a25e490aaed136899ced1e9140e4`; original releases and tags returned empty lists, so this is a pinned main snapshot. Archive PAX identity and SHA-256 `bb01b2820df415b77d33ce45339c9f4e7dcc0a3b529b60959a013bfe113805e3` checked. Pristine snapshot `1e967a72510148f34895ff4023ed9fd70af13923`, tree `b47cf6d63625b48fd77893233044849935cdae3d`, matches the original subtree bytes and modes. Signatures were not verified. The first codeload request returned HTTP 429; downloading the same pinned archive through GitHub's official API succeeded. Saved logs normalize trailing whitespace only.

- Untouched upstream core passed **54 Bun tests / 154 assertions**, TypeScript and shell syntax. [Core control](docs/upstream-0.15.46-core-control.log).
- Untouched statechart control passed **406 of 407 tests**, with the existing macOS relative-symlink fixture failure and zero skips. TypeScript reported the same four existing diagnostics. The 34 new Windows-line-ending cases passed in the control. [Control](docs/upstream-0.15.46-control.log), [type diagnostics](docs/upstream-0.15.46-control-types.log).
- Seven merge conflicts covered the omitted Cursor manifest, package version, model-default instructions and Windows launch guidance. Retained Codex model semantics; imported direct-Node Windows guidance with existing prerequisite and scratch-folder constraints. The statechart implementation and test patches merged cleanly.
- Full integrated statechart passed **407 tests, zero failures, zero skips**, including 33 CRLF/mixed-line corpus cases, the new message-parser case, actual TLC checks, signals/parent death, temporary-file cleanup, missing tools and Pele rendering. [Integrated log](docs/upstream-0.15.46-port.log). Strict statechart TypeScript passed. No new downstream executable patch was added: the only differences remain `run.ts`'s exit annotation and `test/cli.test.ts`'s macOS path and async callback fixes.
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, strict TypeScript and shell syntax. [Core log](docs/upstream-0.15.46-core-port.log). Three provenance regression tests, snapshot ancestry and `git diff --check` passed.
- Tools: Node 22.23.1, Bun 1.4.2, TypeScript 7.0.2 with Node 22 declarations, fast-check 4.5.3, temporary Temurin 21.0.13+9 and TLC jar SHA-256 `936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88`. Temporary rendering cache used Pele 1.9.0, Mermaid 11.16.0 and jsdom 26.1.0. Dependencies stayed in temporary test directories; no global installation occurred.
- All **62 skill entrypoints**, 63 YAML files, seven JSON files and concrete relative links validated. The package remains 58 main skills and 23 Codex playbooks. Byte comparisons preserved **76 protected files**, including the shared runtime, worker contract, marketplace, invocation policies, plan checker, Orchestrate, active model setup and model-routing instructions. The user's untracked model configuration remains unchanged.
- Static instruction review confirms the Windows launch alternative uses the same runtime scope, existing Java/TLC paths and fresh outputs. Missing capabilities remain blocked/unverified. Upstream's provider defaults and automatic Gemini migration do not override existing Codex configuration. The Claude adapter remains explicitly archived. These are static checks, not live model-selection or installation tests.

No native Windows or Linux execution, real Bun/Deno statechart runtime, independent agent review, live PR lifecycle, persistent scheduler, cloud integration or installed-plugin refresh was exercised. CRLF fixtures on macOS do not prove native Windows process termination. The ordinary merge preserves the pristine snapshot parent. See [inventory](docs/upstream-0.15.46.tsv).

---

# Validation of pstack-codex 0.15.43 — 2026-11-17

Pinned original `3fa33bb0f927bea2ccacd48a3cfda95145fb6bae`; original releases and tags returned empty lists, so this is a pinned main snapshot. Archive PAX identity and SHA-256 `f0719f639c75ea7dfe272ad1bfe47d650a841574de181575f9e10aac04b20e28` checked. Pristine snapshot `eecd0929bfeeefd5e66171c9aa9bf55744cd138e`, tree `71d8e1d1d718e2149dc43b2535618064f29cba6b`, matches the original subtree bytes and modes. Signatures were not verified. Saved logs normalize trailing whitespace only.

- Untouched upstream core passed **54 Bun tests / 154 assertions**, TypeScript and shell syntax. Its seven plan-checker tests were deleted upstream. [Core control](docs/upstream-0.15.43-core-control.log).
- Untouched statechart control passed **372 of 373 tests**, with one existing macOS relative-symlink fixture failure and zero skips. Four existing TypeScript diagnostics remain. The upstream statechart subtree is byte-for-byte unchanged from 0.15.42. [Control](docs/upstream-0.15.43-control.log), [type diagnostics](docs/upstream-0.15.43-control-types.log).
- Retained the existing exit-union annotation, canonical macOS temporary path and two async callback fixes in `run.ts` and `test/cli.test.ts`; all other statechart script files/fixtures remain upstream-exact. Full integrated suite passed **373 tests, zero failures, zero skips**, including actual TLC checks, launcher/signal handling, absent-tool behavior and Pele rendering. [Integrated log](docs/upstream-0.15.43-port.log). The [first run](docs/upstream-0.15.43-port-first.log) failed to load the declared `fast-check` dependency. Provisioning version 4.5.3 in the temporary test copy fixed the setup; no source edit was needed. Integrated TypeScript then passed.
- Tools: Node 22.23.1, Bun 1.4.2, TypeScript 7.0.2 with Node 22 declarations, temporary Temurin 21.0.13+9 and TLC jar SHA-256 `936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88`. Temporary rendering cache used Pele 1.9.0, Mermaid 11.16.0 and jsdom 26.1.0. No global dependency installation occurred.
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, TypeScript and shell syntax. The plan checker, fixture, seven Bun tests and test command are unchanged from the prior Codex version. [Core log](docs/upstream-0.15.43-core-port.log).
- Three provenance regression tests, integrated snapshot ancestry and `git diff --check` passed. All **62 skill entrypoints**, 63 YAML files, seven JSON files and concrete relative links validated. Counts remain 58 main skills and 23 port playbooks, including the retained Codex Orchestrate extension.
- Static instruction review covered: unavailable delegates or local files (report the gap or inline the pinned contract); failed mandatory checks (block publication); local-only scope (no PR or messaging); draft requests (override ready default); conflicts during babysitting (report to the owner, do not rebase); missing scheduler (no claimed wake); reflection with digest-only history (label evidence gaps and wait for edit approval); existing model choices (preserve them). These are text evaluations, not live delegated workflow tests. Removed template links and obsolete main-mode section references were checked.
- Byte comparisons preserved **69 protected files**, including marketplace metadata, invocation policies, license, maintenance instructions, core lockfile and retained checker/test command. The shared runtime changes only to propagate the worker startup contract. The user's untracked model configuration remains unchanged.

No Linux execution, real Bun/Deno statechart runtime, independent agent review, live PR lifecycle, persistent scheduler, cloud integration or installed-plugin refresh was exercised. The launcher suite simulates alternative runtimes. The ordinary merge retains the pristine snapshot parent and preserves published history. See [inventory](docs/upstream-0.15.43.tsv).

---

# Validation of pstack-codex 0.15.42 — 2026-11-16

Pinned original `bf0c7cd80abdbf7fe47b634978a7d1b4071f71a7`; no original releases or tags were returned, so this is a pinned main snapshot. Archive PAX identity and SHA-256 `dfde6b0fed4d9a23ee1ce4d6389edf32cb3f159314ce06ae9d74cd2d84378534` checked. Pristine snapshot `2396940c1b55191357c50fc4105d3ec87663fac6`, tree `ca1f48a4c8565485745aab0e6ce6145b176c4bf8`, matches the original subtree bytes and modes. Signatures were not verified. Saved logs normalize trailing whitespace only.

- Untouched core control passed 61 Bun tests / 179 assertions, strict TypeScript, and shell syntax. Untouched statechart control passed 372 of 373 tests, with the same macOS relative-symlink fixture failure and no skips. Its four TypeScript diagnostics are also unchanged baseline defects. [Control log](docs/upstream-0.15.42-control.log), [type diagnostics](docs/upstream-0.15.42-control-types.log).
- The existing three small fixes in `run.ts` and `test/cli.test.ts` merged cleanly. All other statechart script files and fixtures match upstream exactly. Full integrated suite passed **373 tests, zero failures, zero skips**, including actual TLC differential/corpus checks, missing tools, launchers, signals, nested-state edges, and Pele SVG rendering. [Integrated log](docs/upstream-0.15.42-port.log).
- Tools: Node 22.23.1, Bun 1.4.2, TypeScript 7.0.2 with Node 22 declarations, temporary Temurin 21.0.13+9, and upstream-pinned TLC jar SHA-256 `936a262061c914694dfd669a543be24573c45d5aa0ff20a8b96b23d01e050e88`. Rendering used temporary Pele 1.9.0, Mermaid 11.16.0, and jsdom 26.1.0. Integrated statechart typecheck passed.
- Two additional real SANY checks used temporary models with an undefined operator and invalid syntax. Both exited 2, reported the specific source diagnostic, and published no output. [Smoke log](docs/upstream-0.15.42-sany.log).
- Integrated core passed **61 Bun tests / 179 assertions and four Node regression tests**, strict TypeScript and shell syntax. The first concurrent run timed out in the unchanged fork-identity subprocess test at its existing 2-second bound; rerunning the complete core suite alone passed without code or timeout changes. [Initial run](docs/upstream-0.15.42-core-first.log), [passing run](docs/upstream-0.15.42-core-port.log).
- Three provenance regression tests, integrated snapshot ancestry, and `git diff --check` passed. All 62 skill entrypoints passed the available skill-creator validator; 63 YAML files, seven JSON files, and concrete relative links parsed/resolved. The collection remains 58 discovered main skills and 23 playbooks.
- Instruction review checked the following cases against the actual port text; these are static evaluations, not live agent runs. With no delegation, how explains inline and reports the limitation. With no authorized Git/PR access, why reports the evidence gap instead of inventing motivation. Recall does not depend on the deleted why investigators or extend history scope. Same-vendor families, inherited aliases, an unknown parent vendor, and unavailable cross-vendor models cannot supply an Arena judge. Setup preserves existing user choices and retired role entries. Sharpen asks the later executor to experiment and does not execute the task itself.
- Byte comparisons preserved 66 protected files, including the shared runtime, marketplace catalog, license, maintenance instructions, core lockfile, and invocation policies. The user's untracked model configuration is unchanged. No checked-in deployment workflow was added.

No Linux execution, real Bun/Deno statechart runtime, independent agent review, live delegated workflow, PR lifecycle, persistent scheduler, cloud integration, or installed-plugin refresh was exercised. The launcher suite simulates alternative runtimes; that is not a real Bun/Deno integration test. Dependencies and diagnostic fixtures stayed in temporary test directories. The ordinary merge retains the pristine snapshot as a parent. See [inventory](docs/upstream-0.15.42.tsv).

---

# Validation of pstack-codex 0.15.36 — 2026-11-03

Pinned original `4dd1d05818d19792e7cd6e818f1667f95f7e1dbe`; archive PAX identity and SHA-256 checked. Pristine snapshot `f1e82333be428871db30dc906a7501d23b3a592c`, tree `4719e1c4b4c43bac85d4206a8b41dd2899769c1c`, matches original file bytes and executable modes. Signatures were not verified.

- Untouched core control passed 61 Bun tests / 179 assertions, strict TypeScript and shell syntax. Integrated core passed the same 61 tests plus four Node port regression tests, strict TypeScript and shell syntax. [Integrated core log](docs/upstream-0.15.36-core-port.log).
- Untouched statechart control passed 366 tests and failed the macOS relative-symlink fixture, with zero skips. It also reported four TypeScript diagnostics. [Control and reproduction evidence](docs/upstream-0.15.36-blocked.md) remains historical.
- Three small fixes in two files canonicalize the test temporary directory, preserve the exit-code union, and give two signal-test callbacks a void result. The separate fixed control passed all 367 tests and TypeScript 5.9.3 and 7.0.2. [Fix evidence](docs/upstream-0.15.36-fixes.md).
- Full integrated statechart passed **367 tests, zero failures, zero skips** using Node 22.23.1, temporary Temurin 21.0.13, the checksum-pinned TLC jar, and temporary rendering packages. Actual TLC differential/corpus checks, launcher and signal handling, missing-capability paths, and Pele SVG rendering ran. [Integrated log](docs/upstream-0.15.36-port.log). Integrated statechart typecheck passed TypeScript 7.0.2 with Node 22 declarations.
- Three provenance regression tests, integrated snapshot ancestry, and `git diff --check` passed. All 62 skill entrypoints passed the available skill-creator validator; 63 YAML files, seven JSON files, and concrete relative links parsed/resolved.
- Independent same-model review found no defects in the two-file patch and reran six launcher/signal tests successfully. Comment review found no changed comments or required deletions. A separate read-only instruction evaluation covered absent scheduling, old-store recovery and late workers, missing distinct-family judges, missing TLC, and isolated adversarial repros. No active callers of removed interfaces remain.

Dependencies were installed only in temporary test copies. No Linux, Bun/Deno statechart runtime, live PR lifecycle, persistent scheduling, cloud integration, or model-authored end-to-end workflow was exercised. Instruction evaluation is not live integration coverage. The old Linux preload harness is superseded rather than carried forward. User model configuration and installed invocation policies are unchanged. See [inventory](docs/upstream-0.15.36.tsv).

---

# Validation of pstack-codex 0.15.32 — 2026-10-26

Pinned original `99b609a72323b70204eab407c622f436e858e112`; archive PAX identity and SHA-256 checked. Pristine tree `880564357e051d7c7802da1cb5d8df1d0b008299` matches the original subtree. Signatures were not verified.

- Untouched core control passed 82 Bun tests and 282 assertions, plus strict TypeScript. Integrated core passed 82 Bun tests, four Node tests, strict TypeScript, and shell syntax.
- Untouched statechart control had 128 passes, 17 failures, and five skips. [Original control log](docs/upstream-0.15.32-control.log).
- The first integrated candidate had 141 passes, four failures, and five skips. [Historical candidate log](docs/upstream-0.15.32-port.log). The old Node test preload incorrectly rejected empty-directory claims, and three new race callers still used Linux LD_PRELOAD with a JavaScript file.
- Fresh focused reproduction passed one test and failed four. After the test-only fix, those five tests and a new injection probe all passed. [Before](docs/upstream-0.15.32-repro-before.log) and [after](docs/upstream-0.15.32-repro-after.log) preserve actual output. The probe verifies that the competitor arrives and that injection occurs only once.
- Full final statechart run with Node 22.23.1, Temurin 21.0.13, TLC 2.19, Pele 1.8.0, and resvg-js 2.6.2 passed **146 of 151 tests, zero failures, five explicit skips**. [Final log](docs/upstream-0.15.32-final.log). PNG rendering and missing-capability behavior ran. The skips cover real mise discovery, three unavailable font combinations, and Linux PID namespaces on macOS.
- Three provenance regression tests, integrated snapshot ancestry, `git diff --check`, and validation of 62 skill entrypoints, 63 YAML files, five JSON files, and concrete relative links passed.
- Independent same-model review found no actionable issues in the portable injection or its callers. Existing ownership and recovery assertions remain. All production statechart scripts and fixtures match upstream bytes.

Tests used temporary Java/TLC and renderer packages. Installation helpers remain upstream-exact; the Codex skill requires explicit installation scope and preflights tools and cache paths. No actual FUSE mount, Linux runtime, real mise installation, or live ketchup-video/model-authored workflow was tested. Fault injection demonstrates simulated filesystem behavior, not coverage of every filesystem. See [inventory](docs/upstream-0.15.32.tsv).

---

# Validation of pstack-codex 0.15.30 — 2026-10-23

Original source `9b93e81fb2921b9263d9463c15bafeabfe3903aa`, pristine subtree `ed6351a9f6ec6e18cc2dbf2ba673effa33f3c9fe`. Archive PAX identity, SHA-256, and GitHub subtree identity checked; signatures not verified.

- Untouched upstream control: existing 68 Bun tests / 246 assertions passed; strict TypeScript and shell syntax passed (initial typecheck exit 137 cleared on retry).
- Original statechart tests: 61 passed, five failed, one Linux PID-namespace test skipped on macOS. [Original failure log](docs/upstream-0.15.30-control.log) preserves the baseline.
- Fixed only the test harness: canonical temporary paths align Node and Java paths; portable Node `fs.renameSync` fault injection replaces Linux `LD_PRELOAD`. Existing recovery, concurrent changes, and foreign-file assertions remain. All production statechart scripts and fixtures match upstream bytes.
- Six targeted path/rename tests passed. Full statechart suite with Node 22.23.1, Temurin 21.0.13 and TLC 2.19: **66 passed, zero failed, one platform skip**. [Full result](docs/upstream-0.15.30-port-tests.log). Linux PID namespaces remain untested on macOS; this is the same explicit platform exclusion as upstream.
- Without TLC: 29 passed, zero failed, 38 explicitly skipped; missing-capability behavior remains covered.
- Integrated existing suite: **68 Bun tests, four Node tests**, strict TypeScript and shell syntax passed. Three provenance regression tests passed; integrated snapshot ancestry verified after commit.
- All 61 skill entrypoints, 62 YAML files, five JSON files and concrete relative links validated. New skill keeps explicit-only invocation, shared runtime, scratch copies, scope boundaries, and blocked/unverified reporting when required tools are absent.

No actual PNG rendering or end-to-end model-authored skill workflow was exercised. Java/TLC remain temporary test tools and are not bundled. Package version follows upstream 0.15.30. See [inventory](docs/upstream-0.15.30.tsv).

---

# Version alignment to 0.15.29 — 2026-10-23

Metadata-only change from port 0.2.5 to the integrated upstream version 0.15.29. Manifest and provenance versions match. Three provenance regression tests, integrated ancestry validation, JSON parsing, and `git diff --check` passed. Runtime suites were not rerun because executable and skill content did not change. Historical validation below remains evidence for the same runtime content.

---

# Validation of pstack-codex 0.2.5 — 2026-10-20

Original pstack 0.15.29 at `88d47514b82e7c44f00f2b2a72ff6dd12158038c` changes eight upstream paths. Archive PAX identity, SHA-256, file bytes, and executable modes were checked; signatures were not verified.

- Untouched upstream control: 68 Bun tests / 246 assertions, strict TypeScript and shell syntax passed.
- Integrated port: 68 Bun tests and four Node tests passed, with strict TypeScript and shell syntax checks.
- Three provenance regression tests passed; integrated ancestry checked after committing the ordinary merge.
- All 60 skill entrypoints, 61 YAML files, five JSON files, and concrete relative links validated with the skill-creator validator and metadata/link checks.
- Reviewed all eight upstream changes and seven conflict paths. Sharpen retains explicit invocation and user constraints; it returns a prompt without executing the requested task. No new tool capability is required, including when external tools are unavailable. Runtime contracts, executable scripts, dependency lock, models, and scheduler are unchanged.

Instruction review and regression checks do not establish live model compliance. No live skill invocation, plugin installation, scheduler, or external integration was exercised. See [inventory](docs/upstream-0.15.29.tsv).

---

# Validation of pstack-codex 0.2.4 — 2026-10-20

Original pstack 0.15.28 at `ddf824aff1e55ba14bd666b30bce3fc69962abe6` changes 26 subtree paths. PAX identity and archive SHA-256 were checked. The pristine imported snapshot matches the archive's 172 files and executable modes; signatures were not verified.

- Untouched upstream control: **68 Bun tests**, 246 assertions, zero failures; watcher strict TypeScript and shell syntax checks passed.
- Integrated port: **68 Bun tests + 4 Node tests**, zero failures; watcher strict TypeScript and shell syntax checks passed.
- **3 provenance regression tests passed**. Integrated source ancestry is checked after the ordinary merge commit.
- Skill-creator validation passed for **60 skill entrypoints**; **61 YAML files, 5 JSON files, and 340 concrete relative links** validated. No conflict markers remain.
- Reviewed new skills for unavailable verifiers, isolated negative controls, blocked sync commits, bounded proof claims, empirical fallback labels, existing user work, and product-fix scope. Setup only offers the workflow; it does not install tools or run verification on its own. These are instruction reviews, not end-to-end generated verifier trials.
- Reviewed clean merges and host conflicts. Codex runtime, model schema, executable scripts, lockfile, and marketplace catalog remain unchanged. Claude mapping instructions are labeled archived reference and are not used as Codex runtime behavior.

No live formal verifier, generated project skill, plugin installation, scheduler, external service, or UI journey was exercised. Temporary test dependencies are not bundled. See [the inventory](docs/upstream-0.15.28.tsv) for per-file source dispositions.

---

# Validation of pstack-codex 0.2.3 — 2026-10-16

Original commit `99743e9c151c8537cbbf1f98bb38f34ef3368453` changes 12 pstack paths while retaining upstream version 0.15.25. All **169 pristine source files and executable modes** match the downloaded archive. PAX commit identity and archive SHA-256 were checked; signatures were not verified.

- Untouched upstream control: **68 Bun tests**, 246 assertions, zero failures; strict watcher TypeScript and shell syntax checks passed.
- Integrated port: **68 Bun tests + 4 Node tests**, zero failures; strict watcher TypeScript and shell syntax checks passed.
- **3 provenance regression tests passed**; integrated ancestry is checked after committing the ordinary merge.
- Skill-creator validation passed for **58 skill entrypoints**; **59 YAML files, 5 JSON files, and 321 concrete relative links** validated. No conflict markers remain.
- Reviewed every upstream change, including clean merges. Seven conflicts preserve Codex packaging, invocation metadata, skill syntax, and worker-slot/model bindings while incorporating the changed engineering guidance. The shared runtime, model setup, scheduling, integrations, executable scripts, dependency lock, and marketplace catalog are unchanged.
- Behavioral checks include the existing unavailable-forge and missing-scheduler-marker cases. New text was reviewed for legitimate-state guards, observable test effects, stale-state evidence, and preserved permission boundaries; no new host capability is introduced.

This is instruction/metadata review plus executable regression coverage, not a live agent workflow trial. Plugin installation, scheduling, external services, and UI behavior were not exercised. Dependencies remained in temporary writable copies. See [the per-file inventory](docs/upstream-0.15.25-99743e9c151c.tsv).

---

# Validation of pstack-codex 0.2.2 — 2026-10-15

Original pstack **0.15.25** at `850d7f2e9f5e55dff7eb00a0a479337fe79eb22f` changes 42 paths from 0.15.23, including the new sharpen skill and executable forge changes. The pristine snapshot `ceea2de5498da4b7796ca6e0c64bce1b36ff8ae0` matches all **169 source files** and executable modes from the archive. Archive PAX identity and SHA-256 were checked; signatures were not verified.

- Untouched upstream control: **68 Bun tests passed**, 246 assertions, zero failures; strict watcher TypeScript and shell syntax checks passed.
- Integrated port: **68 Bun tests + 4 Node tests passed**, zero failures; strict watcher TypeScript and shell syntax checks passed. Locked dependencies stayed in temporary writable copies.
- The existing worktree fixture now also exercises GitHub fallback, Origin precedence and draft PR holds, and unavailable forges. Paths with spaces, dirty-file preservation, explicit/fallback bases, invalid refs, and missing-history protection remain covered. A new assertion initially used the remote column rather than the PR column; correcting the fixture index made the check pass without changing production behavior.
- **3 provenance regression tests passed**. Source ancestry and local version are checked after the merge commit, before publication.
- **58 skill entrypoints, 59 YAML files, 5 JSON files, and 318 concrete relative links** validated with the skill-creator validator and metadata/link checks.
- Reviewed changed instruction paths for native delegation, explicit/inherited model settings, unavailable speed/scheduler/verifier behavior, user authorization, pinned package instructions, isolated writer replacement, and single-writer state. This is instruction review, not a live agent trial.
- Original orchestration and watcher changes are retained unchanged. The worktree audit retains only its existing Codex path/history adaptations; its forge behavior is upstream's. The Bun lockfile and license are unchanged.

No live plugin installation, scheduler, cloud worker, UI journey, GitHub/Origin PR mutation, or external integration was exercised. Forge tests use fixture CLIs; they do not establish compatibility with every live forge/version. No global settings or installed caches were changed. See [the inventory](docs/upstream-0.15.25.tsv) for per-file provenance.

---

# Validation of pstack-codex 0.2.1 — 2026-10-14

Original pstack **0.15.23** at `5108b719a7aa484ef1a9781f587c7bbeac793f92` was compared against the prior pristine snapshot: 10 changed paths, including one new skill. The integrated port uses ordinary merge ancestry; eight conflict paths were resolved by preserving Codex contracts and incorporating the reviewed original changes.

- Untouched upstream control: **63 Bun tests passed**, 232 assertions, zero failures; strict watcher TypeScript check passed.
- Integrated port: **63 Bun tests + 4 Node tests passed**, zero failures; strict TypeScript and shell syntax checks passed.
- Provenance checker regression suite: **3 tests passed**. The integrated snapshot ancestry is checked after committing the merge.
- All **57 skill entrypoints**, 58 YAML files, and JSON metadata validated; concrete relative links resolved after correcting a ketchup link during validation.
- Reviewed the new explicit-only skill, read-only ketchup behavior, package-relative delegate fallback, and preservation of the shared runtime contract. Metadata validation is not a live behavioral trial.
- Original archive identity was checked using its PAX commit; source hash is in `UPSTREAM.json`. The imported snapshot is verified against the extracted source, including file modes. Signature verification was not performed.

Tooling and dependencies stayed in temporary writable test copies; no global installation or settings changes occurred. Live agent delegation, plugin installation, scheduling, external integrations, and visual catch-up rendering were not exercised. Existing executable scripts and the lockfile did not change.

---

# Maintenance structure validation — 2026-10-13

The runtime remains pstack-codex 0.2.0 / original pstack 0.15.21. This change introduces Git ancestry, maintenance documentation, and a read-only provenance checker.

- All **167** imported upstream file blobs and executable modes matched the previously pinned original archive. Archive SHA-256 and PAX commit matched `UPSTREAM.json`; signatures were not checked.
- The one-time history bridge preserved the complete prior main tree. Exact commits/trees are in [the history record](docs/upstream-history.md).
- A disposable clone accepted a synthetic future upstream change through a normal merge and preserved the Codex runtime contract. The documented isolated-worktree copy reproduced the original tree, removed a stale file, and preserved the worktree's `.git` link.
- `python3 scripts/check-upstream.test.py`: **3 tests passed**, including five mismatched-provenance/version cases and rejection of an unmerged snapshot.
- `python3 scripts/check-upstream.py`: integrated baseline verified.
- All **56** skill entrypoints and YAML/JSON metadata validated; concrete relative Markdown links resolved. `git diff --check` passed.
- Runtime paths (`skills`, `agents`, `automations`, `assets`, root skill/manifest, and LICENSE) remain unchanged from the published pre-bridge tree. Existing runtime suites were not rerun for this maintenance-only change; their prior results are retained below.

No plugin installation, live scheduling, external workflow, or new upstream release was tested in this change. No global Codex settings were modified. The provenance checker needs the recorded snapshot in local Git history; use a full clone or fetch the missing history before running it.

---

# Validation of pstack-codex 0.2.0

Checked on 2026-10-13 on macOS against original pstack **0.15.21**, commit `fe53d9e9093dbb9ae298563b1a9d702dd6e2ca08`. The source identity is recorded in [UPSTREAM.json](UPSTREAM.json). Validation used isolated source copies and temporary tooling; dependencies are not bundled in the delivered package.

| Check | Result |
|---|---|
| Untouched upstream control | `bun test orch watch-pr check-plan.test.ts`: **63 passed**, zero failed, 232 assertions. Watcher strict TypeScript check passed. |
| Integrated port tests | `bun run test`: **63 Bun tests + 4 Node tests passed**, zero failed. Includes all new upstream pagination and Markdown-fence tests plus the Codex-specific checks. |
| Worktree regression | Verified dirty-file preservation and paths with spaces; explicit integration base; remote HEAD priority; master fallback; absent-history review; invalid flags/refs and missing-base failures. Used local fixture repositories and a fake GitHub CLI, not a live remote. |
| TypeScript | `tsc --project watch-pr/tsconfig.json --noEmit --strict` passed on the integrated port. |
| Shell | `bash -n worktree-audit.sh` passed. |
| Skill metadata | skill-creator `quick_validate.py` passed for **56 entrypoints**: 52 main skills, three Benny skills, root entry. |
| Structured metadata and links | YAML/JSON parsed and all concrete relative Markdown links resolved; template placeholders excluded. |
| Layout and provenance | All 52 upstream main skill directories and 23 playbooks retained; original LICENSE and Bun lockfile unchanged. Per-file dispositions recorded in [the inventory](docs/upstream-0.15.21.tsv). |
| Independent instruction review | Read-only review found no substantive issue in sampled changed skill flows and the update guide. One duplicated reviewer heading was removed. This was instruction review, not a live workflow trial. |
| Update-guide rehearsal | The documented archive extraction commands reproduced the expected old/new package versions and skill paths. Three-way merging used `git merge-file` in a disposable copy, without needing a Git checkout. |

Tools: Bun 1.4.2, Node 22.23.1, upstream's frozen lockfile resolving TypeScript 7.0.2, and PyYAML 6.0.3 for skill validation. The original upstream release/tag pages listed no releases; the pinned source is a `main` snapshot. Cryptographic signatures were not verified.

The runtime contract, scheduling, model setup, invocation policies, history scope, and external-action boundaries were preserved. Instruction review and metadata validation do not establish end-to-end agent reliability. No live scheduler, GitHub mutation, cloud worker, Slack/tracker trigger, webhook, plugin installation, or real application verification journey was exercised in this update. The new verification requirements still need a real project to exercise them. No global settings or installations were changed.

To repeat script checks in a writable copy:

```bash
cd skills/poteto-mode/scripts
bun install --frozen-lockfile
bun run test
bun run typecheck
bash -n worktree-audit.sh
```

Use the available skill-creator validator for every `SKILL.md`. Follow [UPSTREAM.md](UPSTREAM.md) when integrating another upstream snapshot, and preserve the historical record below rather than attributing old forward trials to this release.

---

# Historical validation: pstack-codex 0.1.0

Checked on 2026-10-09 on macOS. Based on upstream pstack 0.15.15, commit `ccb5507cec1546dc88135c1139c811e6c59115ba`.

| Check | Result |
|---|---|
| skill-creator `quick_validate.py` | All 55 SKILL.md entrypoints passed: 51 main skills, three dormant Benny skills, and the new root entry. |
| YAML, plugin JSON, and local references | Metadata parsed; 273 concrete relative Markdown links resolved at validation time. Template placeholders were excluded. |
| Preserved layout | All 51 main skill directories, 23 playbooks, two role prompts, and the original LICENSE remain. |
| Existing `bun test orch watch-pr` | 52 passed, zero failed, 206 assertions. |
| Existing watcher TypeScript check | `tsc --project watch-pr/tsconfig.json --noEmit --strict` passed. |
| New Node port checks | Four passed: valid adapted plan; rejection of missing scheduling/legacy-only markers; retained review-lane requirement; dirty worktree preservation and conservative missing-history classification with spaces in paths. |
| Shell syntax | `bash -n worktree-audit.sh` passed. |
| Independent forward trial | A separate agent used the root skill to fix a local pagination fixture. It demonstrated one passing/two failing tests before the fix, then three passing tests and direct exported-API evidence. An unrelated user file was preserved. |
| Independent instruction review | Read-only routing, a twenty-task queue with three worker slots and a dirty checkout, and unavailable hourly scheduling were reviewed. Findings about stale tool arguments, history, provider assumptions, scope, and Benny paths were corrected. |

The forward trial prohibited nested agents, so it did not establish independent code-review execution. It exposed local-only/non-Git friction; the affected instructions were corrected afterward and metadata/reference checks rerun. This is one trial, not exhaustive behavioral coverage.

Test tooling was provisioned in an isolated build workspace with Bun 1.4.2 and Node 22.23.1. Runtime dependencies and the validation virtual environment are not bundled in the delivered package. The pinned Bun lockfile remains unchanged. Install Bun and the pinned script dependencies before using the advanced orchestration or PR watcher helpers.

No live scheduler, Slack/tracker trigger, webhook backend, remote worker, cross-provider model panel, PR publication, or plugin-directory installation was exercised. Those capabilities remain conditional on actual host tools and access. The package does not claim an automation is active merely because its instructions describe one.

To rerun script checks in a writable checkout, enter `skills/poteto-mode/scripts/`, run `bun install --frozen-lockfile`, then `bun run test` and `bun run typecheck`. Skill metadata validation additionally needs the host's skill-creator validator and PyYAML.
