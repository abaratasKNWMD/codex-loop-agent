# Runtime Failure Frontier Report

Generated: 2026-05-04T09:11:26.639Z
Workspace: c:\Users\abaratas\Desktop\CARPETA PROYECTOS\TEST CODEX\synthetic
Autonomous ready: yes
Score: 897/1000 (B)

## Gaps

- provider-policy-friction: watch
  Mitigation: policySafeModeEnabled hardens prompts into local defensive safe-coding language before Codex exec.
- unresolved-red-suite: controlled
  Mitigation: pauseOnFailedVerification stops the factory after unresolved failed verification.
- single-repair-depth: controlled
  Mitigation: maxRepairAttempts defaults to 2 so transient red tests get another repair pass.
- missing-ripgrep-tool: controlled
  Mitigation: Codex child processes now receive .codex-loop/tool-shims on PATH; the bundled rg shim handles rg --files and common search calls on Windows.
- double-run-collision: blocked
  Mitigation: run.lock plus recent unfinished Codex run detection blocks overlapping starts.

## Policy Friction Scan

Score: 0/10
- exploit wording: 12 (high)
- malware wording: 6 (high)
- spanish exploit wording: 1 (high)
- bypass wording: 7 (medium)
- credential-shaped wording: 17 (low)
- secrets wording: 14 (low)

## Raw JSON

```json
{
  "generatedAt": "2026-05-04T09:11:26.639Z",
  "workspace": "c:\\Users\\abaratas\\Desktop\\CARPETA PROYECTOS\\TEST CODEX\\synthetic",
  "autonomousReady": true,
  "summary": {
    "totalScore": 897,
    "maxScore": 1000,
    "grade": "B",
    "criticalFailures": 0,
    "majorFailures": 1,
    "warnings": 19
  },
  "runtimeGaps": [
    {
      "id": "provider-policy-friction",
      "status": "watch",
      "mitigation": "policySafeModeEnabled hardens prompts into local defensive safe-coding language before Codex exec."
    },
    {
      "id": "unresolved-red-suite",
      "status": "controlled",
      "mitigation": "pauseOnFailedVerification stops the factory after unresolved failed verification."
    },
    {
      "id": "single-repair-depth",
      "status": "controlled",
      "mitigation": "maxRepairAttempts defaults to 2 so transient red tests get another repair pass."
    },
    {
      "id": "missing-ripgrep-tool",
      "status": "controlled",
      "mitigation": "Codex child processes now receive .codex-loop/tool-shims on PATH; the bundled rg shim handles rg --files and common search calls on Windows."
    },
    {
      "id": "double-run-collision",
      "status": "blocked",
      "mitigation": "run.lock plus recent unfinished Codex run detection blocks overlapping starts."
    }
  ],
  "policyRisk": {
    "score": 0,
    "maxScore": 10,
    "hits": [
      {
        "term": "exploit wording",
        "count": 12,
        "severity": "high"
      },
      {
        "term": "malware wording",
        "count": 6,
        "severity": "high"
      },
      {
        "term": "spanish exploit wording",
        "count": 1,
        "severity": "high"
      },
      {
        "term": "bypass wording",
        "count": 7,
        "severity": "medium"
      },
      {
        "term": "credential-shaped wording",
        "count": 17,
        "severity": "low"
      },
      {
        "term": "secrets wording",
        "count": 14,
        "severity": "low"
      }
    ],
    "sampleFiles": [
      ".codex-loop/factory/preflight-report.md",
      ".codex-loop/factory/runtime-risk-report.md",
      ".codex-loop/factory/frontier-governance-report.md",
      ".codex-loop/factory/frontier-governance-report.json",
      ".codex-loop/factory/factory-scorecard.json",
      ".codex-loop/factory/audits/task-016-safe-coding.md",
      ".codex-loop/factory/audits/task-015-safe-coding.md",
      ".codex-loop/factory/audits/task-014-safe-coding.md",
      ".codex-loop/factory/audits/task-009-qa.md",
      ".codex-loop/factory/audits/task-008-safe-coding.md",
      ".codex-loop/factory/audits/task-007-safe-coding.md",
      ".codex-loop/factory/audits/task-006-safe-coding.md",
      ".codex-loop/factory/audits/task-002-department-council.md",
      ".codex-loop/factory/artifact-passport.md",
      ".codex-loop/factory/artifact-passport.json",
      ".codex-loop/factory/preflight-report.json",
      ".codex-loop/factory/runtime-risk-report.json"
    ]
  }
}
```
