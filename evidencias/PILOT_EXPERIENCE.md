# Nuestra experiencia en el piloto

## Contexto

Durante el piloto nos encontramos con una limitación práctica: no queríamos depender de una integración clásica vía API para orquestar trabajo largo y secuencial con Codex, ni quedar bloqueados por un modelo de llamadas manuales una a una.

La respuesta fue convertir VS Code en el punto de operación:

- una extensión local
- una cola declarativa en `tasks.json`
- estado persistente en `agent-state.json`
- trazabilidad en `agent.log`
- preflight antes de cada run
- cockpit, scorecard y reportes de riesgo para no ir a ciegas

La idea no era solo “hacer prompts”, sino poder dejar trabajo encadenado, retomable y observable dentro del propio entorno del piloto.

## Qué problema resuelve la extensión

En vez de pedirle a una persona que vaya disparando prompts sueltos y recordando en qué punto se quedó, la extensión:

1. lee una cola de tareas
2. ejecuta cada tarea con Codex
3. verifica
4. repara si algo falla
5. deja evidencia de cada paso
6. permite reanudar sin perder contexto

Eso nos permitió tratar el trabajo como una pequeña fábrica local en vez de como una sesión frágil y manual.

## Qué evidencia real tenemos

En el workspace `synthetic` ejecutamos una cola real de `16` tareas de endurecimiento y operación.

Se ve en:

- `raw/synthetic-tasks.json`
- `raw/synthetic-agent-state.json`
- `raw/synthetic-agent.log`

Resultado:

- la cola llegó a `16/16`
- el estado quedó persistido
- se generaron reportes operativos
- la factoría terminó con estado sano y sin backlog

## Problemas que sí tuvimos

No fue magia perfecta, y eso es precisamente lo que hace útil la evidencia.

### 1. Preflight mal encuadrado para un workspace de datos

Al principio el preflight trataba `synthetic` como si fuera una app frontend y exigía fronteras de browser/render que no tenían sentido para una factoría de datos.

Síntoma:

- score inicial de `619/1000`
- `critical=1`
- bloqueo de arranque

Qué hicimos:

- ajustar el workspace para desactivar browser QA y packaging donde no aplicaban
- completar el protocolo operativo requerido por la extensión
- alinear `tasks.json` con contrato factory-grade

Resultado:

- preflight posterior en `902/1000`
- grado `A`
- `critical failures: 0`

Eso se ve en:

- `raw/synthetic-preflight-report.md`
- `raw/synthetic-factory-scorecard.md`

### 2. Fricción de guardrails / policy wording

En cuanto el dominio se acercó a áreas sensibles, vimos la necesidad de endurecer el lenguaje para mantener el framing en cumplimiento, QA y operación defensiva.

Qué hicimos:

- introducir `policySafeMode`
- revisar prompts de cluster
- mover el discurso a compliance, trazabilidad, control de calidad y uso legítimo
- generar un briefing saneado antes de ejecutar

Eso se ve en:

- `raw/synthetic-policy-safe-brief.md`
- `raw/synthetic-runtime-risk-report.md`

La conclusión aquí es importante: no intentamos “pelear” con los guardrails, sino construir una capa que reformula de forma legítima y reduce fricción operativa.

### 3. Artefactos de runtime que estorban la automatización

Tuvimos un caso real donde `py_compile` dejó `__pycache__` / `.pyc`, y eso luego molestó en auditorías y limpieza automática.

Qué hicimos:

- ignorar `__pycache__/` y `*.pyc`
- limpiar el workspace
- evitar que ese ruido se convirtiera en falso fallo operacional

### 4. Diferencia entre agentes lógicos y workers reales

Otro punto que generaba confusión era el lenguaje de “107 agentes”.

Lo que comprobamos en la práctica:

- los `107` son slots lógicos o roles de pipeline
- los workers reales sostenibles son muchos menos
- el control de concurrencia y el runbook importan más que inflar el número

Esto fue importante para que la gente no interpretara el sistema como “107 sesiones reales simultáneas”.

## Qué salió bien

- la extensión sí sirve como orquestador local de trabajo secuencial
- `tasks.json` nos dio una forma simple de definir backlog autónomo
- `agent-state.json` hizo posible reanudar
- `agent.log` dio visibilidad real de cada ejecución
- el preflight evitó lanzar runs por encima de workspaces mal preparados
- el modelo de auditoría después de cada tarea ayudó a no autoengañarnos

## Qué aprendimos

1. el valor no está solo en ejecutar Codex, sino en volverlo operable
2. el preflight y el scorecard son tan importantes como la generación
3. los workspaces deben tiparse bien: no es lo mismo una web que una factoría de datos
4. la sanitización del framing baja mucha fricción sin perder utilidad
5. dejar evidencia es lo que convierte el piloto en algo transferible a otros

## Estado actual

La extensión ya está en una forma razonable para repartirla a gente del piloto como proyecto autónomo:

- `npm install`
- `npm run compile`
- `F5`

Y con evidencias reales para que no se quede en una demo teórica.
