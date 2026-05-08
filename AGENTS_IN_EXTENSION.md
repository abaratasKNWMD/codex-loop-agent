# Agents In Extension

Este documento resume qué “agentes” viven dentro de la extensión `Codex Loop Agent` y cómo se exponen a la gente del piloto.

## Idea base

La extensión no crea 108 procesos de sistema reales. Expone una organización operativa de especialistas y una serie de modos de ejecución para que Codex trabaje con disciplina dentro de un workspace.

El detalle profundo está en:

- [AGENTIC_ORG_GRAPH.md](./AGENTIC_ORG_GRAPH.md)
- [AGENTIC_ORG_GRAPH.json](./AGENTIC_ORG_GRAPH.json)
- [AGENTIC_SYSTEM_AUDIT.md](./AGENTIC_SYSTEM_AUDIT.md)

## Cadena principal de agentes

Estos son los bloques que la gente del piloto va a notar más:

1. `factory-protocol`
2. `capability-autodiscovery`
3. `idea-hunter`
4. `github-scout`
5. `creative-studio`
6. `task-synthesizer`
7. `builder`
8. `verifier`
9. `repair`
10. `qa-audit`
11. `safe-coding-review`
12. `department-council`
13. `reviewer`
14. `github-frontier-scout`
15. `creative-frontier`
16. `release-readiness`
17. `frontier-review`
18. `continuation-planner`
19. `supervisor-guard`

## Qué hace cada familia

- `protocol / synthesizer / planner`: definen backlog, reglas y continuidad
- `builder / repair / verifier`: ejecutan la producción real
- `qa / safe-coding / reviewer`: suben calidad y bajan riesgo
- `creative / frontier / release`: empujan producto, presentación y handoff
- `council / supervisor`: frenan autoengaños y decisiones flojas

## Modos de uso que se reparten al piloto

Los más prácticos para el piloto son:

- `Codex Loop: Start tasks.json Queue Only`
- `Codex Loop: Start Free Prompt Factory`
- `Codex Loop: Start Forever Factory`
- `Codex Loop: Start Parallel Factory`
- `Codex Loop: Run Preflight Scorecard`
- `Codex Loop: Open Visual Cockpit`

## Qué se espera del usuario del piloto

No hace falta que entiendan toda la organización interna. Lo mínimo útil es:

1. abrir la extensión con `F5`
2. abrir un workspace en la ventana host
3. correr preflight
4. usar `tasks.json` o `factory-prompt.md`
5. mirar el cockpit si algo se atasca

## Ajustes operativos importantes

La extensión llega con defaults razonables para piloto:

- `codexLoop.transport = codexCli`
- `codexLoop.codexApprovalPolicy = never`
- `codexLoop.codexSandbox = workspace-write`
- `codexLoop.factoryEnabled = true`

La gente del piloto puede cambiar eso por workspace desde Settings si necesita un modo más conservador.

## Qué no hay que mezclar

Conviene separar tres cosas:

- **la extensión**: el proyecto TypeScript que se compila y corre con `F5`
- **el workspace objetivo**: donde viven `tasks.json`, `agent-state.json`, `.codex-loop/` y los artefactos del usuario
- **otros proyectos del repo**: `synthetic`, `webvino`, `NuevoProyecto`, etc.

Para distribuir el piloto de forma limpia, usa:

```powershell
npm run pilot:bundle
```

Eso genera un paquete de solo extensión en `distribution/pilot-extension/`.
