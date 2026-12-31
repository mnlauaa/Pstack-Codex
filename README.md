# Pstack for Codex

A community-maintained Codex port of [Lauren Tan’s pstack](https://github.com/cursor/plugins/tree/main/pstack): engineering skills, autonomous workflows, delegated reviews, and verification tools.

This port tracks the original upstream while adapting its instructions to Codex’s tools and authorization boundaries. It is not an official Cursor or OpenAI project.

**Port version:** 0.15.51+codex.1 · **Upstream:** 0.15.51 · **Source commit:** [`aa9d1df`](https://github.com/cursor/plugins/tree/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack)

## What’s included

- **60 main skills** for implementation, investigation, architecture, reviews, testing, and technical writing.
- **23 playbooks** for coordinated development and longer-running work.
- Codex adaptations for native delegation, model inheritance, worktree isolation, scoped history, and supported scheduling.
- Plan validation, worktree auditing, and GitHub PR-watching scripts.
- `$ketchup-video` for a silent visual catch-up with pending decisions kept as text.
- `$ketchup` for a visual catch-up with every pending decision, its evidence, and risk.
- `$in-your-own-words` to confirm the agent understands your goal before work starts.
- [`$statechart`](skills/statechart/SKILL.md) to check a TLA+ model or audit a Lean 4 proof, then draw model bug paths, lemma dependencies and proof trees as Mermaid charts; rendering is a separate step.
- `$sharpen` to rewrite a prompt with expert methods, raw sources, an outside check, and experiments for empirical choices, without executing the task.
- [`$reframe`](skills/reframe/SKILL.md) to name your problem with source-checked expert terms and neighboring-field analogies, then rewrite your description without implementing it.
- `$create-formal-verification-skill` and `$maintain-formal-verification-skill` for bounded property checks and keeping them aligned with the code. Verifiers are not bundled.
- [`$no-prose`](skills/no-prose/SKILL.md) to audit agent-facing text, replace enforceable rules with checks, and evaluate remaining prose. Audit-only requests leave files unchanged; operational and policy guardrails remain protected. Try `$no-prose review this repo; propose cuts without editing files`.
- Source provenance, a change log, and a three-way merge guide for future upstream updates.

## Install in Codex

Register this repository as a marketplace using the Codex CLI:

```bash
codex plugin marketplace add mnlauaa/Pstack-Codex --ref main
codex plugin marketplace list
```

Restart the desktop app, open Plugins, select **Pstack for Codex**, and install **pstack-codex**. Start a new chat and select **poteto-help** for a tour or **poteto-mode** to run a workflow. Adding the marketplace makes the plugin discoverable; it does not itself install the plugin.

The [marketplace catalog](.agents/plugins/marketplace.json) points to this repository’s root plugin. Plugin installation discovers the 60 main skills under `skills/`; the root `SKILL.md` is a separate entry for direct use, and the dormant Benny skills are outside that discovery directory.

## Update an existing installation

If you installed from the Git marketplace tracking `main`, refresh it and check the installed version.

```bash
codex plugin marketplace upgrade pstack-marketplace
codex plugin list --marketplace pstack-marketplace
```

Look for `pstack-codex@pstack-marketplace` with version `0.15.51+codex.1` or a later build. This build includes the [skill truncation fix](https://github.com/mnlauaa/Pstack-Codex/issues/1). Restart the desktop app if it was open, then start a new chat.

When the Git revision changes, [Codex refreshes installed plugins from that marketplace](https://github.com/openai/codex/blob/rust-v0.177.0/codex-rs/core-plugins/src/manager.rs#L3356-L3367) even if the version string stayed the same. If the marketplace is current but the installed copy is still old, run `codex plugin add pstack-codex@pstack-marketplace` and check the version again. See the [marketplace CLI documentation](https://developers.openai.com/plugins/build/plugins#add-a-marketplace-from-the-cli).

## Use the source directly

Clone the package:

```bash
git clone https://github.com/mnlauaa/Pstack-Codex.git
cd Pstack-Codex
```

Open your target project in Codex and point it at this package’s `SKILL.md`. Replace `/absolute/path/to/Pstack-Codex` with your clone’s location:

> Read /absolute/path/to/Pstack-Codex/SKILL.md. Use pstack to fix the reported bug in my repository. Reproduce it, make the smallest correct change, run the relevant checks, and get an independent review. Keep the result local.

Cloning alone does not register skills or alter Codex settings. The root [SKILL.md](SKILL.md) routes direct-use requests into the package. The bundled main skill is [poteto-mode](skills/poteto-mode/SKILL.md); [poteto-help](skills/poteto-help/SKILL.md) maps the other workflows.

## Codex behavior

Run [`$pstack-codex:setup-pstack check`](docs/guide/01-setup.md#preview-assignments) to preview the project's model assignments and reviewer counts without changing settings or launching workers.

Read the [runtime contract](skills/poteto-mode/references/codex-runtime.md). It binds native subagents, explicit worktrees, model inheritance, scoped history, real scheduling, and authorization. Model preferences are optional; [setup-pstack](skills/setup-pstack/SKILL.md) writes project-local JSON when requested. Panels default to independent inherited-model runs. Workers run within the host's actual limit.

The main collection retains its existing explicit-invocation policies. The new entry skill permits normal discovery. Internal skill names resolve within this package, avoiding collisions with other installed skills.

## Runtime prerequisites

Plain instruction workflows need no package installation. The GitHub-watcher tools need Bun, their pinned dependencies, and authenticated GitHub CLI. Orchestration uses native Codex tools and durable run files; the removed upstream orchestration CLI is no longer bundled. In a writable source checkout, run `bun install --frozen-lockfile` in `skills/poteto-mode/scripts/`. For an immutable plugin cache, use a writable copy. Node runs the plan checker. PR stacks follow actual dependencies and retain one writer per branch; independent work can target trunk directly.

`$statechart` requires a TypeScript-capable runtime (Node 22.18+ on the Node 22 line, Node 23.6+, Bun 1.1.5+, or Deno 2). TLA+ checks additionally require Java 11+ and TLC. Set `JAVA` to the Java binary and `TLA2TOOLS` to `tla2tools.jar`. SVG rendering uses Pele 1.9.0. Lean proof checks require an existing Lean/lake 4.34.1 toolchain (`LEAN_SYSROOT`); use a scratch package copy because `lake setup-file` may write build metadata. Lean files, Lake configuration and view modules execute code. These tools are not bundled. Use a prepared renderer cache or authorize installation into a temporary `XDG_CACHE_HOME`. Without explicit paths or a prepared cache, upstream helpers can attempt mise or npm installation. The Codex skill checks installation scope first and reports missing capabilities as blocked.

Persistent checks require a real scheduler exposed by the host. A skill and a polling process do not themselves keep a closed application running. Required live UI proof needs actual browser/app control and recording support where specified.

## Optional integrations

[Benny](automations/benny/FOR_AGENTS.md) remains dormant until explicitly configured. Its two workflows require verified connectors and triggers. [Bot UI](skills/make-bot-ui/SKILL.md) supports an existing verified webhook/wake backend; the archived Cursor setup is reference material only. Neither is activated by loading this package.

The [guide](docs/guide/README.md) retains the engineering walkthroughs. Use the runtime contract for host-specific behavior. [PORT.md](PORT.md) records the changes and validation limits.

## Updates

We track original `cursor/plugins/pstack` directly. The `upstream` branch holds its untouched subtree; `main` carries the Codex adaptation. Future changes merge through these shared ancestors. Maintainers should start with [AGENTS.md](AGENTS.md) and [UPSTREAM.md](UPSTREAM.md).

The `+codex.1` suffix identifies a maintenance build of upstream 0.15.51. [UPDATES.md](UPDATES.md) lists the features, fixes, and retained Codex differences. [UPSTREAM.md](UPSTREAM.md) explains how to merge the next original pstack update. [UPSTREAM.json](UPSTREAM.json) pins the integrated source. Upstream 0.15.51 added `$no-prose` and improved Eval with preregistered controls, repeated trials and counterbalanced judgments. The bundled runtime scripts are unchanged from 0.15.50. Codex scope, model settings, authorization and scheduling remain unchanged.

## Validation

The upstream checks enforce the Codex limit of 8,000 bytes per marketplace `SKILL.md`, including frontmatter. All 60 entries fit. Codex CLI loaded the full prompts for `poteto-mode`, `poteto-help` and `statechart` in an isolated offline test.

The latest checks passed 61 Bun tests, four Node tests, seven Python tests, core TypeScript and all 64 skill validators. See [VALIDATION.md](VALIDATION.md) for the scope and limits. Run the repository checks from the package root with Python 3, Git, Bun and Node installed.

```bash
python3 scripts/check-upstream.test.py
python3 scripts/check-upstream.py
cd skills/poteto-mode/scripts
bun install --frozen-lockfile
bun run test
bun run typecheck
bash -n worktree-audit.sh
```

## Attribution and license

Original pstack by **Lauren Tan**, distributed through [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack). This repository maintains the Codex adaptation and preserves the original [MIT license](LICENSE).
