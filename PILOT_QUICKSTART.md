# Pilot Quickstart

Esta guía es la versión corta para repartir la extensión `Codex Loop Agent` a gente del piloto. La idea es que reciban solo la carpeta de la extensión, hagan `npm install`, `npm run compile` y arranquen con `F5`.

## Qué incluye

- la extensión de VS Code en TypeScript
- la configuración de debug para `F5`
- las tareas de build/watch
- documentación de comandos, modos y agentes
- un workspace de ejemplo para probar la extensión sin tocar un proyecto real

## Requisitos

- VS Code `1.100+`
- Node.js `20+`
- `npm`
- `codex` accesible en `PATH`
- sesión iniciada en Codex CLI si se va a usar el transporte por defecto `codexCli`

Comprobación rápida:

```powershell
node --version
npm --version
codex --version
```

## Arranque del proyecto de la extensión

Desde la raíz de la extensión:

```powershell
npm install
npm run compile
```

Luego en VS Code:

1. abre la carpeta de la extensión
2. pulsa `F5`
3. se abrirá una ventana `Extension Development Host`

La configuración `Run Extension` ya está lista en [.vscode/launch.json](./.vscode/launch.json).

## Primer smoke test

En la ventana `Extension Development Host`:

1. `File -> Open Folder...`
2. abre [examples/pilot-workspace](./examples/pilot-workspace)
3. ejecuta `Codex Loop: Run Preflight Scorecard`
4. abre `Codex Loop: Open Control Center`
5. prueba uno de estos comandos:
   - `Codex Loop: Start tasks.json Queue Only`
   - `Codex Loop: Start Free Prompt Factory`
   - `Codex Loop: Open Visual Cockpit`

## Archivos clave del workspace de ejemplo

- [examples/pilot-workspace/tasks.json](./examples/pilot-workspace/tasks.json)
- [examples/pilot-workspace/factory-prompt.md](./examples/pilot-workspace/factory-prompt.md)
- [examples/pilot-workspace/agent-state.json](./examples/pilot-workspace/agent-state.json)
- [examples/pilot-workspace/.vscode/settings.json](./examples/pilot-workspace/.vscode/settings.json)

## Comandos de mantenimiento

```powershell
npm run watch
npm run lint
npm run pilot:bundle
npm run pilot:zip
npm run pilot:verify
```

- `watch`: recompila mientras editas
- `pilot:bundle`: prepara una carpeta limpia para repartir solo la extensión
- `pilot:zip`: empaqueta `distribution/pilot-extension/` en `distribution/pilot-extension.zip`
- `pilot:verify`: hace typecheck, compile y genera el bundle

## Qué repartir

Si quieres pasar una copia limpia a otras personas del piloto:

```powershell
npm run pilot:bundle
```

Eso genera:

- `distribution/pilot-extension/`

Dentro va solo lo necesario para desarrollar y ejecutar la extensión con `F5`, sin arrastrar `synthetic`, `webvino`, `WORLD`, `PROYECTO` ni otros experimentos del repo.

## Cómo se usa dentro de Codex

La extensión no necesita que el proyecto del usuario tenga una estructura especial. Lo normal es:

1. lanzar la extensión con `F5`
2. abrir un workspace nuevo o existente en la ventana host
3. crear o editar `tasks.json`
4. correr preflight
5. arrancar la cola o una factoría

Si el workspace no tiene `tasks.json`, el comando `Codex Loop: Create tasks.json Template` lo genera.

## Si algo falla

Orden de diagnóstico:

1. `Codex Loop: Run Preflight Scorecard`
2. `Codex Loop: Open Preflight Report`
3. `Codex Loop: Open Runtime Risk Report`
4. `Codex Loop: Open agent.log`

Los artefactos operativos viven en `.codex-loop/` dentro del workspace que estés ejecutando, no en la carpeta de la extensión salvo que uses la propia extensión como workspace de prueba.
