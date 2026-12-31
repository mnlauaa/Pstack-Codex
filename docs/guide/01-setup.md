# Set up pstack for Codex

Use this package's root SKILL.md directly, or register the folder using a supported local skill/plugin installation. Creating this folder alone does not globally install it. See the [package README](../../README.md).


## Pick your models

The default is the parent model with no effort override. Run [setup-pstack](../../skills/setup-pstack/SKILL.md) when you want role-specific choices. It writes project-local `.codex/pstack/models.json`, loaded at run start. A role is a model/effort object; a panel is a list. Only actual host-supported model/effort combinations are accepted. An inherited-model panel supplies independent runs, not cross-provider diversity.

Setup preserves existing model selections. Retired how-explorer and why roles are left in existing files but are no longer used; `how explainer` configures the single explanation delegate. Arena requires a known different vendor for its cross-judge and reports a skip when none is available.

Re-read changed configuration before the next dispatch. Existing agents keep their launch settings. A longer panel uses more total work and is queued within the available worker slots.

### Preview assignments

Ask `$pstack-codex:setup-pstack check` to inspect the current project without writing files or starting workers. For example, if three reviewers use the same model and effort, you will see three runs and one model choice to verify. The Arena judge pool supplies at most one judge. Inherited choices alone cannot provide a different vendor.

You can also run the [offline checker](../../skills/poteto-mode/scripts/check-models.mjs) with Node.js 18.3+ from your project root. Replace the example script path with its location in the package.

```sh
node "/path/to/Pstack-Codex/skills/poteto-mode/scripts/check-models.mjs"
node "/path/to/Pstack-Codex/skills/poteto-mode/scripts/check-models.mjs" --json "candidate models.json"
```

With no file argument, the checker reads `.codex/pstack/models.json` and shows the built-in defaults if absent. Run it from the project root. Both the default and any named candidate must resolve to regular `.json` files inside that directory, including when a path goes through a link. To preview a configuration from elsewhere, supply its JSON on standard input with `--json -`.

An explicitly named missing file, a rejected path, malformed JSON or an invalid role shape produces a nonzero exit. Unused role names and unrecognized assignment fields are warnings. An exit of zero means the file passed structural checks. Only the active host can confirm model availability, supported effort levels and vendor identity.

## Verify the real app

Use the existing project harness where possible. If it lacks the needed user path, [create-verification-skill](../../skills/create-verification-skill/SKILL.md) can create a project-local verification workflow. Confirm the actual control and recording tools are available before promising those checks.

## Verify a difficult property

Setup also offers [create-formal-verification-skill](../../skills/create-formal-verification-skill/SKILL.md) when no equivalent check exists. It targets properties such as retry or lease safety, states its bounds, and must demonstrate a failing broken variant. Accept the offer only when useful; declining does not block setup. Use [maintain-formal-verification-skill](../../skills/maintain-formal-verification-skill/SKILL.md) after covered code changes.

## Run your first task

Load the root skill and ask for a small real change with explicit acceptance checks and a delivery boundary. For example:

> Use pstack to add a --json flag to this command. Text output must stay byte-identical. Verify both and keep the changes local.

The workflow selects a playbook, tracks its steps using available planning tools or a checklist, and reports evidence and omissions. Follow [the runtime contract](../../skills/poteto-mode/references/codex-runtime.md) for worktrees, scheduling, permissions, and history.

Next: [Route work through poteto-mode](02-poteto-mode.md).
