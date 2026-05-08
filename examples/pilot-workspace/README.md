# Pilot Workspace

Workspace mínimo para comprobar que la extensión corre bien en `F5`.

## Uso

1. abre la carpeta raíz de la extensión
2. ejecuta `npm install`
3. ejecuta `npm run compile`
4. pulsa `F5`
5. en la ventana `Extension Development Host`, abre esta carpeta
6. ejecuta `Codex Loop: Run Preflight Scorecard`
7. lanza `Codex Loop: Start tasks.json Queue Only` o `Codex Loop: Start Free Prompt Factory`

## Qué contiene

- `tasks.json`: cola mínima para un smoke test
- `factory-prompt.md`: briefing corto para el modo libre
- `agent-state.json`: estado inicial limpio
- `.vscode/settings.json`: defaults suaves para este workspace de muestra
