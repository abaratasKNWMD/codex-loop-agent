# Codex Factory Runtime Failure Audit

Generated: 2026-04-29

This audit tracks runtime frontiers observed or inferred from the factory runner. The goal is not to claim perfection; it is to make every known stop condition visible, recoverable where possible, and traceable when human/external action is genuinely required.

## Closed In This Pass

| Frontier | Failure Mode | Previous Behavior | Current Behavior |
| --- | --- | --- | --- |
| Post-audit verification | QA/safe-coding/council edits break tests after the task had already passed | Task marked failed and factory paused | `AUDIT_VERIFY_FAIL -> POST_AUDIT_REPAIR -> verify -> continue` |
| Repair timeout with useful edits | `codex exec` exits nonzero/timeouts after changing files | Repair attempt discarded without verification | Nonzero repairs with changed files are verified before being rejected |
| Missing audit report artifact | Auditor times out or fails without writing required `.md` | Task failed immediately | Orchestrator writes a degraded trace report and post-audit verification still gates acceptance |
| Simple task queue | Non-factory task queue ignored `verifyAfterEachTask` | Tasks could advance without verification | Simple queue now uses the same verify/repair/audit flow as factory mode |
| Run Next command | Manual single-task run skipped verification and always advanced cursor | A red task could be hidden by manual stepping | Run Next now verifies, repairs, audits and keeps cursor on failed task |
| Parallel batch verification | Integrated parallel batch remained red after repair | Could log failure and continue without marking tasks failed | Failed batch marks affected tasks failed and pauses when `pauseOnFailedVerification` is true |
| Final truth gate | Final review verification failed | Could still reach completed state | Final review verification now triggers repair; unresolved failure throws and prevents completed status |
| Resume cursor after pause | Failed task advanced `nextTaskIndex` before pausing | Restart could skip the red task | Pause-on-failure keeps the cursor on the failed task for repair/rerun |

## Remaining Controlled Frontiers

| Frontier | Risk | Current Control | Next Hardening |
| --- | --- | --- | --- |
| Provider/model block | Codex/Copilot flags, 403, timeout, content policy, auth drift | Runtime incidents JSONL/MD, retries, safe prompt hardening | Add automatic task shrinking and rephrase-on-policy-block |
| Factory planning phase failure | idea-hunter/task-synthesizer missing outputs | Phase output gates and retries | Add deterministic local fallback task generator after max retries |
| Audit quality degradation | Fallback report is evidence of missing audit, not a real audit | Degraded report plus post-audit verification and final review | Force final review to revisit any degraded audit paths explicitly |
| Browser/render quality | Build can pass while UI is visually broken | Frontier probe requires e2e/browser smoke path | Add screenshot/pixel checks where browser tooling is available |
| Packaging truth | Tauri config can exist without producing `.exe` | Probe requires config/toolchain before packaging claims | Add explicit artifact existence gate for release stage |
| Coverage theater | 80% can be gamed by excluding too much code | Coverage target and final frontier reports | Add minimum test count/assertion density and changed-file coverage heuristics |
| Secret leakage | Generated fixtures may contain credential-shaped values | Secret pattern scan on changed repair files | Scan every changed file after every task/audit, not only repairs |
| License drift | GitHub scout may inspire incompatible reuse | Prompt policy and reuse ledger | Add hard check for THIRD_PARTY_NOTICES when scout reports copied/adapted code |
| State corruption | `agent-state.json` malformed or stale | Load-state errors instruct reset; run lock prevents overlap | Add automatic quarantine/rebuild of malformed state with backup |
| Infinite loops | Forever/adaptive mode can cycle without value | Budget, supervisor restarts, max cycles | Add progress delta score and stop/replan if files/tasks do not improve |
| Disk growth | Runs, sandboxes, node_modules, coverage and dist grow over hours | Cleanup successful parallel sandboxes | Add retention policy for codex-runs and verification logs |
| External tools missing | npm/node/codex/rg/gh/cargo missing or PATH drift | Preflight scorecard and rg shim | Add per-command fallback recipes in runtime risk report |

## Stop Conditions That Should Remain Hard Stops

- Active run lock from another live process.
- Output path escapes the intended workspace.
- Secret-shaped values detected in generated code.
- Repair violates portfolio/product scope.
- Final review verification fails after repair attempts.
- Human-only blockers: real credentials, domain purchase, billing activation, production deploy approval.

## New Expected Loop

```text
task -> verify -> repair -> verify -> audits -> post-audit verify -> post-audit repair -> verify -> next
queue done -> final review -> final verify -> final repair -> verify -> completed
```

The factory should only pause on unresolved red verification, explicit human blockers, unsafe output, lock conflicts, or exhausted runtime/toolchain failures.
