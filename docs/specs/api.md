# Contrato API v1.0

Base de integración para los frentes de servidor, interfaz y QA. La [especificación funcional](mvp.md) define CA-01 a CA-06. Los cambios se registran en el [acta](../seguimiento.md) y se integran con las pruebas afectadas.

## Transporte, sesión y convenciones

- JSON y mismo origen. Salvo sesión de entrada y salud, las operaciones requieren una sesión válida. El inicio fija una cookie de sesión opaca, `HttpOnly`, `SameSite=Lax`, con alcance `/`, duración de 8 horas y `Secure` en HTTPS. El cierre la invalida y la elimina. La demo usa `pm-demo` y `dev-demo`; definir sus contraseñas en la configuración local.
- Roles JSON `PM` y `COLLABORATOR`. Identificadores de las cuentas semilla `pm-demo` y `dev-demo`. El servidor deriva el actor de la sesión y comprueba proyecto y permiso. Cada proyecto tiene un PM propietario y admite asignar al colaborador de demo. El colaborador ve los proyectos a los que pertenece, sus tareas y sus imputaciones.
- IDs como cadenas. Fechas de negocio como `AAAA-MM-DD` en `America/Lima`. Fechas planificadas y de trabajo dentro del rango del proyecto. La fecha de trabajo también debe ser igual o anterior al día actual. El servidor sella la aceptación y aprobación mediante su reloj, con un reloj inyectable para pruebas. El cutoff es una fecha calendario válida e incluye todo ese día.
- Moneda v1.0 `USD`. Importes base en centavos enteros y minutos enteros positivos. Los importes de salida de EVM se expresan en dólares. EVM devuelve valores como cadenas con dos decimales, punto decimal y redondeo al más cercano con empates alejándose de cero. Una razón indefinida se devuelve como JSON `null`; la interfaz muestra N/D.
- Una creación devuelve 201, una lectura o actualización devuelve 200 y el cierre de sesión devuelve 204 sin cuerpo. Las listas devuelven `{ "items": [...] }`. Las operaciones sobre una entidad devuelven su objeto actualizado.
- Cuerpo de error `{ "code": "...", "message": "..." }`. Usar 400 `VALIDATION_ERROR` para entradas inválidas, 401 `UNAUTHENTICATED` para sesión ausente o credenciales inválidas, 403 `FORBIDDEN` para actor sin permiso o sin acceso al proyecto, 404 `NOT_FOUND` para ID inexistente y 409 `CONFLICT` para estados incompatibles. Al activar con un BAC que difiere de la suma de tareas, devolver 409 `BASELINE_MISMATCH`.

## Formas de respuesta

| Objeto | Campos |
|---|---|
| `Session` | `userId, role` |
| `Project` | `id, name, currency, bacCents, startDate, endDate, baselineStatus`. Estado `draft` o `active`. |
| `Member` | `projectId, userId, hourlyRateCents` |
| `Task` | `id, projectId, title, assigneeId, budgetCents, plannedDate, status, acceptedDate`. Estado `pending`, `in_review` o `accepted`. Fecha nula hasta aceptación. |
| `TimeLog` | `id, taskId, authorId, workDate, minutes, hourlyRateCents, status, approvedDate`. Estado `pending`, `approved` o `rejected`. Fecha nula salvo aprobación. |
| `EvmCut` | `cutoff, currency, bac, pv, ev, ac, cv, sv, cpi, spi, eac`. `cpi`, `spi` y `eac` admiten `null`. |

## Rutas

| Método y ruta | Entrada | Resultado y permiso |
|---|---|---|
| `GET /api/health` | — | 200 con `{ "status": "ok" }` y acceso sin sesión. |
| `POST /api/session` | `username, password` | `Session` y cookie, 200. |
| `GET /api/session` | — | `Session`, 200. |
| `DELETE /api/session` | — | 204. |
| `GET /api/projects` | — | Lista de `Project` accesibles para el actor. |
| `POST /api/projects` | `name, currency, bacCents, startDate, endDate` | `Project` en borrador. PM. |
| `PATCH /api/projects/:id` | Uno o más campos de creación | `Project`. PM, solo borrador. Las tareas existentes deben seguir dentro del rango. |
| `GET /api/projects/:id/members` | — | Lista de `Member`. PM del proyecto. |
| `PUT /api/projects/:id/members/:userId` | `hourlyRateCents` | `Member`, 200. PM. Admite actualizar tarifa después de activar. |
| `GET /api/projects/:id/tasks` | — | Lista de `Task` visibles para el actor. |
| `POST /api/projects/:id/tasks` | `title, assigneeId, budgetCents, plannedDate` | `Task` pendiente. PM y línea base en borrador. |
| `PATCH /api/tasks/:id` | Uno o más campos de creación | `Task`. PM y línea base en borrador. |
| `POST /api/projects/:id/baseline/activate` | — | `Project` activo. PM. Requiere al menos una tarea y presupuestos de tareas que sumen el BAC. |
| `GET /api/projects/:id/time-logs` | — | Lista de `TimeLog` visibles para el actor. |
| `POST /api/tasks/:id/time-logs` | `workDate, minutes` | `TimeLog` pendiente con fecha y tarifa congeladas. Colaborador asignado. Requiere línea base activa y tarea sin aceptar. |
| `POST /api/time-logs/:id/decision` | `decision` con `approve` o `reject` | `TimeLog`. PM. El cierre de una tarea permite resolver imputaciones que ya estaban pendientes. |
| `POST /api/tasks/:id/submit` | — | `Task` en revisión. Colaborador asignado, con línea base activa. |
| `POST /api/tasks/:id/accept` | — | `Task` aceptada. PM, desde `in_review`. |
| `GET /api/projects/:id/evm?cutoff=AAAA-MM-DD` | `cutoff` requerido | `EvmCut`. PM, con línea base activa. |

**Transiciones.** Activar, enviar a revisión, aceptar o decidir una imputación con el mismo resultado devuelve el estado actual y conserva la fecha original. Aprobar tras rechazo, rechazar tras aprobación, enviar a revisión después de aceptar o aceptar antes de revisión produce 409. Aceptar una tarea y aprobar sus horas son operaciones independientes. Los controles de transición y sus escrituras se hacen de forma atómica.

**Primer corte del caso de referencia.** Respuesta esperada de `GET /api/projects/portal-demo/evm?cutoff=2026-11-08` con el [fixture](../../fixtures/evm-caso-referencia.json) cargado:

```json
{
  "cutoff": "2026-11-08", "currency": "USD", "bac": "10000.00",
  "pv": "4000.00", "ev": "3000.00", "ac": "3500.00",
  "cv": "-500.00", "sv": "-1000.00", "cpi": "0.86",
  "spi": "0.75", "eac": "11666.67"
}
```

## Acuerdo de integración local

- El Project Lead mantiene `src/server.ts`, `src/auth/`, el cableado de Express y los scripts raíz `dev`, `build`, `start` y `test`. Sirve `public/` y monta las rutas de sesión y el router de proyecto bajo `/api`. Expone el actor al router en `res.locals.actor` como `{ userId, role }`.
- Datos y EVM mantienen `src/projects/` y entregan `createProjectsRouter({ dbPath, today })` desde `src/projects/router.ts`. `today()` devuelve la fecha local del servidor y puede fijarse en pruebas. El router se monta bajo `/api`; sus rutas internas omiten ese prefijo.
- Datos entrega un comando de carga idempotente de la semilla sintética `portal-demo`. El Project Lead lo expone como `npm run seed:demo`. QA prueba el recorrido histórico con la semilla y las transiciones en un proyecto nuevo.
- UX mantiene `public/` y usa `fetch` de mismo origen. QA mantiene `tests/acceptance/`, `.github/workflows/ci.yml` y evidencia de aceptación. Las opciones de ejecución usan `PORT`, `DB_PATH`, `DEMO_PM_PASSWORD` y `DEMO_COLLAB_PASSWORD`. No se necesitan claves de terceros.
