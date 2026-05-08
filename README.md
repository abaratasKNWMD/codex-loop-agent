# Codex Loop Agent

Extensión local de VSCode que lee tareas desde `tasks.json` y ejecuta una cola autónoma. Por defecto usa `codex exec` (`codexLoop.transport = "codexCli"`) para lanzar OpenAI Codex de forma no interactiva, dejar que edite el workspace directamente y registrar qué archivos cambiaron en `agent.log`.

## Pilot distribution

Si vas a repartir la extensión a gente del piloto para `npm run compile` + `F5`, empieza aquí:

- [PILOT_QUICKSTART.md](./PILOT_QUICKSTART.md)
- [AGENTS_IN_EXTENSION.md](./AGENTS_IN_EXTENSION.md)

## Carpeta Para Subir A GitHub

La carpeta recomendada para publicar como repositorio independiente es:

```text
distribution/pilot-extension
```

Esa carpeta se regenera con `npm run pilot:bundle` y contiene sólo la extensión, ejemplos, documentación de piloto y evidencias sintéticas. No arrastra los workspaces de experimentación (`WORLD`, `PROYECTO`, `NuevoProyecto`, `webvino`, etc.).

Antes de subirla:

```powershell
npm run pilot:verify
```

Luego crea el repositorio Git dentro de `distribution/pilot-extension`, no en la raíz del laboratorio.

Y para generar una carpeta limpia con solo la extensión:

```powershell
npm run pilot:bundle
```

El modo por defecto también activa la factoría completa (`codexLoop.factoryEnabled = true`):

1. `factory-protocol`: crea el sistema operativo de la factoría, contrato de microtareas y puertas de calidad.
2. `capability-autodiscovery`: inventaria skills/plugins locales como imagegen, presentations, browser, GitHub, v0, shadcn, Satori y Vercel.
3. `idea-hunter`: investiga señales de mercado, por defecto Product Hunt, con `web_search=live`.
4. `github-scout`: busca repos, commits, issues y ejemplos recientes en GitHub para extraer patrones y soluciones reutilizables con licencia compatible.
5. `creative-studio`: diseña imagen, branding, image-to-web, pitch decks, scroll storytelling, motion demos y assets de lanzamiento.
6. `task-synthesizer`: genera `tasks.json`, blueprint, arquitectura y estrategia de verificación.
7. `builder`: ejecuta cada microtarea con `codex exec`.
8. `verifier`: infiere y ejecuta `npm install`, `typecheck`, `lint`, `test`, `build` cuando existan.
9. `repair`: si falla la verificación, lanza Codex con los logs de error y puede usar GitHub Scout como rescate.
10. `qa-audit`: revisa UX, producto, errores, tests y documentación tras cada tarea.
11. `safe-coding-review`: revisa secretos, auth, permisos, validación de input, billing y datos desde mantenimiento defensivo.
12. `department-council`: Product, Engineering, Web/UI, Creative Studio, QA, Security, Growth/SEO, Content, Design, Legal/Risk, Packaging/Release y Commercial revisan el incremento.
13. `reviewer`: hace una revisión final.
14. `github-frontier-scout`: en fase final busca soluciones de GitHub para cerrar gaps difíciles.
15. `creative-frontier`: audita assets visuales, decks, image-to-web, motion y scroll storytelling.
16. `release-readiness`: deja handoff humano, riesgos residuales y checklist de salida.
17. `frontier-review`: decide si el artefacto cruza fronteras reales de aceptación o queda `PASS_WITH_RISK`.

El loop profesional queda así:

```text
protocol -> capability discovery -> research -> github scout -> creative studio -> synthesize microtasks
for each task:
  build -> verify -> repair -> verify -> QA -> safe-coding/privacy -> verify -> next
final:
  reviewer -> github frontier scout -> creative frontier -> release-readiness -> frontier-review -> verify
adaptive:
  completion decision -> append new tasks or stop as done/blocked
```

## Preflight Y Score 0-1000

Antes de arrancar, `Start` ejecuta un preflight automático. Si detecta un bloqueo crítico, no lanza otra instancia encima del workspace. Esto evita los fallos frontera típicos: `codex ENOENT`, locks activos, runs de Codex todavía vivos, `tasks.json` roto, sandbox de sólo lectura o approvals incompatibles con ejecución desatendida.

El preflight deja trazabilidad en:

- `.codex-loop/factory/preflight-report.md`
- `.codex-loop/factory/preflight-report.json`
- `.codex-loop/factory/factory-scorecard.md`
- `.codex-loop/factory/factory-scorecard.json`
- `.codex-loop/factory/runtime-risk-report.md`
- `.codex-loop/factory/runtime-risk-report.json`
- `.codex-loop/factory/output-frontier-report.md`
- `.codex-loop/factory/output-frontier-report.json`
- `.codex-loop/factory/frontier-governance-report.md`
- `.codex-loop/factory/frontier-governance-report.json`
- `.codex-loop/factory/policy-safe-brief.md`
- `.codex-loop/factory/verification-frontier-probe.md`
- `.codex-loop/factory/verification-frontier-probe.json`
- `.codex-loop/factory/codex-runtime-incidents.md`
- `.codex-loop/factory/codex-runtime-incidents.jsonl`
- `.codex-loop/factory/artifact-passport.md`
- `.codex-loop/factory/artifact-passport.json`
- `.codex-loop/factory/incident-runbook.md`
- `.codex-loop/canary/canary-report.md`
- `.codex-loop/canary/canary-report.json`

El scorecard tiene 100 checks con puntuación `0-10` cada uno, total `0-1000`. El cockpit muestra el score, el grado, los fallos críticos, el último error real, locks, runs de Codex y estado de `tasks.json`/`agent-state.json`.

Comandos útiles:

- `Codex Loop: Run Preflight Scorecard`
- `Codex Loop: Open Preflight Report`
- `Codex Loop: Open Factory Scorecard`
- `Codex Loop: Open Runtime Risk Report`
- `Codex Loop: Open Output Frontier Report`
- `Codex Loop: Open Frontier Governance Report`
- `Codex Loop: Open Artifact Passport`
- `Codex Loop: Run Canary Self-Check`
- `Codex Loop: Rollback Latest Snapshot`
- `Codex Loop: Open Visual Cockpit`

## Frontera De Ejecución

Hay una frontera que no depende del código del producto: el proveedor puede marcar una conversación por wording sensible, un proceso puede quedarse vivo, una verificación puede fallar después de una reparación o un prompt generado puede arrastrar palabras que disparan filtros. La extensión ahora trata eso como riesgo operativo de primera clase.

Controles activos por defecto:

- `codexLoop.policySafeModeEnabled`: antes de llamar a `codex exec`, endurece el prompt y reformula términos sensibles hacia safe-coding, privacidad, QA y release readiness local.
- `codexLoop.pauseOnFailedVerification`: si una tarea queda fallida después de reparaciones, pausa la factoría aunque `continueOnError=true`.
- `codexLoop.maxRepairAttempts`: por defecto `2`, para dar una segunda reparación real antes de declarar fallo.
- Preflight escanea `tasks.json`, logs y artefactos de planificación para detectar clusters de wording con fricción de proveedor.
- Preflight comprueba herramientas como `node`, `npm`, `git`, `codex` y `rg`; el proceso hijo de Codex recibe el `PATH` reforzado con las carpetas `bin` de OpenAI/ChatGPT, y si `rg` falta los prompts ordenan usar `Get-ChildItem`/`Select-String` como fallback en PowerShell.
- `runtime-risk-report.md/json` resume estado, mitigaciones y archivos donde aparecen señales peligrosas.

La regla práctica: si el sistema ve suite roja, bloqueo externo o wording con riesgo de flag, deja evidencia y se frena o reformula antes de seguir. La magia sigue, pero con cinturón.

## Frontera De Output

Si la factoría crea varios productos, no deben competir por el root del workspace. El modo portfolio usa una topología explícita:

- cada SaaS vive en `products/<slug>/` o en la carpeta configurada por `codexLoop.portfolioOutputRoot`;
- los slugs son `kebab-case`, únicos, estables y sin marcas de terceros;
- `.codex-loop/factory/project-registry.json` es la fuente de verdad para `slug`, `title`, `path`, `status`, `stack` y comandos de verificación;
- el root queda para orquestación, docs compartidos, paquetes compartidos justificados y `.codex-loop`;
- el preflight genera `output-frontier-report.md/json` con colisiones, rutas inseguras, carpetas detectadas y posible mezcla de apps en root.

Así, cinco proyectos no se pisan: `products/clinic-rota-ai/`, `products/shopify-carbon-ledger/`, `products/salon-shift-planner/`, etc. Si una tarea no declara producto/carpeta, el scorecard lo marca como riesgo y el prompt fuerza `ProductSlug` o `Scope: shared/root`.

## Autonomía Adaptativa

La factoría ya no depende de un `tasks.json` escrito a mano. Si `tasks.json` no existe, lo genera desde Product Hunt, Prompt Libre, SaaS Portfolio o Nuxt/Tauri. Cuando la cola se agota, activa `continuation-planner`:

- inspecciona `tasks.json`, `agent-state.json`, `agent.log`, verificaciones y artefactos;
- escribe `.codex-loop/factory/completion-decision.json`;
- decide `done`, `continue` o `blocked`;
- si decide `continue`, añade nuevas microtareas al final de `tasks.json`;
- si decide `done` o `blocked`, se detiene con evidencia.

Antes de aceptar una parada, `supervisor-guard` puede cortar una mala decisión:

- si `done` no tiene evidencia real, lo rechaza;
- si `blocked` se puede resolver con trabajo local, lo rechaza;
- si `continue` no añadió tareas, lo rechaza;
- puede elegir `appendTasks` o `restartSamePreset`;
- conserva la misma opción/preset seleccionado;
- nunca borra tareas completadas ni reinicia `agent-state.json`.

Settings clave:

- `codexLoop.factoryAdaptivePlanningEnabled`: activo por defecto.
- `codexLoop.factoryAdaptiveMaxCycles`: ciclos máximos de continuación, por defecto `3`; `0` significa ilimitado dentro del presupuesto.
- `codexLoop.factoryAutonomyBudgetHours`: presupuesto temporal, por defecto `4` horas; `0` desactiva límite temporal.
- `codexLoop.factoryBacklogReviewEveryTasks`: permite revisar/mutar backlog cada N tareas; `0` desactivado.
- `codexLoop.factoryContinuationTaskCount`: número objetivo de nuevas tareas por ciclo.
- `codexLoop.factoryDecisionGuardEnabled`: supervisor antes de aceptar parada.
- `codexLoop.factoryRestartOnBadDecision`: permite reiniciar si detecta autoengaño.
- `codexLoop.factoryForeverModeEnabled`: ignora presupuesto/ciclos y sigue hasta Stop manual o bloqueo externo real.
- `codexLoop.factoryMaxSupervisorRestarts`: reinicios máximos cuando forever mode está apagado.
- `codexLoop.factoryRestartDelayMs`: pausa antes de reiniciar.

Esto no significa “100% infinito”. Significa: autónomo hasta que cruza fronteras de aceptación, se bloquea honestamente, agota presupuesto o alcanza ciclos máximos. Es una fábrica con frenos, no una ruleta.

Para modo “para siempre”:

```json
{
  "codexLoop.factoryForeverModeEnabled": true,
  "codexLoop.factoryDecisionGuardEnabled": true,
  "codexLoop.factoryRestartOnBadDecision": true
}
```

En ese modo se detiene sólo por Stop manual, fallo externo real, o porque el entorno ya no pueda ejecutar Codex/VSCode.

## Organización De 108 Agentes

La factoría se abstrae como una organización de `108` especialistas élite, no como un único agente monolítico. El grafo completo está documentado en:

- `AGENTIC_ORG_GRAPH.md`
- `AGENTIC_ORG_GRAPH.json`

En cada workspace, `factory-protocol` debe generar también:

- `.codex-loop/factory/org-graph.json`
- `.codex-loop/factory/org-graph.md`
- `.codex-loop/factory/agent-roster.md`
- `.codex-loop/factory/decision-dag.json`
- `.codex-loop/factory/validation-tribunals.md`
- `.codex-loop/factory/escalation-ladder.md`
- `.codex-loop/factory/loop-catalog.md`
- `.codex-loop/factory/communication-protocol.md`

La idea: cada decisión importante necesita owner, reviewer, revisión crítica independiente y evidencia. Si `factoryDecisionQuorumEnabled=true`, una decisión mayor no pasa con una sola voz simulada.

## Presets de factoría

### Product Hunt MVP

`codexLoop.factoryPreset = "productHuntMvp"` crea un único MVP inspirado por señales de mercado.

### SaaS Portfolio Factory

`codexLoop.factoryPreset = "packagedSaasPortfolio"` crea un plan para varios SaaS empaquetados y vendibles como assets separados. También puedes lanzarlo directamente con `Codex Loop: Start SaaS Portfolio Factory`.

Este preset:

- investiga dolores en Reddit, foros profesionales, Trustpilot/reviews, marketplaces y señales web;
- selecciona micro-nichos B2B;
- genera un monorepo con productos en `products/<slug>/`;
- registra cada producto en `.codex-loop/factory/project-registry.json`;
- pide frontend React/TypeScript, backend Python/FastAPI, PostgreSQL schema, Stripe stubs, tests y notas Railway;
- añade revisión safe-coding/privacy, QA y UX;
- genera assets de venta: buyer one-pager, demo script, acquisition checklist y documentación por producto.

No compra dominios, no despliega servicios reales y no usa claves reales. Prepara los productos para revisión humana y despliegue.

### Nuxt/Tauri Desktop Factory

`codexLoop.factoryPreset = "nuxtTauriDesktopSaas"` o el comando `Codex Loop: Start Nuxt/Tauri Desktop Factory` apuntan a una app web/desktop con:

- Nuxt 3 + TypeScript como superficie web;
- Tauri 2 como shell desktop;
- ruta de build para Windows `.exe` cuando el entorno local lo permita;
- tests, coverage objetivo, e2e/browser smoke, revisión de render y safe-coding/privacy;
- landing, SEO, contenido inicial y handoff de release.

La factoría no firma binarios, no publica releases y no promete que exista un `.exe` si el entorno no tiene toolchain Rust/Tauri listo. Sí exige ruta reproducible, comandos, logs y riesgos residuales.

### Prompt Libre

`codexLoop.factoryPreset = "freePrompt"` o `Codex Loop: Start Free Prompt Factory` leen `factory-prompt.md`, generan primero `.codex-loop/factory/policy-safe-brief.md` y convierten ese briefing saneado en investigación, blueprint, `tasks.json`, fronteras de aceptación y ejecución autónoma. Es el modo para pedir cualquier producto sin depender de Product Hunt.

## Fronteras de aceptación

Un artefacto no se da por terminado sólo porque compile. La fase `frontier-review` puntúa:

- producto y flujo principal;
- implementación y mantenibilidad;
- coverage objetivo, por defecto `80%`;
- navegación real, render responsive y accesibilidad básica;
- safe-coding/privacy;
- SEO/contenido/landing;
- packaging, incluido Tauri/`.exe` si aplica;
- handoff humano, README, env.example, demo script y riesgos residuales.

## Frontier Governance

`frontier-governance-report.md/json` es el mapa de cierre de fronteras. Puntúa 13 áreas antes de declarar autonomía real:

- output/topología: `products/<slug>/`, registry y no pisarse;
- runtime/toolchain: Codex, Node/npm, timeouts y reintentos;
- estado/locks: run lock, heartbeat y runs incompletos;
- calidad real: build/test/lint/typecheck/coverage;
- render/browser: navegación real cuando hay frontend;
- packaging: ruta Tauri/build y evidencia, no claims falsos;
- datos sensibles: bloqueo de claves reales y `.env` no ejemplo;
- licencias/GitHub Scout: ledger y `THIRD_PARTY_NOTICES.md`;
- research trust: señales, confianza y caveats;
- coste/tiempo: presupuesto o supervisor guard en forever mode;
- naming: slugs estables y sin marcas ajenas;
- rollback: Git o snapshots internos;
- final truth gate: no `done` sin evidencia o riesgo residual explícito.

Además, `policySafeModeEnabled=true` sanea prompts antes de `codex exec`, y el modo prompt libre crea `.codex-loop/factory/policy-safe-brief.md` para no pasar wording caliente directamente al modelo.

## Fronteras De Ejecución Nuevas

La factoría mitiga fallos de runtime que suelen aparecer en runs largos:

- Bloqueos/cortes de Codex/provider: se clasifican en `.codex-loop/factory/codex-runtime-incidents.*` como timeout, fricción de proveedor, drift de CLI o cambios de JSONL.
- `codex exec` cambia: el preflight ejecuta `codex exec --help` y falla si el contrato básico no responde.
- Frontend que compila pero no arranca: la verificación genera `.codex-loop/factory/verification-frontier-probe.*` y, en gates finales, falla si hay frontend sin `dev`/`preview`/`start` o sin e2e/browser smoke.
- Tauri/Rust: si packaging Tauri está activo, el probe revisa `src-tauri`, scripts Tauri, `rustc` y `cargo`.
- Coverage débil: si el coverage parece alto pero hay muy pocos tests/asserts frente a la superficie de código, el probe lo marca.
- Portfolio/root drift: avisa si varios productos existen pero las dependencias runtime se acumulan en el root.
- Research bloqueado: si no hay evidencia de research para presets de mercado, el gate final exige fallback/caveats en vez de certeza inventada.
- Pixel Agents: si falla o falta, se registra fallback y se mantiene `Codex Factory Cockpit`.
- Repair que rompe otra cosa: cada reparación tiene snapshot/diff; si toca demasiado o viola output/secret boundaries, queda registrado y no se acepta como verde silencioso.
- Tareas demasiado grandes/pequeñas: `task-synthesizer` ahora se valida por forma de cola y puede reintentarse si genera una cola explosiva o microscópica.

## 100% Operativo

El “100%” del sistema no significa que el proveedor, la red o Tauri no fallen. Significa que una salida no se declara lista sin evidencia y que cada fallo tiene diagnóstico y ruta de reparación:

- `Codex Loop: Run Canary Self-Check` crea un mini proyecto local bajo `.codex-loop/canary/self-check-project`, ejecuta smoke/build con Node, valida hardening de prompts, scanner de secretos y forma de tareas.
- `Codex Loop: Open Artifact Passport` resume readiness, scorecard, fronteras, coverage, verification logs, incidentes, canary, Tauri artifacts y último rollback.
- `Codex Loop: Rollback Latest Snapshot` restaura el snapshot más reciente creado antes de una tarea Codex.
- `.codex-loop/factory/incident-runbook.md` explica qué hacer ante provider block, timeout, drift de CLI, e2e ausente, Tauri roto, coverage débil, tasks mal formadas o repair con demasiado radio de daño.

## GitHub Scout

`github-scout` convierte GitHub en una fuente de inteligencia técnica para desbloquear problemas:

- busca repositorios, commits, PRs, issues y ejemplos recientes;
- prioriza señales de los últimos `codexLoop.githubScoutRecencyDays` días;
- puede buscar commits de agentes como Claude, Codex, v0 o Cursor para detectar patrones recientes;
- usa MCP/herramientas de GitHub si Codex las tiene configuradas, y si no usa `web_search=live` o `gh` best-effort;
- limita la búsqueda con `codexLoop.githubScoutMaxRepos`;
- sólo adapta código con licencia permisiva compatible cuando `githubScoutLicensePolicy = "permissiveOnly"`;
- si la licencia no está clara, usa el repo sólo como inspiración;
- registra fuentes en `.codex-loop/factory/github-reuse-ledger.md` y `THIRD_PARTY_NOTICES.md` cuando proceda.

La idea es reutilizar criterio, patrones y soluciones con trazabilidad, no meter código ajeno opaco ni licencias incompatibles.

## Creative Studio

`creative-studio` mete una capa visual y comercial al sistema:

- usa autodiscovery para detectar `imagegen`, `presentations`, browser verification, v0/shadcn, Satori y otros plugins;
- prepara o genera hero images, product mockups, OG/social assets y prompts exactos;
- soporta image-to-web: convertir screenshots, mockups o referencias visuales en componentes implementables;
- diseña landing pages con scroll storytelling, por ejemplo secuencias donde piezas se ensamblan durante el scroll;
- pide motion demos y QA de `prefers-reduced-motion`;
- crea briefs para decks brutales y, si la capability está disponible, decks editables;
- registra todo en `creative/asset-manifest.json`.

Regla anti-autoengaño: si una imagen, deck o screenshot no se generó realmente, se marca como `pending_generation` con prompt exacto. No se finge que existe.

## Pixie/Pixel Ops

La factoría ahora emite un stream JSONL para conectar una capa visual tipo `pixel-agents` o un fork `pixie-code-agentic`:

- `codexLoop.pixelOpsEnabled`: activo por defecto.
- `codexLoop.pixelOpsEventLog`: `.codex-loop/pixel-ops/events.jsonl`.
- `codexLoop.pixelOpsProvider`: `pixelAgentsCompatible` o `genericJsonl`.
- `codexLoop.pixelAgentsBridgeEnabled`: desactivado por defecto; si lo activas, envia eventos hook-compatible a Pixel Agents si esta corriendo.
- `codexLoop.pixelAgentsBridgeProviderId`: `claude` por defecto, porque la version upstream de Pixel Agents normaliza por su provider Claude.
- `codexLoop.pixelAgentsAutoOpen`: desactivado por defecto; Pixel Agents queda como visualizador opcional.
- `codexLoop.pixelAgentsAutoInstall`: desactivado por defecto; no instala extensiones externas sin que lo pidas.
- `codexLoop.pixelAgentsBridgeSessionScope`: `room` por defecto; crea actividad visual separada por sala/departamento.
- `codexLoop.visualCockpitEnabled`: activo por defecto; abre la cabina visual nativa de Codex Loop.
- `codexLoop.visualCockpitRefreshMs`: refresco del cockpit propio.
- `codexLoop.visualCockpitMaxEvents`: eventos retenidos en el cockpit propio. Tambien muestra `agent.log`, ultimos `codex-runs`, proceso activo, errores y artefactos faltantes.
- `codexLoop.showOutputOnStart`: desactivado por defecto; la cabina principal es `Codex Factory Cockpit`, no el log crudo.
- `Codex Loop: Open Pixel Ops Events`: abre el stream desde el Control Center.
- `Codex Loop: Open Visual Cockpit`: abre la cabina nativa con salas, stream y trazabilidad.
- `Codex Loop: Open Pixel Agents Panel`: opcion avanzada; abre Pixel Agents si la extension esta instalada y su bridge esta activado.

Cada línea JSON describe un evento real de ejecución: `factory.started`, `phase.started`, `task.started`, `task.completed`, `verification.failed`, `repair.started`, `audit.completed`, etc. Incluye `room`, `agent`, `status`, `phase`, `taskId`, `message` y `metadata`.

Mapa inicial de salas:

- `Control Room`: orquestador.
- `Research Room`: Product Hunt/GitHub Scout/research.
- `Planning Room`: protocolo, autodiscovery y task synthesis.
- `Build Floor`: builder.
- `QA Lab`: verificación, QA y fronteras.
- `Security Room`: revisión safe-coding/privacy.
- `Repair Bay`: reparaciones.
- `Creative Studio`: imagen, presentaciones, scroll storytelling.
- `Board Room`: council, release y revisión final.

Integracion opcional con `pablodelucca/pixel-agents`: Pixel Agents upstream esta pensado para Claude Code, y su boton nativo de agente espera tener disponible el comando `claude`. Codex Loop no depende de eso. Si activas el bridge, usa el servidor local `~/.pixel-agents/server.json` como puente: crea sesiones externas `codex-loop-<room>` y traduce eventos de la factoría a `SessionStart`, `PreToolUse`, `PostToolUse`, `Stop` y `PermissionRequest`.

Flujo esperado para el usuario final: pulsa Product Hunt, SaaS Portfolio, Nuxt/Tauri, Forever o Parallel y Codex Loop abre `Codex Factory Cockpit`. Desde ahi se ve estado, salas, stream, tail de `agent.log`, ultimos `codex-runs`, previews de `stderr`/`final.md`, proceso activo y artefactos de protocolo que falten. Pixel Agents no se abre ni se instala salvo que lo actives expresamente.

Limitacion honesta: Pixel Agents upstream sigue siendo Claude-oriented. La frontera "el usuario no toca nada" queda cubierta por el cockpit propio. El siguiente paso opcional es un fork `pixie-code-agentic` con layouts nativos por departamento y proveedor `codex` real.

Frontera visual cerrada:

- Si Pixel Agents falta o `claude` no existe: no importa; se ve `Codex Factory Cockpit`.
- Si activas Pixel Agents y levanta servidor: el bridge puede duplicar eventos ahi.
- Si el servidor de Pixel Agents se reinicia: el bridge reabre sesiones visuales cuando este activo.
- Si el log JSONL tiene una línea parcial: el cockpit la ignora y sigue.
- Si una fase termina con exit code no cero pero sus artefactos obligatorios existen y validan: se marca `phase.soft_completed` y la factoría no se cae por un diagnóstico no crítico.

## Paralelización

Sí se puede paralelizar, pero no se debe lanzar a ciegas cuatro agentes escribiendo la misma carpeta. La política queda así:

- `singleWorkspaceSequential`: modo por defecto y seguro; un workspace, una cola, verificación fuerte.
- `multiWorkspaceManual`: paralelismo recomendado; abre varias ventanas VSCode o worktrees, cada una con su propio `tasks.json`, estado, logs y producto/carpeta.
- `disjointFoldersExperimental`: sólo para productos o módulos completamente aislados, con tareas que declaren `Files:` y no compartan manifests/lockfiles salvo en una integración final.

La extensión ya incluye un scheduler paralelo real para el modo `codexCli`:

1. selecciona un lote de tareas contiguas que declaren `Files:` disjuntos y no sean `Concurrency: serial`;
2. crea workers aislados en `.codex-loop/parallel-sandboxes` o, si se elige `gitWorktrees`, intenta `git worktree` y cae a copia si no puede;
3. ejecuta Codex en paralelo con `Promise.all`;
4. integra archivos de vuelta al workspace principal;
5. detecta conflicto si dos workers tocan el mismo archivo;
6. corre auditorías y verificación global tras el lote;
7. emite eventos Pixel Ops por worker, lote e integración.

El comando `Codex Loop: Start Parallel Factory` arranca con 4 workers, `disjointFoldersExperimental`, sandboxes aislados y verificación por lote.

También conserva los modos anteriores `hybrid`, `lmApi` e `internalCommand` para Copilot/VSCode LM API. El modo `codexCli` usa la misma configuración que la extensión oficial de Codex (`~/.codex/config.toml`), incluyendo modelo, reasoning effort, sandbox, MCP y web search.

## Uso rápido

1. Ejecuta `npm install`.
2. Abre este directorio en VSCode.
3. Pulsa `F5` y se abrirá una ventana **Extension Development Host**.
4. En esa ventana, abre el proyecto donde quieres generar código.
5. Pulsa el botón `$(rocket) Codex Factory` en la barra inferior o ejecuta `Codex Loop: Open Control Center`.
6. Elige Product Hunt, SaaS Portfolio, Nuxt/Tauri, Prompt Libre, `tasks.json` o herramientas de mantenimiento.

## Troubleshooting Codex CLI

Si ves `spawn codex ENOENT`, VSCode no encuentra el ejecutable `codex` en el `PATH` de la ventana Extension Development Host.

La extensión intenta resolver automáticamente, en este orden:

- `codexLoop.codexExecutable` si apunta a una ruta válida;
- `codex.exe` dentro de la extensión oficial de OpenAI/ChatGPT;
- `%APPDATA%\npm\codex.exe`;
- `%APPDATA%\npm\codex.cmd`;
- `codex.exe`, `codex.cmd` o `codex` desde `PATH`.

En Windows, una ruta manual válida en esta máquina es:

```text
c:\Users\abaratas\.vscode\extensions\openai.chatgpt-26.422.62136-win32-x64\bin\windows-x86_64\codex.exe
```

También funciona:

```text
C:\Users\abaratas\AppData\Roaming\npm\codex.cmd
```

## Control Center

El botón de la barra inferior abre un menú con:

- `Product Hunt MVP`
- `SaaS Portfolio Factory`
- `Nuxt/Tauri Desktop Factory`
- `Prompt libre`
- `Start con configuración actual`
- `Modo Forever`
- `Parallel Workers`
- `Ejecutar sólo tasks.json`
- `Ejecutar siguiente tarea`
- `Editar factory-prompt.md`
- `Abrir tasks.json`
- `Abrir agent.log`
- `Abrir Pixel Ops events`
- `Diagnosticar modelos`
- `Resetear estado`
- `Abrir settings codexLoop`

## Formato de `tasks.json`

Lista simple:

```json
[
  "Crear una API Express con healthcheck y logging estructurado.",
  "Crear una pantalla React para listar transacciones financieras."
]
```

También se acepta:

```json
{
  "tasks": [
    {
      "id": "backend-health",
      "goal": "Crear una API Express con healthcheck y logging estructurado."
    }
  ]
}
```

## Formato esperado de respuesta del modelo

La extensión pide al modelo que responda así:

````markdown
FILE: src/example.ts
```ts
export function example() {
  return "ok";
}
```

SUMMARY:
Se creo la utilidad de ejemplo.
````

Los archivos sólo se escriben si la ruta es relativa y permanece dentro del workspace. Las rutas absolutas y `..` se rechazan.

## Archivos generados por el agente

- `agent.log`: registro de ejecuciones.
- `agent-state.json`: índice de la siguiente tarea para reanudar.
- `.codex-loop/responses/`: respuestas crudas del modelo para auditoría.
- `.codex-loop/codex-runs/`: JSONL crudo de `codex exec` y mensajes finales cuando se usa `codexCli`.
- `.codex-loop/factory/`: protocolo operativo, ideas, blueprint, arquitectura, estrategia, auditorías y review final.
- `.codex-loop/factory/org-graph.json`: grafo de la organización de agentes.
- `.codex-loop/factory/decision-dag.json`: DAG de decisiones mayores y quórums.
- `.codex-loop/factory/audits/`: auditorías QA y safe-coding/privacy por microtarea.
- `.codex-loop/factory/completion-decision.json`: decisión `done/continue/blocked`.
- `.codex-loop/factory/supervisor-decision.json`: corte `acceptStop/appendTasks/restartSamePreset/humanBlock`.
- `.codex-loop/factory/backlog-mutation-log.md`: historial de mutaciones del backlog.
- `.codex-loop/factory/parallel-batches/`: ledger JSON por lote paralelo integrado.
- `.codex-loop/verification/`: logs de comandos de verificación.
- `.codex-loop/pixel-ops/events.jsonl`: eventos para visualizadores Pixie/Pixel Ops.
- `.codex-loop/parallel-sandboxes/`: copias aisladas temporales de workers paralelos.

## Comandos

- `Codex Loop: Start Agent`
- `Codex Loop: Stop Agent`
- `Codex Loop: Run Next Task`
- `Codex Loop: Open Control Center`
- `Codex Loop: Start Full Factory`
- `Codex Loop: Start Product Hunt MVP Factory`
- `Codex Loop: Start SaaS Portfolio Factory`
- `Codex Loop: Start Nuxt/Tauri Desktop Factory`
- `Codex Loop: Start Free Prompt Factory`
- `Codex Loop: Start Forever Factory`
- `Codex Loop: Start Parallel Factory`
- `Codex Loop: Start tasks.json Queue Only`
- `Codex Loop: Open factory-prompt.md`
- `Codex Loop: Open agent.log`
- `Codex Loop: Open Pixel Ops Events`
- `Codex Loop: Open tasks.json`
- `Codex Loop: Create tasks.json Template`
- `Codex Loop: Reset Agent State`

## Ajustes útiles

- `codexLoop.modelVendor`: por defecto `copilot`.
- `codexLoop.modelFamily`: familia opcional, por ejemplo `gpt-4o`.
- `codexLoop.modelId`: id exacto opcional.
- `codexLoop.transport`: `codexCli`, `hybrid`, `lmApi` o `internalCommand`.
- `codexLoop.codexExecutable`: ejecutable de Codex, por defecto `codex`.
- `codexLoop.codexModel`: override opcional; vacío usa `~/.codex/config.toml`.
- `codexLoop.codexReasoningEffort`: override opcional; vacío usa `~/.codex/config.toml`.
- `codexLoop.codexWebSearch`: `disabled`, `cached` o `live`.
- `codexLoop.factoryEnabled`: ejecuta pipeline completo al pulsar Start.
- `codexLoop.factoryPreset`: `productHuntMvp`, `packagedSaasPortfolio`, `nuxtTauriDesktopSaas` o `freePrompt`.
- `codexLoop.factoryFreePromptFile`: briefing markdown para modo prompt libre.
- `codexLoop.factoryAdaptivePlanningEnabled`: permite que la factoría decida continuar o cerrar al agotar la cola.
- `codexLoop.factoryAdaptiveMaxCycles`: ciclos máximos de continuation planner.
- `codexLoop.factoryAutonomyBudgetHours`: presupuesto temporal de autonomía.
- `codexLoop.factoryBacklogReviewEveryTasks`: revisión/mutación de backlog cada N tareas.
- `codexLoop.factoryContinuationTaskCount`: nuevas tareas objetivo cuando decide continuar.
- `codexLoop.factoryDecisionGuardEnabled`: supervisa decisiones de parada.
- `codexLoop.factoryRestartOnBadDecision`: reinicia con el mismo preset si detecta una mala decisión.
- `codexLoop.factoryForeverModeEnabled`: modo indefinido hasta Stop manual o bloqueo externo real.
- `codexLoop.factoryMaxSupervisorRestarts`: máximo de reinicios supervisados cuando forever mode está apagado.
- `codexLoop.factoryRestartDelayMs`: delay antes de continuar tras reinicio supervisado.
- `codexLoop.factoryOrgGraphEnabled`: genera organización explícita de agentes.
- `codexLoop.factoryEliteAgentCount`: número objetivo de especialistas, por defecto `108`.
- `codexLoop.factoryOrgGraphDepth`: `standard` o `full`.
- `codexLoop.factoryDecisionQuorumEnabled`: exige quórums simulados en decisiones mayores.
- `codexLoop.githubScoutEnabled`: activa inteligencia de repositorios GitHub.
- `codexLoop.githubScoutUseMcp`: prioriza MCP/herramientas GitHub de Codex.
- `codexLoop.githubScoutDuringPlanning`: ejecuta `github-scout` antes de sintetizar tareas.
- `codexLoop.githubScoutDuringRepair`: permite GitHub Scout durante reparaciones difíciles.
- `codexLoop.githubScoutDuringFinalReview`: ejecuta rescate GitHub antes de fronteras finales.
- `codexLoop.githubScoutRecencyDays`: ventana temporal de búsqueda, por defecto `7`.
- `codexLoop.githubScoutMaxRepos`: máximo de fuentes inspeccionadas.
- `codexLoop.githubScoutQuerySeeds`: queries base.
- `codexLoop.githubScoutLicensePolicy`: `permissiveOnly` o `patternsOnly`.
- `codexLoop.capabilityAutodiscoveryEnabled`: inventario de skills/plugins.
- `codexLoop.creativeStudioEnabled`: activa Creative Studio.
- `codexLoop.imageGenerationEnabled`: permite assets de imagen cuando haya tool/skill.
- `codexLoop.imageToWebEnabled`: activa flujo imagen/screenshot/mockup a web.
- `codexLoop.presentationDeckEnabled`: activa pitch/sales/demo decks.
- `codexLoop.scrollStorytellingEnabled`: activa experiencias scroll-driven.
- `codexLoop.motionDemoEnabled`: activa demos de motion/interacción.
- `codexLoop.creativeAssetTargets`: targets creativos.
- `codexLoop.creativeOutputRoot`: carpeta creativa, por defecto `creative`.
- `codexLoop.imageGenerationPolicy`: `builtinPreferred` o `promptsOnly`.
- `codexLoop.factoryRegenerateTasks`: fuerza nueva investigación y nuevo `tasks.json`.
- `codexLoop.factoryTaskCount`: número de tareas sintéticas.
- `codexLoop.portfolioProductCount`: número de SaaS para el modo portfolio.
- `codexLoop.portfolioResearchSources`: fuentes de investigación del modo portfolio.
- `codexLoop.portfolioSaasStack`: stack objetivo.
- `codexLoop.portfolioDeploymentTarget`: destino de despliegue a preparar.
- `codexLoop.artifactTargets`: artefactos objetivo como `web-app`, `desktop-tauri-windows-exe`, `docs-and-seo`.
- `codexLoop.desktopAppStack`: stack de desktop, por defecto Nuxt 3 + Tauri 2.
- `codexLoop.coverageTargetPercent`: coverage objetivo, por defecto `80`.
- `codexLoop.acceptanceFrontiers`: fronteras de aceptación.
- `codexLoop.frontierReviewEnabled`: revisión final de fronteras.
- `codexLoop.browserQaEnabled`: navegación real/browser QA.
- `codexLoop.visualQaEnabled`: revisión de render/responsive.
- `codexLoop.packagingEnabled`: packaging final.
- `codexLoop.seoContentEnabled`: landing/SEO/contenido.
- `codexLoop.departmentCouncilEnabled`: council de departamentos.
- `codexLoop.qualityGateProfile`: `lean`, `standard` o `strict` (`strict` por defecto).
- `codexLoop.microtaskMaxMinutes`: tamaño objetivo de cada microtarea.
- `codexLoop.postTaskAuditEnabled`: auditorías post-tarea.
- `codexLoop.qaAuditEnabled`: auditoría QA/UX/código.
- `codexLoop.securityAuditEnabled`: revisión defensiva de safe-coding/privacy.
- `codexLoop.releaseReadinessEnabled`: auditoría final de salida.
- `codexLoop.pixelOpsEnabled`: stream JSONL para Pixie/Pixel Ops.
- `codexLoop.pixelOpsProvider`: formato del stream visual.
- `codexLoop.pixelOpsEventLog`: ruta del stream, por defecto `.codex-loop/pixel-ops/events.jsonl`.
- `codexLoop.pixelOpsRoomsEnabled`: mapea eventos a salas.
- `codexLoop.parallelWorkers`: número de workers solicitado para planificación/visualización.
- `codexLoop.parallelStrategy`: secuencial, multi-ventana manual o carpetas disjuntas experimental.
- `codexLoop.parallelSafetyMode`: `safe` o `experimental`.
- `codexLoop.parallelSchedulerEnabled`: ejecuta workers aislados reales cuando hay tareas disjuntas.
- `codexLoop.parallelIsolationMode`: `workspaceCopies` o `gitWorktrees`.
- `codexLoop.parallelConflictPolicy`: `failOnConflict` o `supervisorRepair`.
- `codexLoop.parallelSandboxRoot`: carpeta de sandboxes, por defecto `.codex-loop/parallel-sandboxes`.
- `codexLoop.parallelVerifyAfterBatch`: verifica el root tras integrar cada lote.
- `codexLoop.parallelCleanupSandboxes`: limpia sandboxes exitosos para evitar crecimiento de disco.
- `codexLoop.parallelKeepFailedSandboxes`: conserva sandboxes fallidos para depuración.
- `codexLoop.verifyAfterEachTask`: verifica tras cada tarea.
- `codexLoop.repairOnVerificationFailure`: repara automáticamente si falla.
- `codexLoop.maxRepairAttempts`: reparaciones máximas tras verificación fallida, por defecto `2`.
- `codexLoop.policySafeModeEnabled`: reformula prompts con wording sensible antes de `codex exec`.
- `codexLoop.pauseOnFailedVerification`: pausa si una tarea queda fallida después de reparar.
- `codexLoop.reviewAtEnd`: revisión final.
- `codexLoop.maxRetries`: reintentos por tarea, por defecto `3`.
- `codexLoop.responseTimeoutMs`: timeout por respuesta.
- `codexLoop.maxTasksPerRun`: `0` significa toda la cola.
- `codexLoop.allowOverwrite`: permite sobrescribir archivos.
- `codexLoop.createBackups`: crea backups antes de sobrescribir y snapshots de rollback para archivos declarados por tarea.

## Nota

La extensión debe iniciarse desde una acción del usuario. VSCode y Copilot pueden pedir consentimiento, bloquear peticiones o aplicar límites. Además, una extensión no puede observar el DOM de la webview de otra extensión; por eso el modo robusto usa `vscode.lm` para leer la respuesta.
