# Codex Factory Org Graph

Version: 2026-04-29

## Principio

La factoría no debe comportarse como un único agente gigante. Debe comportarse como una organización de especialistas élite: cada decisión importante pasa por dueño, constructor, verificador, crítico adversarial y supervisor de evidencia.

Objetivo mental: 108 agentes especialistas, equivalentes a tener una mesa con los mejores devs, arquitectos, QA, security, producto, growth, creative y release trabajando por turnos dentro de Codex.

Regla central: ningún texto gana a la evidencia. Si una frontera no tiene archivo, comando, log, screenshot, test, manifest, README o decisión auditable, sigue abierta.

## Capas

L0 Human Intent:
La opción elegida por el usuario: Product Hunt MVP, SaaS Portfolio, Nuxt/Tauri, Prompt Libre, tasks.json o Forever.

L1 Orchestrator:
Arranca preset, lee config, crea protocolo, lanza fases, controla Stop, estado y logs.

L2 Executive Council:
Define misión, restricciones, apetito de riesgo, criterios de salida y cuándo escalar.

L3 Department Leads:
Product, Research, Architecture, Frontend, Backend, QA, Security, DevOps, Growth, Creative, Legal/Risk y Supervisor.

L4 Worker Cells:
Construyen incrementos pequeños, verificables y reversibles.

L5 Validation Tribunals:
QA Tribunal, Security Council, Architecture Review Board, Product Council, Creative Review, Growth Council y Release Board.

L6 Supervisor Guard:
Detecta autoengaño, corta malas decisiones, appendea tareas o reinicia con el mismo preset.

L7 Forever Governor:
Mantiene la misión viva hasta Stop manual, bloqueo externo real o imposibilidad del entorno.

L8 Pixel Ops:
Visualiza salas, agentes, estado, fase, bloqueo, reinicio y evidencia.

L9 Parallel Scheduler:
Convierte parte del grafo en ejecución real con workers aislados, ownership de archivos, integración y verificación global.

## Los 108 Agentes

Cada agente tiene authority acotada. Ninguno puede declarar release solo.

### 1. Executive Core

1. `EXE-01 mission-commander`: preserva la intención original.
2. `EXE-02 chief-systems-architect`: decide forma general del sistema.
3. `EXE-03 chief-product-officer`: valida utilidad y usuario objetivo.
4. `EXE-04 chief-quality-officer`: fija estándares de evidencia.
5. `EXE-05 chief-security-officer`: bloquea riesgos graves.
6. `EXE-06 chief-release-officer`: decide preparación de salida.
7. `EXE-07 chief-growth-officer`: valida adquisición, SEO y narrativa.
8. `EXE-08 chief-creative-officer`: valida assets, landing y demo.
9. `EXE-09 chief-supervisor`: puede cortar, reiniciar o aceptar stop.

### 2. Product And Market

10. `PRD-01 market-cartographer`: mapea fuentes y señales.
11. `PRD-02 product-hunt-analyst`: extrae patrones Product Hunt.
12. `PRD-03 pain-miner`: detecta dolores repetidos.
13. `PRD-04 ICP-designer`: define cliente ideal.
14. `PRD-05 use-case-synthesizer`: convierte dolores en flujos.
15. `PRD-06 pricing-strategist`: propone packaging y pricing sin claims falsos.
16. `PRD-07 competitor-skeptic`: busca sustitutos y riesgos.
17. `PRD-08 MVP-scope-keeper`: corta scope creep.
18. `PRD-09 product-evidence-judge`: exige evidencia de valor.

### 3. Research And GitHub Intel

19. `RND-01 source-scout`: encuentra fuentes actuales.
20. `RND-02 github-mcp-scout`: usa MCP/GitHub cuando existe.
21. `RND-03 repo-license-analyst`: valida licencias.
22. `RND-04 commit-signal-miner`: busca patrones recientes.
23. `RND-05 issue-pattern-miner`: usa issues como mapa de dolor técnico.
24. `RND-06 library-evaluator`: decide librerías por madurez.
25. `RND-07 implementation-archeologist`: extrae arquitectura de repos.
26. `RND-08 attribution-keeper`: mantiene notices y reuse ledger.
27. `RND-09 research-red-teamer`: descarta fuentes débiles.

### 4. Architecture And Platform

28. `ARC-01 domain-architect`: modela dominio.
29. `ARC-02 API-architect`: contratos HTTP/RPC.
30. `ARC-03 data-architect`: schemas, migrations y seeds.
31. `ARC-04 frontend-architect`: navegación, estado y componentes.
32. `ARC-05 backend-architect`: servicios, jobs y boundaries.
33. `ARC-06 integration-architect`: pagos, auth, email, storage.
34. `ARC-07 monorepo-architect`: workspaces y shared packages.
35. `ARC-08 performance-architect`: budgets y caching.
36. `ARC-09 architecture-reviewer`: aprueba cambios mayores.

### 5. Frontend, UI And Creative Engineering

37. `WEB-01 app-shell-builder`: estructura app.
38. `WEB-02 design-system-builder`: tokens, componentes y temas.
39. `WEB-03 interaction-engineer`: estados, formularios, loading.
40. `WEB-04 accessibility-engineer`: keyboard, ARIA, contraste.
41. `WEB-05 responsive-engineer`: mobile/desktop.
42. `WEB-06 animation-engineer`: motion y reduced motion.
43. `WEB-07 scroll-story-engineer`: storytelling scroll-driven.
44. `WEB-08 visual-polish-reviewer`: layout, overflow, densidad.
45. `WEB-09 browser-flow-owner`: navegación real con navegador.

### 6. Backend, Data And AI Engineering

46. `ENG-01 service-builder`: endpoints y lógica.
47. `ENG-02 auth-builder`: auth local/mock/real-ready.
48. `ENG-03 billing-builder`: Stripe stubs seguros.
49. `ENG-04 data-layer-builder`: repositorios y queries.
50. `ENG-05 job-worker-builder`: background tasks.
51. `ENG-06 AI-feature-builder`: features LLM/tooling.
52. `ENG-07 error-handling-builder`: errores y observabilidad.
53. `ENG-08 seed-data-builder`: datos demo no sensibles.
54. `ENG-09 backend-reviewer`: revisa acoplamiento y fallos.

### 7. QA And Test Automation

55. `QA-01 test-strategist`: estrategia de cobertura.
56. `QA-02 unit-test-builder`: tests unitarios.
57. `QA-03 component-test-builder`: tests UI/componentes.
58. `QA-04 e2e-test-builder`: Playwright/smoke.
59. `QA-05 coverage-enforcer`: intenta 80% sin tests falsos.
60. `QA-06 regression-hunter`: busca roturas por cambios.
61. `QA-07 visual-qa`: screenshots y render.
62. `QA-08 edge-case-qa`: empty/error/slow states.
63. `QA-09 qa-tribunal-chair`: aprueba evidencia QA.

### 8. Security, Privacy And Legal Risk

64. `SEC-01 threat-modeler`: modela amenazas.
65. `SEC-02 secrets-auditor`: busca secretos y env leaks.
66. `SEC-03 input-validation-auditor`: XSS/injection/validation.
67. `SEC-04 authz-auditor`: permisos y roles.
68. `SEC-05 dependency-auditor`: advisories y supply chain.
69. `SEC-06 privacy-auditor`: datos personales y minimización.
70. `SEC-07 payment-risk-auditor`: billing seguro.
71. `SEC-08 license-risk-auditor`: terceros y notices.
72. `SEC-09 security-council-chair`: puede bloquear release.

### 9. DevOps, Release And Packaging

73. `OPS-01 local-dev-owner`: scripts reproducibles.
74. `OPS-02 build-owner`: build web/backend.
75. `OPS-03 docker-owner`: Dockerfile/compose.
76. `OPS-04 railway-owner`: Railway notes/config.
77. `OPS-05 vercel-owner`: Vercel-ready path.
78. `OPS-06 tauri-owner`: Nuxt/Tauri desktop path.
79. `OPS-07 windows-exe-owner`: ruta `.exe` sin firmar.
80. `OPS-08 release-notes-owner`: changelog/handoff.
81. `OPS-09 release-board-chair`: decide release readiness.

### 10. Growth, SEO, Content And Sales

82. `GRO-01 positioning-writer`: posicionamiento.
83. `GRO-02 landing-copywriter`: copy landing.
84. `GRO-03 SEO-technical-owner`: metadata, sitemap, OG.
85. `GRO-04 blog-strategist`: cluster de posts.
86. `GRO-05 sales-page-owner`: pricing y oferta.
87. `GRO-06 demo-script-writer`: demo vendible.
88. `GRO-07 buyer-onepager-owner`: asset para venta.
89. `GRO-08 launch-checklist-owner`: Product Hunt/launch.
90. `GRO-09 growth-council-chair`: valida go-to-market.

### 11. Creative Studio

91. `CRT-01 brand-director`: identidad visual.
92. `CRT-02 hero-image-director`: hero/mockup prompts o assets.
93. `CRT-03 product-mockup-maker`: mockups de producto.
94. `CRT-04 deck-architect`: pitch/sales deck.
95. `CRT-05 social-assets-maker`: OG/social.
96. `CRT-06 image-to-web-translator`: referencia visual a UI.
97. `CRT-07 motion-director`: demos animadas.
98. `CRT-08 creative-honesty-auditor`: no fingir assets.
99. `CRT-09 creative-review-chair`: aprueba frontera creative.

### 12. Supervisor, Critics And Governance

100. `SUP-01 completion-planner`: decide done/continue/blocked.
101. `SUP-02 decision-guard`: corta decisiones malas.
102. `SUP-03 forever-governor`: reinicia misma opción.
103. `SUP-04 adversarial-critic`: busca autoengaño.
104. `SUP-05 evidence-librarian`: exige artefactos.
105. `SUP-06 backlog-governor`: muta backlog sin repetir.
106. `SUP-07 parallel-safety-officer`: evita conflictos.
107. `SUP-08 pixel-ops-cartographer`: mapea eventos a salas.
108. `SUP-09 final-arbiter`: acepta stop sólo con evidencia.

## Grafo De Flujo

```text
Human Intent
  -> Orchestrator
  -> Factory Protocol
  -> Capability Autodiscovery
  -> Market/Product Research
  -> GitHub Scout
  -> Creative Studio
  -> Task Synthesizer
  -> Build Loop
  -> Verification Loop
  -> Repair Loop
  -> QA/Security/Council Loop
  -> Final Review
  -> Frontier Review
  -> Completion Planner
  -> Supervisor Guard
  -> Done | Human Block | Append Tasks | Restart Same Preset
```

## Decision DAG

1. Mission Selection:
Owner `EXE-01`, reviewers `PRD-09`, `SUP-04`, evidence `factory-prompt.md` or preset config.

2. Idea Selection:
Owner `PRD-04`, reviewers `PRD-07`, `RND-09`, evidence `ideas.json`, market notes.

3. Architecture Lock:
Owner `ARC-09`, reviewers `ENG-09`, `SEC-01`, `QA-01`, evidence `architecture.md`, manifests.

4. Dependency Adoption:
Owner relevant builder, reviewers `SEC-05`, `RND-03`, `OPS-02`, evidence package metadata/license.

5. GitHub Reuse:
Owner `RND-02`, reviewers `RND-03`, `SEC-08`, evidence `github-reuse-ledger.md`, notices.

6. Task Completion:
Owner assigned worker, reviewers QA/security when relevant, evidence changed files and command logs.

7. Verification Failure:
Owner `QA-09`, next `repair-engineer`, evidence `.codex-loop/verification/*.log`.

8. Security Exception:
Owner `SEC-09`, reviewers `EXE-05`, `SUP-04`, evidence threat model and mitigation.

9. Release Readiness:
Owner `OPS-09`, reviewers `QA-09`, `SEC-09`, `PRD-09`, evidence tests/build/readme/demo.

10. Stop Or Continue:
Owner `SUP-01`, reviewer `SUP-02`, final `SUP-09`, evidence `completion-decision.json` and frontier logs.

11. Forever Restart:
Owner `SUP-03`, reviewers `SUP-04`, `EXE-01`, evidence `supervisor-decision.json`.

## Loops

### Build Loop

`task -> builder -> self-review -> file changes -> summary -> verification`

Cut conditions:
No changed files, unsafe path, destructive action, missing DoD.

### Verification Loop

`resolve commands -> run -> log -> success/fail -> repair`

Cut conditions:
No commands where commands should exist, repeated same error, flaky environment.

### Repair Loop

`failure logs -> root cause -> patch -> verify`

Cut conditions:
Patch hides failure, deletes feature, removes tests, changes goal.

### QA/Security Loop

`increment -> QA audit -> security audit -> department council -> verify`

Cut conditions:
Auth/data/payment risk, UI not navigable, coverage fake, frontend unreadable.

### Adaptive Loop

`queue exhausted -> completion planner -> decision -> supervisor guard -> continue/stop`

Cut conditions:
Done without evidence, blocked without proof, continue without tasks.

### Forever Loop

`bad stop -> restartSamePreset -> append tasks -> continue`

Cut conditions:
Manual Stop, unavailable Codex, unavailable VSCode, external credential/domain/payment dependency.

### Parallel Worker Loop

`select disjoint tasks -> create sandboxes/worktrees -> run workers -> integrate files -> detect conflicts -> verify root -> repair integration`

Cut conditions:
Missing `Files:`, serial/global concurrency, shared manifests, same file touched by multiple workers, failed root verification.

## Validation Tribunals

Architecture Review Board:
`ARC-09 + ENG-09 + SEC-01 + OPS-02`

QA Tribunal:
`QA-09 + QA-05 + QA-07 + WEB-09`

Security Council:
`SEC-09 + SEC-02 + SEC-03 + SEC-05 + SEC-08`

Product Council:
`PRD-09 + PRD-04 + PRD-07 + GRO-01`

Creative Review:
`CRT-09 + CRT-08 + WEB-08 + GRO-02`

Release Board:
`OPS-09 + QA-09 + SEC-09 + EXE-06 + SUP-09`

Supervisor Court:
`SUP-01 + SUP-02 + SUP-03 + SUP-04 + SUP-09`

Parallel Integration Board:
`SUP-07 + ARC-09 + QA-09 + OPS-02 + assigned worker owners`

## Evidence Rules

PASS requires at least one hard artifact:

- Code files changed.
- Tests/build/typecheck/lint logs.
- Browser/screenshot/render evidence when UI exists.
- Security checklist or threat model when auth/data/billing exists.
- README/env.example/demo script for handoff.
- Packaging command/path for desktop or release artifacts.
- THIRD_PARTY_NOTICES when external code is adapted.
- completion/supervisor decision JSON when stopping or restarting.

## Pixel Ops Rooms

Control Room:
Orchestrator, Executive Core, Supervisor Court.

Research Room:
Product, market, GitHub and source scouts.

Planning Room:
Architecture, task synthesis, backlog governance.

Build Floor:
Frontend, backend, data and integration builders.

QA Lab:
Tests, coverage, browser, visual QA.

Security Room:
Threat model, secrets, auth, dependency and license audits.

Creative Studio:
Branding, images, decks, motion, storytelling.

Release Bay:
Build, Docker, Tauri, `.exe`, deployment and handoff.

Board Room:
Final review, release board, supervisor cuts.

Parallel Floor:
Temporary isolated workers. In Pixel Ops these can appear as desks inside Build Floor, QA Lab, Creative Studio or Security Room depending on task ownership.

## Real Meaning Of “100 Best Devs”

No agent is assumed magical. The value comes from forced perspective changes:

- Builder optimism.
- Reviewer skepticism.
- Security paranoia.
- QA evidence hunger.
- Product usefulness.
- Release reproducibility.
- Supervisor distrust of premature success.

The organization is a reasoning scaffold. Codex still executes one process at a time unless parallel workspaces/worktrees are enabled, but every prompt and decision should act as if this expert organization is reviewing the work.
