# Cinco órdenes de trabajo para el arranque

Registro del plan de arranque. Para trabajar sobre el MVP integrado, consulta el [README](../README.md) y el [contrato API vigente](specs/api.md).

Usar una rama por frente, basada en `main`, y abrir un PR en borrador al tener algo revisable. Los cinco pueden empezar al recibir estos archivos. Cada bloque incluye el encargo inicial para su agente. Los IDs corresponden al [backlog](backlog.md) y los nombres al [acta](seguimiento.md).

| Frente | Rama sugerida | Horas hasta primer corte | Horas hasta cierre | Revisor |
|---|---|---:|---:|---|
| Project Lead | `feat/base-y-sesion` | 6 | 10 | QA |
| Producto y artículo | `docs/producto-y-articulo` | 5 | 8 | Project Lead |
| Datos y EVM | `feat/datos-evm` | 8 | 12 | QA |
| UX e integración | `feat/flujo-web` | 7 | 10 | Datos y EVM |
| QA y entrega | `test/aceptacion-y-ci` | 6 | 8 | UX |

## 1. Project Lead · CE-01 y CE-08

> Lee AGENTS.md y el contrato API v1.0. Implementa el arranque de Express, salud y sesión de demo. Prepara los scripts npm, compilación TypeScript, servicio de public/ y configuración de ejecución documentada. Expón el actor en res.locals.actor según el contrato y deja el punto de montaje del router de Datos. Verifica salud, inicio, consulta y cierre de sesión. No edites la lógica de proyectos, public/ ni el workflow de QA.

- **Archivos propios:** `package.json`, lockfile, configuración TypeScript, `src/server.ts`, `src/auth/`, ejemplo de variables de entorno y sección de arranque del README.
- **Primer PR a integrar:** instalación, scripts, salud, sesión y esqueleto que inicie sin depender de un router aún ausente. Coordina con Datos el PR donde se monta su router.
- **Evidencia de gestión:** horas de arranque actualizadas, dos cortes plan-real y acta de cierre. Comparte el commit de integración y resuelve cambios de alcance.

## 2. Producto y artículo · CE-02 y CE-09

> Lee la rúbrica, el acta, la especificación y el JSON de referencia. Prepara el relato de la consultora simulada, la hoja o tabla de cálculo manual de ambos cortes y un guion de demo PM/colaborador. Redacta problema y método del artículo con indicadores y fuentes, y deja campos para resultados reales de planificación y ejecución. Indica los límites de la simulación. Vincula cada afirmación a su evidencia.

- **Archivos propios:** `docs/articulo-y-defensa.md` y documentos de caso y demo bajo `docs/producto/`.
- **Puede empezar con la especificación y el fixture.** Entrega a UX las etiquetas y pasos de la demo. Entrega a QA los datos manuales y valida con esa persona el recorrido integrado.
- **Cierre:** muestra de CA-04 reproducida, artículo con resultados observados y guion de sustentación de cinco tramos. Cada integrante incorpora su propia evidencia.

## 3. Datos y EVM · CE-03 a CE-05

> Implementa src/projects/router.ts y sus módulos siguiendo el contrato v1.0. Usa SQLite persistente, inicialización idempotente, permisos por proyecto y operaciones atómicas. Empieza por una función EVM pura con pruebas para los dos cortes del fixture y los casos N/D. Luego construye el router, las transiciones de tareas e imputaciones y la carga de datos de demo. Usa la interfaz acordada con el servidor y coordina los cambios de scripts raíz con el Project Lead.

- **Archivos propios:** `src/projects/` y `tests/unit/`. Coordina las dependencias de npm con el Project Lead y las pruebas de HTTP con QA.
- **Puede empezar con una base temporal y un actor inyectado en pruebas.** Comparte temprano forma de respuesta, rutas y carga de semilla. Integra después de la base de servidor.
- **Cierre:** CA-01 a CA-05 cubiertos por la parte de datos y cálculo. Confirmar fechas originales tras reintentos, cortes históricos y datos disponibles tras reiniciar.

## 4. UX e integración · CE-06

> Construye el flujo accesible de dos roles en public/ con HTML, CSS y JavaScript modular. Usa el contrato API v1.0 para login, edición de proyecto en borrador, tarifa y tareas, activación, imputaciones, revisiones y consulta por corte. Prepara un adaptador simulado local durante el desarrollo y conecta fetch real al integrar. Muestra errores del servidor y el estado N/D. Conserva la Curva S fuera del PR del flujo obligatorio.

- **Archivos propios:** `public/`. No cambies rutas o formatos desde la interfaz sin registrar la decisión con Datos.
- **Puede empezar con respuestas simuladas del contrato.** Comparte una primera vista navegable con Producto y entrega a QA el recorrido por rol cuando conecte con la API.
- **Cierre:** ejecutar el flujo completo con sesiones separadas y mostrar el corte canónico. Adjuntar capturas o pasos de verificación al PR.

## 5. QA y entrega · CE-07 y apoyo a CE-08

> Prepara el workflow de GitHub Actions con Node 22 y npm ci, build y test. Redacta pruebas de aceptación por HTTP y un checklist manual CA-01 a CA-06. Usa una base temporal limpia y sesiones separadas. Cubre permisos, suma de BAC, tarifa congelada, repetición de decisiones, cortes históricos, N/D y persistencia tras reinicio. Verifica una copia limpia del commit candidato.

- **Archivos propios:** `tests/acceptance/`, `.github/workflows/ci.yml` y evidencias bajo `docs/qa/`. Coordina scripts y dependencias con el Project Lead.
- **Puede empezar con el contrato y el fixture.** Etiqueta en el seguimiento qué pruebas requieren la integración para correr. Verifica la demo local y, si hay acceso, el puerto remoto en Codespaces.
- **Cierre:** resultado por CA en el acta, enlace a CI, defectos y evidencia de reproducción. Escalar bloqueos en el corte del sábado.

## Orden de combinación

1. Base de servidor y scripts de Project Lead. Producto puede integrar su método y cálculo manual en paralelo.
2. Datos y EVM con las pruebas unitarias y el montaje del router acordado.
3. Interfaz conectada a la API. QA puede revisar y preparar sus pruebas desde el inicio. Integrar CI y aceptación cuando estén disponibles la base y sus scripts.
4. Producto y QA validan el flujo. El Project Lead fija el commit candidato y solo quedan correcciones necesarias para la aceptación.

**Formato de actualización al grupo:** frente, rama/PR, entregable, evidencia o bloqueo y siguiente paso. Cada PR debe identificar los criterios CA o P que cubre.
