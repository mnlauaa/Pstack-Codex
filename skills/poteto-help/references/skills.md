# Skills, playbooks and principles

| The user wants to | Skill |
|---|---|
| Do any non-trivial task with rigor | [`$poteto-mode`](../../poteto-mode/SKILL.md) |
| Check that the agent understood their goal and problem before it starts | [`$in-your-own-words`](../../in-your-own-words/SKILL.md) |
| Get a prompt rewritten deeper, not bigger, before sending it: what a top professional would add, their raw material and methods, and an outside check. It returns the prompt and doesn't do the task | [`$sharpen`](../../sharpen/SKILL.md) |
| Learn the expert words for what they're building, including words borrowed from neighboring fields, with every cited source checked, and get their description rewritten with them | [`$reframe`](../../reframe/SKILL.md) |
| Know how code works now, or where new code should live | [`$how`](../../how/SKILL.md) |
| Know why code is shaped this way, or where a number came from | [`$why`](../../why/SKILL.md) |
| Understand a change or subsystem, explained plainly | [`$teach`](../../teach/SKILL.md) |
| Catch up on their own recent work on a topic | [`$recall`](../../recall/SKILL.md) |
| Catch up on changes and every pending decision, with enough evidence and risk context to decide from the reply | [`$ketchup`](../../ketchup/SKILL.md) |
| Catch up like `$ketchup`, in a short subtitled video of slides, with the waiting calls as text under it | [`$ketchup-video`](../../ketchup-video/SKILL.md) |
| Know what a small diff could break outside itself | [`$blast-radius`](../../blast-radius/SKILL.md) |
| Settle types and module shape before code that crosses a function boundary | [`$architect`](../../architect/SKILL.md) |
| Get several attempts at one brief, merged into the best one | [`$arena`](../../arena/SKILL.md) |
| Run parallel checks over slices, or race workers, within available worker slots | [`$swarm`](../../swarm/SKILL.md) |
| Have independent adversaries try to break a change and report only findings a rerun proves | [`$interrogate`](../../interrogate/SKILL.md) |
| Fix a bug test-first when a cheap local test exists | [`$tdd`](../../tdd/SKILL.md) |
| Apply TypeScript rules to `.ts` or `.tsx` work | [`$typescript-best-practices`](../../typescript-best-practices/SKILL.md) |
| Strip comments before review, using a reviewer that didn't write them | [`$no-comments`](../../no-comments/SKILL.md) |
| Clean AI tells out of prose | [`$unslop`](../../unslop/SKILL.md) |
| Write docs, an RFC, a README, a PR description, or a commit message to a standard | [`$technical-writing`](../../technical-writing/SKILL.md) |
| Hear the last reply again in plain words | [`$bro`](../../bro/SKILL.md) |
| Give agents a scripted way to drive the app and prove behavior | [`$create-verification-skill`](../../create-verification-skill/SKILL.md) |
| Bring a verification skill and its feature map back in line with the app | [`$maintain-verification-skill`](../../maintain-verification-skill/SKILL.md) |
| Formally verify a race, invariant, or other property that tests rarely reach | [`$create-formal-verification-skill`](../../create-formal-verification-skill/SKILL.md) |
| Bring a formal verification back in line after the code it covers changed, and learn whether a failure is drift or a bug | [`$maintain-formal-verification-skill`](../../maintain-formal-verification-skill/SKILL.md) |
| Show a TLA+ model or a Lean 4 proof as Mermaid charts, with the shortest path to each rule break or unproven gap | [`$statechart`](../../statechart/SKILL.md) |
| Vet a performance number before reporting or acting on it | [`$benchmark-checklist`](../../benchmark-checklist/SKILL.md) |
| Run a large or cross-cutting change, or one to review after stepping away | [`$figure-it-out`](../../figure-it-out/SKILL.md) |
| Keep a decision log during a run, and review it afterward | [`$show-me-your-work`](../../show-me-your-work/SKILL.md) |
| Preview roles and reviewer counts without editing the project | [`$setup-pstack check`](../../setup-pstack/SKILL.md#check-without-changes) |
| Pick a model for each role and a reasoning budget | [`$setup-pstack`](../../setup-pstack/SKILL.md) |
| Turn their own working habits into a personal mode skill | [`$automate-me`](../../automate-me/SKILL.md) |
| Turn what a finished task taught into skill edits | [`$reflect`](../../reflect/SKILL.md) |
| Stop agents from repeating the same mistakes in this repo | [`$correct`](../../correct/SKILL.md) |
| Audit agent-facing prose, replace enforceable rules with code and checks, and prune the rest by blinded ablation | [`$no-prose`](../../no-prose/SKILL.md) |
| Build a page whose buttons wake a verified backend over a webhook | [`$make-bot-ui`](../../make-bot-ui/SKILL.md) |
| Find their way around pstack | `$poteto-help` |

If the table omits a skill under the package’s `skills/` directory, read its frontmatter and route by its description. The `principle-*` directories are covered under principles below.

Close calls:

- `$how` explains what the code does. `$why` explains the reasons. `$teach` runs one or both and explains the result plainly.
- `$arena` gives every worker the same brief and merges the best parts. `$swarm` splits work into slices or a race and returns one report.
- `$interrogate` reviews the diff. `$blast-radius` looks for breakage outside the diff and proves the one fact that makes the change safe.
- `$recall` rebuilds context across recent chats. Resuming one specific chat or branch is the Session pickup playbook.
- `$figure-it-out` designs one rigorous run. The Orchestrate playbook runs a program that spans days and many PRs. The Autonomous run playbook drives one task to a finish condition.
- `$correct` starts from recurring agent mistakes and encodes fixes. `$no-prose` audits existing docs, rules, and skills top-down and prunes eligible prose by blinded ablation; audit-only requests propose changes without editing.

Not in pstack:

- Cleanup and surface-control bindings are defined in the Codex runtime contract.
- Continuation and scheduling use available native tools; skill-creator is used when installed.
- pstack has no `/orchestrate` skill. Orchestrate is a `$poteto-mode` playbook. If the slash menu shows `/orchestrate`, another plugin provides it.

## Playbooks and principles

Playbooks are step lists inside `$poteto-mode`, not skills, so they have no slash command. Inside `$poteto-mode`, describing the task picks one, and these phrases name one directly:

- "babysit this pr" or "check on pr 123" runs Babysit. It drives the PR to merge-ready and stops there. It doesn't merge unless the user asks to merge, land, or ship.
- "land the stack" runs Shipping.
- "take over this branch" runs Session pickup.
- "pause safely" runs Pause safely.
- "full autopilot on this queue" runs Autopilot-full. "autopilot, don't merge" runs Autopilot-stack.
- "run the eval playbook" runs Eval.

Without `$poteto-mode`, a phrase such as "babysit this pr" can start another installed skill for the same job instead. The Playbooks section of [`poteto-mode`](../../poteto-mode/SKILL.md) lists every playbook and when it applies. [Guide page 6](../../../docs/guide/06-verify-and-ship.md) covers opening, babysitting, and landing a PR.

pstack has no planning skill. The host's planning mode, when available, works alongside it. For work that spans phases or stacked PRs, asking `$poteto-mode` for a plan runs the [Multi-phase plan playbook](../../poteto-mode/playbooks/multi-phase-plan.md), which writes the plan and doesn't implement it. For a design question, the Prototype playbook or `$architect` settles it in code first.

Principles are one-rule skills that `$poteto-mode` reads and cites in its replies. The user rarely invokes one. They steer with the names instead, as in "apply prove it works. show me the real output." Typing `/principle-<name>` still loads one on demand. [Guide page 8](../../../docs/guide/08-principles.md) lists them.
