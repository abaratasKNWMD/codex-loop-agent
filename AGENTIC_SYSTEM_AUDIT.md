# Auditoria del sistema agentico Codex Loop

Fecha: 2026-04-29

## Veredicto

La version anterior ya podia ejecutar una cola autonoma con Codex CLI, verificar y reparar. Era funcional, pero todavia se parecia demasiado a un runner de tareas: le faltaba un protocolo operativo explicito, microtareas con Definition of Done, auditorias por incremento y una puerta final de release.

La version actual eleva el sistema a una factoría con fases, contratos y controles repetibles.

## Hallazgos iniciales

1. La generacion de `tasks.json` no imponia un formato duro de microtarea.
2. El loop tenia `build -> verify -> repair`, pero no una auditoria QA/seguridad despues de cada incremento.
3. La fase final revisaba el proyecto, pero no separaba revision tecnica de release readiness.
4. No existia un artefacto operativo que explicara como deben decidir los agentes cuando no hay humano.
5. El preset de portfolio SaaS podia generar tareas grandes si el modelo se emocionaba demasiado.

## Mejoras aplicadas

1. Se anadio `factory-protocol` como fase inicial. Codex debe generar:
   - `.codex-loop/factory/factory-operating-system.md`
   - `.codex-loop/factory/microtask-contract.md`
   - `.codex-loop/factory/quality-gates.json`
   - `.codex-loop/factory/qa-checklist.md`
   - `.codex-loop/factory/security-checklist.md`
   - `.codex-loop/factory/release-checklist.md`
   - `.codex-loop/factory/decision-log.md`

2. Se anadieron perfiles de calidad:
   - `lean`: rapido, sin auditorias post-tarea.
   - `standard`: verificaciones y auditorias si estan habilitadas.
   - `strict`: perfil por defecto para factoría seria.

3. Se reforzo el sintetizador de tareas:
   - Cada tarea debe tener `Goal`, `Files`, `DoD`, `Verify` y `Risk`.
   - Cada tarea apunta a un tamano maximo configurable.
   - Las tareas de QA/security deben parchear problemas, no solo informar.

4. Se reforzo el prompt del builder:
   - Self-review antes de terminar.
   - Reglas explicitas de seguridad, validacion, accesibilidad y verificacion.
   - No secretos reales, no claims falsos, no operaciones destructivas.

5. Se anadieron auditorias automaticas por tarea:
   - `qa-audit-task-N`
   - `security-audit-task-N`
   - `department-council-task-N`
   - verificacion post-auditoria.

6. Se anadio `release-readiness` al final:
   - handoff humano
   - riesgos residuales
   - checklist de salida

7. Se anadio `frontier-review`:
   - producto/flujo principal
   - coverage objetivo
   - navegacion real/render
   - seguridad
   - SEO/contenido
   - packaging/artefacto
   - handoff humano

8. Se anadieron modos de factoría:
   - Product Hunt MVP
   - SaaS Portfolio
   - Nuxt/Tauri Desktop con objetivo Windows `.exe`
   - Prompt libre desde `factory-prompt.md`

9. Se anadieron departamentos:
   - Product
   - Research
   - Engineering
   - Web/UI/Design
   - QA
   - Security
   - Growth/SEO/Content
   - Legal/Risk
   - Packaging/Release
   - Commercial/Finance

10. Se anadio GitHub Scout:
   - busqueda en repositorios, commits, PRs, issues y ejemplos recientes
   - preferencia por MCP/herramientas GitHub si Codex las tiene disponibles
   - fallback a `web_search=live` o `gh`
   - busqueda de señales de agentes como Claude, Codex, Cursor o v0
   - ledger de reutilizacion
   - politica de licencias y `THIRD_PARTY_NOTICES.md`
   - rescate final para cerrar fronteras dificiles

11. Se anadio Capability Autodiscovery:
   - inventario de skills/plugins locales
   - imagegen
   - presentations
   - browser/agent-browser
   - GitHub
   - v0/shadcn/Satori/Vercel
   - documentos/spreadsheets
   - rutas de fallback cuando una capacidad no esta disponible

12. Se anadio Creative Studio:
   - generacion/preparacion de imagenes
   - image-to-web
   - pitch decks/presentaciones
   - scroll storytelling
   - motion demos
   - social/OG/launch assets
   - asset manifest y prompts exactos
   - creative frontier final
   - README/documentacion si falta

13. Se anadio Pixie/Pixel Ops:
   - stream `.codex-loop/pixel-ops/events.jsonl`
   - eventos por factoría, fase, tarea, verificacion, reparacion y auditoria
   - mapeo de salas: Control Room, Research Room, Planning Room, Build Floor, QA Lab, Security Room, Repair Bay, Creative Studio y Board Room
   - comando `Codex Loop: Open Pixel Ops Events`
   - salida compatible con un adaptador/fork tipo `pixel-agents`

14. Se anadio política de paralelización:
   - secuencial seguro dentro de un workspace
   - multi-ventana/worktree como ruta recomendada para 4 agentes paralelos
   - carpetas disjuntas como modo experimental
   - settings `parallelWorkers`, `parallelStrategy` y `parallelSafetyMode`
   - los prompts obligan a declarar Room y Concurrency por microtarea

15. Se anadio autonomía adaptativa:
   - si no existe `tasks.json`, lo genera la factoría desde investigación/prompt/preset
   - cuando se agota la cola, `continuation-planner` decide `done`, `continue` o `blocked`
   - si decide `continue`, appendea nuevas microtareas al final de `tasks.json`
   - escribe `.codex-loop/factory/completion-decision.json`
   - mantiene `agent-state.json` intacto para no repetir tareas completadas
   - soporta presupuesto temporal, ciclos máximos y revisión de backlog cada N tareas

16. Se anadio supervisor de corte:
   - revisa decisiones `done`, `blocked` o `continue` sin tareas nuevas
   - escribe `.codex-loop/factory/supervisor-decision.json`
   - puede aceptar parada, appendear tareas, reiniciar con el mismo preset o declarar bloqueo humano real
   - detecta autoengaño: done sin evidencia, blocked resoluble localmente, errores recientes sin reparación, fronteras sin logs
   - conserva `tasks.json` histórico y `agent-state.json`
   - soporta `factoryForeverModeEnabled` para seguir hasta Stop manual o bloqueo externo real

17. Se extrajo el grafo organizativo real:
   - `AGENTIC_ORG_GRAPH.md`
   - `AGENTIC_ORG_GRAPH.json`
   - 108 agentes especialistas repartidos en 12 departamentos
   - capas L0-L8: intención humana, orquestador, executive council, department leads, worker cells, tribunales, supervisor, forever governor y Pixel Ops
   - decision DAG y quórums
   - tribunales de validación
   - loops build/verify/repair/audit/adaptive/forever
   - reglas de evidencia dura

18. Se anadio scheduler paralelo real:
   - comando `Codex Loop: Start Parallel Factory`
   - selección de lotes por `Files:` disjuntos
   - workers aislados con copias de workspace
   - soporte experimental `gitWorktrees` con fallback a copia
   - integración secuencial de archivos cambiados
   - detección de conflictos si dos workers tocan el mismo archivo
   - verificación del root tras cada lote
   - reparación de integración con `parallel-integration-repair`
   - ledger por lote en `.codex-loop/factory/parallel-batches/`
   - limpieza de sandboxes exitosos y retención de fallidos para depuración
   - Pixel Ops por lote, worker e integración

## Riesgos residuales

1. Codex CLI sigue dependiendo de disponibilidad local, permisos y limites reales de la extension/modelo.
2. Un sistema totalmente desatendido puede acumular decisiones de producto mediocres aunque compile.
3. Las auditorias automáticas reducen riesgo, pero no sustituyen una revision humana antes de vender o desplegar.
4. Web research puede fallar, estar incompleto o traer senales ruidosas.
5. Verificacion `auto` no cubre todos los monorepos complejos; para maxima calidad conviene configurar comandos concretos.
6. `tauri build` y generacion `.exe` dependen del entorno Windows/Rust/WebView2/toolchain; la factoría puede preparar y auditar, pero no debe fingir binarios firmados.
7. Coverage 80% debe ser una frontera medible, no una promesa del prompt. Si no existe tooling de cobertura, debe crearse o documentarse la brecha.
8. GitHub Scout aumenta velocidad, pero tambien riesgo legal. El sistema no debe copiar codigo sin licencia clara ni esconder dependencias de terceros.
9. Las herramientas de imagen/presentaciones pueden no estar disponibles dentro de una ejecucion externa de Codex CLI. El sistema debe distinguir asset real de prompt pendiente.
10. Las experiencias scroll-driven pueden romper performance, accesibilidad o mobile. Deben pasar QA visual, responsive y `prefers-reduced-motion`.
11. Pixie/Pixel Ops es telemetria y visualizacion; no debe confundirse con aislamiento real de procesos.
12. La paralelizacion dentro del mismo workspace sigue siendo peligrosa si dos agentes tocan manifests, lockfiles, rutas compartidas o arquitectura global.
13. La autonomía adaptativa puede seguir generando trabajo si las fronteras están mal definidas. Por eso necesita budget, max cycles y decision files auditables.
14. `completion-decision.json` es una decisión del agente, no una garantía externa; las fronteras medibles siguen necesitando logs y artefactos reales.
15. Forever mode puede consumir tokens y tiempo indefinidamente. Debe usarse con Pixel Ops, logs y una forma clara de Stop manual.
16. El supervisor reduce autoengaño, pero sigue siendo un agente. Las evidencias medibles siguen mandando sobre el texto.
17. El grafo de 108 agentes es una arquitectura de razonamiento y gobierno. No implica 108 procesos paralelos reales salvo que se implementen worktrees/schedulers aislados.
18. Quórum simulado no sustituye validación externa; sirve para forzar perspectivas y cortar decisiones débiles.
19. El scheduler paralelo sólo debe ejecutar tareas con ownership claro. Si el sintetizador no declara `Files:` o las tareas tocan manifests compartidos, vuelve a modo secuencial.
20. Los worktrees git no incluyen cambios no commiteados del root. Por eso el modo robusto por defecto usa copias aisladas del workspace actual.

## Recomendacion operativa

Para gastar tokens y maximizar calidad:

1. Usar `codexLoop.qualityGateProfile = "strict"`.
2. Usar `codexLoop.codexWebSearch = "live"` para ideacion.
3. Mantener `verifyAfterEachTask`, `repairOnVerificationFailure`, `qaAuditEnabled`, `securityAuditEnabled` y `releaseReadinessEnabled` activos.
4. Empezar con `maxTasksPerRun = 3` para calibrar, luego subir a `0` para noche completa.
5. Definir `verificationCommands` manuales cuando el proyecto tenga monorepo o varios productos.
6. Para desktop, usar `Codex Loop: Start Nuxt/Tauri Desktop Factory` y revisar la frontera `packaging-artifact` antes de declarar acabado.
7. Para ideas propias, escribir `factory-prompt.md` y lanzar `Codex Loop: Start Free Prompt Factory`.
8. Mantener `githubScoutLicensePolicy = "permissiveOnly"` salvo que se quiera usar GitHub solo como inspiracion con `patternsOnly`.
9. Revisar siempre `.codex-loop/factory/github-reuse-ledger.md` y `THIRD_PARTY_NOTICES.md` antes de empaquetar o vender.
10. Mantener `capabilityAutodiscoveryEnabled = true` para que cada workspace sepa que herramientas reales tiene.
11. Mantener `creativeStudioEnabled = true` para productos vendibles, landings y demos.
12. Si se necesita una imagen real, revisar `creative/asset-manifest.json` y confirmar que no esta marcada como `pending_generation`.
13. Mantener `pixelOpsEnabled = true` durante runs largos para poder observar salas, fases y bloqueos.
14. Para paralelizar de verdad, usar `parallelStrategy = "multiWorkspaceManual"` y abrir varias ventanas/worktrees, no varios escritores en la misma carpeta.
15. Usar `disjointFoldersExperimental` solo para portfolio SaaS con productos separados y una tarea final de integración global.
16. Mantener `factoryAdaptivePlanningEnabled = true` para runs largos, pero empezar con `factoryAdaptiveMaxCycles = 3` y `factoryAutonomyBudgetHours = 4`.
17. Activar `factoryBacklogReviewEveryTasks` sólo cuando el sistema ya esté calibrado; por ejemplo cada 5 o 10 tareas.
18. Mantener `factoryDecisionGuardEnabled = true` y `factoryRestartOnBadDecision = true`.
19. Para modo permanente, activar `factoryForeverModeEnabled = true`, observar `.codex-loop/pixel-ops/events.jsonl` y parar manualmente si entra en deriva.
20. Mantener `factoryOrgGraphEnabled = true`, `factoryEliteAgentCount = 108` y `factoryDecisionQuorumEnabled = true`.
21. Para paralelizar, usar `Codex Loop: Start Parallel Factory` y revisar conflictos en `agent.log`.
