---
name: no-prose
description: "Audit unstructured agent-facing prose, replace enforceable rules with code, types, lints, and tests, and prune remaining text by blinded ablation. Use for $no-prose."
---

# No prose

Read the [Codex runtime contract](../poteto-mode/references/codex-runtime.md) before executing this workflow.

Audit unstructured agent-facing text in scope, replace enforceable rules with executable code, types, lints, or tests, and keep only prose that proves its value under blinded ablation.

Scope defaults to the repository root, or to the directories and files the caller names. Work only on authorized source copies, never the installed plugin cache or unrelated global configuration. An audit-only request is read-only: propose the edits in Step 2, then stop without editing files or starting mutation runs. Apply changes and run ablations only within the user's requested scope.

## 1. Inventory and classify

List every unstructured agent-facing file in scope, including `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/**`, `.cursor/skills/**`, `.agents/skills/**`, and architecture or spec docs. For multi-file audits, record each file's byte size and total bytes before and after edits. Classify each individual claim, not just whole files, into restates code or types, mechanically enforceable, or irreducible judgment call.

## 2. Enforce first and delete dead prose

Apply the [principle-encode-lessons-in-structure](../principle-encode-lessons-in-structure/SKILL.md) skill before ablating any prose.

1. Delete claims that restate code, types, package scripts, or rules an existing linter or compiler check already enforces.
2. Convert remaining mechanically enforceable claims in scope into types, typed APIs, lints whose error messages name the replacement, or tests. Verify each new check fails on a real violation, then delete the replaced prose completely. Never leave duplicate prose beside the check.
3. Never delete an operational, runtime, or security rule based on a speculative sketch for code you did not inspect or edit. Keep operational, risk, and policy guardrails until real enforcing code exists and passes verification.
4. Shrink always-on root files such as `AGENTS.md` and `CLAUDE.md` to concise survivors that checks cannot catch. Keep task-specific judgment calls in on-demand skills or path-scoped rules instead of moving them into always-on root files.

If zero prose survives Step 2, or if you are reviewing a single short file whose only survivors are concise unencodable operational or policy guardrails, stop here and reply concisely without adding an ablation section or byte-count ceremony. When the caller only asked for an audit across multiple docs, close with a brief next-step pointer to Step 3 for the surviving prose instead of padding the reply with an unrun plan.

## 3. Run a blinded ablation eval on surviving prose

Follow the [Eval playbook](../poteto-mode/playbooks/eval.md) of the **poteto-mode** skill for blinding and grading hygiene when authorized surviving prose remains to justify. Keep required operational, runtime, security and policy guardrails in every condition until real enforcing code passes verification; these rules are not pruning candidates merely because a score is low or a file was not opened.

1. Pick 1 or 2 representative real tasks from the repository, each with an objective rubric and automated stress or probe tests.
2. Pre-register the prune rule before running any arm. For example, drop the larger text set unless its median beats the smaller set by at least 2 points with no probe regressions.
3. Run 3 fresh isolated replicates per condition on clean commits that differ only in the eligible text under test. Use native delegates and separate worktrees for writers, respecting actual worker limits and configured supported models. Each replicate needs fresh context. If fresh isolated workers are unavailable, report that the ablation was not run; do not substitute repeated turns in one chat:

   - Condition A has the full current instructions and skills.
   - Condition B has domain-only instructions.
   - Condition C has minimal root instructions only, with zero optional skills and zero extra optional docs. Required guardrails remain in every arm. Host-injected instructions cannot be removed by editing files; record such contamination and do not claim a clean minimal condition.
4. Audit every run's task-scoped Codex tool trace for actual file opens and leaks, following the runtime history contract. Missing or summary-only traces leave reads and contamination unverified; they do not prove that a file was never opened. Distinguish files the agent actually opened from files merely sitting in the system prompt, and flag any cross-condition read of git history, sibling branches, or other runs.
5. Grade blinded diffs and built artifacts only. Strip branch names, commit SHAs, and agent notes before grading. Score with automated probe tests plus a separate judge model from another vendor, counterbalancing order for pairwise comparisons. Resolve the judge through [Arena](../arena/SKILL.md) and the runtime model contract. If no known other-vendor judge is supported and available, report the missing judgment and leave the ablation inconclusive; do not relabel a same-vendor run as independent cross-vendor evidence or prune based on unsupported scores.

## 4. Report, prune by the rule, and encode failures

1. Report the scorecard across Conditions A, B, and C with medians, replicate spreads, probe pass rates, and byte sizes before and after.
2. List every doc and skill that was never opened, every leak or blinding defect found in transcripts or artifacts, and every case where extra text helped or hurt.
3. Within the authorized edit scope, delete eligible docs, rules, or skills that fail the pre-registered prune rule on valid evidence. Do not delete protected guardrails or act on inconclusive, contaminated, or unverified results. Never rationalize keeping eligible prose that validly missed the bar.
4. Convert every recurring failure mode seen across replicates into a test, type, or lint instead of adding new prose.
