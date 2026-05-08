# Evidencias del piloto

Esta carpeta acompaña al zip de la extensión para enseñar que `Codex Loop Agent` no es solo una idea: ya se ha usado de forma real para ejecutar colas, endurecer workspaces y dejar trazabilidad operativa.

## Qué contiene

### 1. Resumen narrativo

- [PILOT_EXPERIENCE.md](./PILOT_EXPERIENCE.md)

Explica el contexto del piloto, por qué se montó la extensión, qué problemas nos encontramos y cómo los fuimos saneando.

### 2. Evidencias crudas del workspace `synthetic`

Dentro de `raw/` van copias de artefactos reales de una ejecución completa sobre el workspace `synthetic`.

Archivos principales:

- `synthetic-tasks.json`
  - cola real de `16` microtareas usadas para endurecer la factoría
- `synthetic-agent-state.json`
  - estado de avance del agente; deja ver que la cola sí corrió y quedó completada
- `synthetic-agent.log`
  - traza cronológica real de preflight, ejecución de tareas, auditorías y cierre
- `synthetic-preflight-report.md`
  - resultado del preflight del workspace
- `synthetic-factory-scorecard.md`
  - score detallado `0-1000`
- `synthetic-runtime-risk-report.md`
  - riesgos operativos detectados y mitigaciones
- `synthetic-policy-safe-brief.md`
  - briefing saneado para reducir fricción con guardrails y mantener framing defensivo
- `synthetic-status-report.json`
  - estado final del broker y de la producción
- `synthetic-export-report.json`
  - inventario exportado
- `synthetic-export-public-only-report.json`
  - inventario de solo fuentes públicas
- `synthetic-public-source-fetch-report.json`
  - fuentes públicas fetcheadas automáticamente
- `synthetic-wave-runner-report.json`
  - evidencia de ejecución por waves

## Qué demuestra

1. que la extensión arranca y controla una cola real
2. que el preflight bloquea problemas antes de romper el workspace
3. que hay estado persistente (`agent-state.json`)
4. que hay trazabilidad (`agent.log`)
5. que los guardrails y la fricción de proveedor se gestionan con saneamiento de prompts y framing defensivo
6. que el trabajo no se quedó en UI: produjo artefactos finales y reportes verificables

## Cómo leerlo rápido

Si alguien del piloto quiere una revisión en cinco minutos:

1. abrir `PILOT_EXPERIENCE.md`
2. mirar `raw/synthetic-preflight-report.md`
3. mirar `raw/synthetic-factory-scorecard.md`
4. abrir `raw/synthetic-agent.log`
5. cerrar con `raw/synthetic-status-report.json`
