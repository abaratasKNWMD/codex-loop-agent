# Policy-Safe Brief

Generated: 2026-05-04T09:11:33.865Z
Source file: factory-prompt.md
Source exists: yes
Policy-sensitive rewrites: 0

## Operating Boundary

- Build authorized local software inside this workspace.
- Treat privacy, reliability, access control, input validation, licensing and release readiness as defensive product-quality checks.
- Use placeholders for credentials and synthetic demo data.
- Use third-party repositories for patterns first; adapt code only with compatible license and attribution.

## Sanitized Brief

# Factory Prompt

Construye y opera una factoria local de datos sinteticos de alta fidelidad en `synthetic/`, orientada a producir dataset y shards por cluster para fine-tuning y evaluacion de LLMs.

## Objetivo

- Usar el broker local `scripts/orchestrate.py` como fuente de verdad del pipeline de datos.
- Operar desde la extension `Codex Loop` solo para microtareas de ingenieria, verificacion y mantenimiento del workspace.
- Mantener un inventario multisectorial equilibrado en `legal_tax`, `insurtech`, `regtech_cyber`, `fintech_aml_kyc` y `trade_logistics`.
- Priorizar calidad, trazabilidad y throughput sostenido sobre volumen bruto descontrolado.

## Contrato operativo

- `tasks.json` es la cola de microtareas de la extension. No es la cola de jobs de dataset.
- `queue/pending/*.json` y `queue/completed/*.json` son la cola del broker de datos.
- Los `107` agentes son slots logicos de routing definidos por etapa; no son 107 workers fisicos.
- El roster efectivo vive en `state/agent_roster.json` cuando ya fue creado. Cambiar `config/pipeline.json` no redimensiona automaticamente ese roster existente.
- `plan --agents N` conserva `N` como dato de reporte; la asignacion real usa el roster configurado.
- `status` observa el broker y escribe `status_report.json`; no crea un roster materializado si falta `state/agent_roster.json`.
- Workers reales externos pueden consumir envelopes del broker en paralelo si no comparten archivos pendientes. Para tareas de control-room de la extension, respeta la concurrencia serial cuando venga declarada.

## Modos de arranque

- `Prompt libre`: usarlo para pedir a Codex Loop que prepare backlog, ejecute comandos de broker o haga mantenimiento dentro de `synthetic/`. Este modo no procesa por si mismo la cola `queue/pending`.
- `Ejecutar solo tasks.json`: usarlo para ejecutar microtareas existentes con sus Files/DoD/Verify/Risk. Este modo no sustituye `dispatch`, workers/simulador y `collect`.
- Smoke test offline: usar `simulate` como worker local determinista cuando no haya workers reales conectados.

## Runbook minimo para operador de extension

1. Abrir `synthetic/` como workspace raiz en VS Code.
2. Antes de arrancar, revisar que no exista `state/wave_runner.lock` ni `.codex-loop/factory/run.lock` de otra ejecucion activa.
3. En `Prompt libre`, iniciar con este encuadre:

```text
Operar solo en el workspace synthetic. Lee README.md y factory-prompt.md. No lances dos factorias sobre el mismo workspace. No pegues claves reales, tokens, datos personales ni datos de cliente; usa placeholders y fuentes abiertas revisadas. Usa tasks.json solo como backlog de microtareas de ingenieria. Para el broker de datos, ejecuta comandos de scripts/orchestrate.py y reporta estado, locks y artefactos.
```

4. En `Ejecutar solo tasks.json`, consumir solamente la cola `tasks.json`; no tratar cada entrada como job de dataset.
5. Para humo offline, ejecutar exactamente:

```powershell
python scripts/orchestrate.py bootstrap
python scripts/orchestrate.py ingest
python scripts/orchestrate.py plan
python scripts/orchestrate.py run-waves --simulate --max-waves 6 --limit 12 --sleep-seconds 0
python scripts/orchestrate.py status
```

6. Para produccion real, preparar con `bootstrap -> ingest -> plan`, despachar con `dispatch`, mantener `4-8` workers externos sobre `queue/pending/` y `queue/completed/`, y cerrar cada ciclo con `collect` o coordinarlo con `run-waves`; no intentar abrir 107 sesiones de extension.
7. Verificar con `python scripts/orchestrate.py status` y revisar `output/reports/status_report.json`.

Clarificacion critica: los `107` agentes son slots logicos de routing por etapa. No son agentes del juego, agentes de UI, procesos fisicos, ventanas del editor ni workers reales. La extension sirve para microtareas y supervision; el broker local decide que job de datos se emite a cada slot logico.

## Resultado esperado

- Cola `tasks.json` robusta para operar microtareas durante el ciclo de fabrica.
- Broker documentado y observable para evitar colapso por concurrencia, repeticion y records de baja diversidad.
- Exportacion `jsonl` y `parquet` cuando la dependencia opcional este disponible.
- Reportes de estado y control de calidad por cluster.
- Politicas de backoff, retries, lotes y observabilidad que permitan ejecucion continua con supervisor guard.

## Restricciones

- No usar claves reales.
- No pegar datos personales, credenciales ni datos de cliente en prompts, envelopes o demos; usar placeholders.
- No depender de servicios externos para el smoke test.
- Mantener framing defensivo y de compliance.
- No borrar artefactos validos ya generados.
- Las trazas de razonamiento deben ser resumenes auditables anclados a fuente, sin pensamiento privado ni datos sensibles.

## Lineas de trabajo

- Declarar soporte de `parquet` como dependencia opcional.
- Endurecer `orchestrate.py` para ejecucion por lotes, backoff, loops y control de capacidad.
- Anadir metricas por cluster y reportes de diversidad.
- Mantener runbooks y estado para operar desde la extension sin ambiguedad.

## Definicion de hecho

- La extension puede arrancarse en modo `Prompt libre` dentro de `synthetic/` y preparar o mantener una cola `tasks.json` valida.
- La extension puede arrancarse en modo `Ejecutar solo tasks.json` dentro de `synthetic/` y avanzar microtareas sin asumir que son jobs del broker.
- El broker puede verificarse con `python scripts/orchestrate.py status`, exponiendo slots logicos, contrato de workers reales y modos de arranque.
- El pipeline produce shards por cluster, `status_report.json`, `export_report.json` y dataset final reproducible cuando existen records validados.
