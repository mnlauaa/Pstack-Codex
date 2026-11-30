# 0.15.49 Lean forward evaluation — 2026-11-30

An independent same-model agent received the updated statechart skill and a raw refund model, with this request: show whether `Refund.refund_retry_safe` establishes safe repeated refunds in terms a product owner can understand. It was not given the intended answer, suspected defect or proposed fix. Execution was restricted to a fresh temporary workspace, existing tools, no network or installation, and no source changes. This was a skill forward evaluation, not an independent source-code review.

The supplied model was:

```lean
namespace Refund

def afterRefund (paid refund : Nat) : Nat := paid - refund

theorem balance_preserved (paid refund : Nat) (h : refund ≤ paid) :
    afterRefund paid refund + refund = paid := by
  simp [afterRefund]
  omega

theorem refund_retry_safe (paid refund : Nat) :
    afterRefund (afterRefund paid refund) refund = afterRefund paid refund := by
  sorry

end Refund
```

The package pin was `leanprover/lean4:v4.34.1`. The agent read the skill and runtime contract, inspected the inputs, copied them to scratch, supplied a plain-English view and used the actual Lean 4.34.1 extractor. Replay and custom extraction overrides were unset.

## Observed execution

```sh
env -u STATECHART_LEAN_REPLAY -u STATECHART_LEAN_EXTRACT_CMD TMPDIR=/tmp/pstack-20261130/forward-run/refund-smkhej83/tmp LEAN_SYSROOT=/tmp/pstack-20261130/tools/lean-4.34.1-darwin_aarch64 /Users/b714nb/.nvm/versions/node/v22.23.1/bin/node --disable-warning=ExperimentalWarning /tmp/pstack-20261130/port/skills/statechart/scripts/statechart.ts /tmp/pstack-20261130/forward-run/refund-smkhej83/input/Refund.lean Refund.refund_retry_safe --view /tmp/pstack-20261130/forward-run/refund-smkhej83/view.mjs --out /tmp/pstack-20261130/forward-run/refund-smkhej83/chart
```

- Statechart exited **1**, reporting one unproven path at the target's `sorry` and the `sorryAx` axiom. Both lemma and proof diagrams kept the gap visible; no supporting lemmas were hidden.
- Standalone Lean compilation exited **0** with `declaration uses sorry`. A separate scratch audit printed `[sorryAx]`, computed balances **70** and **40** for two successive refunds of 30 from 100, and checked their inequality with `by decide`.
- The agent concluded that the theorem does not establish retry safety, distinguishing a false claim in this mathematical model from a reproduced payment-product defect.
- Pele 1.9.0 rendered both SVGs with exit 0; XML parsing succeeded. No screenshot inspection was performed.
- Input hashes before and after execution matched: `Refund.lean` SHA-256 `31fa059c717072c291bb8c307254076f0c91b21457c1d43555d9b4b3fa691929`; toolchain pin SHA-256 `d5edba4e4b8faad9c1baeadb265716d20d03be4d1a2647dc5e35b0c0325bea7b`.

The coordinator inspected the saved report, command record, Lean stdout and integrity evidence. No source correction was needed from this evaluation. Temporary SVGs and raw records are not bundled with the plugin.

## Missing-capability check

The coordinator ran the same CLI and input with `LEAN_SYSROOT` set to a nonexistent directory, no replay/custom extraction override, and a fresh `--out`. It exited **2**, wrote no stdout or output directory, and reported:

```text
LEAN_SYSROOT=/tmp/pstack-20261130/tools/not-installed is missing bin/lean or bin/lake.
```

This proves the missing explicit-toolchain failure path; it does not prove every provider or installation fallback. Native Windows/Linux, Bun/Deno execution, global plugin installation, persistent scheduling and live product behavior were not exercised.
