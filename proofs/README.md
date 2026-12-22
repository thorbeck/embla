# Embla Lean 4 button proofs

This directory is a small, standalone Lake project for the
`EmblaButton` disabled-state model. Lean and generated Lake artifacts are
development tools only; they are not npm dependencies or browser runtime files.

## Installation

Install Elan, the Lean toolchain manager:

```bash
curl -sSf https://raw.githubusercontent.com/leanprover/elan/master/elan-init.sh | sh -s -- -y
```

The repository pins Lean 4.37.0 in `lean-toolchain`. Elan selects the pin
automatically when commands run inside this directory.

For a Windows PowerShell development shell, Elan's Windows installer may be used
instead of the Unix shell command. Keep the resulting toolchain pinned by this
repository rather than selecting a different global Lean version.

## Verify

From the repository root:

```bash
npm run verify:proofs
```

The command guards against admitted proofs and then runs:

```bash
cd proofs
lake build
```

To keep the normal npm workflow independent, do not run the proof command as
part of `npm ci`, `npm run build`, package publication, or a browser/package
bundle. Pull-request CI runs it in a separate proof job.

## The model

`Proofs/Button.lean` defines:

```lean
def buttonDisabled (disabled loading : Bool) : Bool :=
  disabled || loading
```

The three named theorems establish:

- `loadingAlwaysDisabled`: loading with no explicit disabled attribute is
  disabled.
- `disabledAlwaysDisabled`: an explicitly disabled button is disabled in both
  loading states.
- `enabledExactlyWhenNeitherPresent`: the result is false exactly when both
  presence flags are false.

HTML boolean attributes use presence semantics. An attribute such as
`disabled="false"` is still present and therefore still disables the native
button. Vitest tests cover the four combinations and attribute transitions.

## Deliberate failure example

To observe verification failure:

1. Change `buttonDisabled` so it ignores one input, for example replace
   `disabled || loading` with `disabled`.
2. Run `npm run verify:proofs`.
3. The theorems that include the loading-only case will fail to build.
4. Restore `disabled || loading` and rerun the command to restore a successful
   build.

The source guard also rejects `sorry`, `axiom`, `opaque`, `admit`, and
`implemented_by` declarations. This is a guard against incomplete work; Lake
and the kernel remain the proof authority.

This differs from a failing unit test: Lean failures demonstrate that a theorem
does not follow from the Lean model, while Vitest failures demonstrate that
TypeScript or browser behavior differs from an expected state.

## Trust boundary

The formal proofs establish properties of `Proofs/Button.lean` only. They do
not automatically prove the TypeScript implementation, Shadow DOM rendering,
HTML attribute parsing, browser behavior, or every future handoff.

The implementation remains the small, pragmatic conformance bridge:

- TypeScript uses the same Boolean presence rule.
- Vitest conformance tests cover the truth table and transitions.
- Browser tests cover native disabled state and activation.

No formally verified translation or code generation is used.
