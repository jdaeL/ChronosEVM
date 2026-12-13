# Contrato API del MVP · v1.1

Contrato vigente para integrar el MVP. Consolida la línea base de arranque v1.0 y las operaciones de la rama funcional. La [especificación](mvp.md) mantiene los criterios CA-01 a CA-06 y el [acta](../seguimiento.md) registra la conciliación.

## Convenciones

- JSON bajo `/api`. IDs opacos como cadenas. Fechas de negocio `AAAA-MM-DD` en hora de Lima.
- BAC, presupuestos y tarifas en centavos enteros. Tiempo en minutos enteros. Las métricas EVM van como cadenas con dos decimales. Las indefinidas van como `null` y la interfaz muestra N/D.
- Los roles JSON son `pm` y `collaborator`. Las listas se devuelven como arreglos JSON directos. Cada proyecto usa un código de tres letras para su única moneda, con USD en la demostración.
- Sesión por cookie `chronos_session` (`HttpOnly`, `SameSite=Strict`, 12 h). El servidor obtiene usuario y rol de la sesión y comprueba permiso y pertenencia en cada operación.
- Errores `{ "code": "...", "message": "..." }`: 400 entrada inválida, 401 sin sesión, 403 sin permiso, 404 identificador inexistente, 409 transición incompatible con el estado, 429 demasiados intentos de inicio de sesión (cinco fallos bloquean el usuario 15 minutos).

## Operaciones

| Método y ruta | Rol | Cuerpo | Respuesta |
|---|---|---|---|
| `POST /api/session` | — | `username, password` | `{ userId, role, name }` y cookie |
| `GET /api/session` | ambos | | `{ userId, role, name }` |
| `DELETE /api/session` | ambos | | 204 |
| `GET /api/users` | PM | | `[{ userId, name }]` colaboradores |
| `GET /api/projects` | ambos | | `[Proyecto]` accesibles |
| `POST /api/projects` | PM | `name, currency, bacCents, startDate, endDate` | 201 `Proyecto` en borrador |
| `GET /api/projects/:id` | ambos | | `Proyecto` + `members: [{ userId, name, hourlyRateCents }]` (el colaborador solo se ve a sí mismo) |
| `PUT /api/projects/:id/members/:userId` | PM | `hourlyRateCents` | `{ userId, hourlyRateCents }` |
| `GET /api/projects/:id/tasks` | ambos | | `[Tarea]` (el colaborador solo las suyas) |
| `POST /api/projects/:id/tasks` | PM | `title, assigneeId, budgetCents, plannedDate` | 201 `Tarea` |
| `DELETE /api/tasks/:id` | PM | | 204, solo en borrador |
| `POST /api/projects/:id/baseline/activate` | PM | | `Proyecto`; 409 `BASELINE_MISMATCH` si las tareas no suman el BAC |
| `POST /api/tasks/:id/time-logs` | colaborador asignado | `workDate, minutes` | 201 `Imputación` |
| `GET /api/projects/:id/time-logs` | ambos | | `[Imputación]` (el colaborador solo las suyas) |
| `POST /api/time-logs/:id/decision` | PM | `decision`: `approve` \| `reject` | `Imputación` |
| `POST /api/tasks/:id/submit` | colaborador asignado | | `Tarea` en revisión |
| `POST /api/tasks/:id/accept` | PM | | `Tarea` aceptada; repetir devuelve la misma fecha |
| `GET /api/projects/:id/evm?cutoff=` | PM | | `Corte` |
| `GET /api/projects/:id/evm/series?cutoff=` | PM | | `[Corte]` por cada fecha con cambios hasta el corte (Curva S) |

## Respuestas de referencia

```json
{ "id": "portal-demo", "name": "Portal de comercio electrónico", "currency": "USD",
  "bacCents": 1000000, "startDate": "2026-11-01", "endDate": "2026-11-30", "baselineActive": true }
```

```json
{ "id": "t1", "projectId": "portal-demo", "title": "Catálogo de productos",
  "assigneeId": "u-dev", "assigneeName": "Colaborador Demo", "budgetCents": 300000,
  "plannedDate": "2026-11-08", "status": "aceptada", "acceptedDate": "2026-11-08" }
```

```json
{ "id": "h1", "taskId": "t1", "taskTitle": "Catálogo de productos", "authorId": "u-dev",
  "authorName": "Colaborador Demo", "workDate": "2026-11-07", "minutes": 2100,
  "hourlyRateCents": 10000, "status": "approved", "approvedDate": "2026-11-08" }
```

```json
{ "cutoff": "2026-11-08", "currency": "USD", "bac": "10000.00", "pv": "4000.00", "ev": "3000.00",
  "ac": "3500.00", "cv": "-500.00", "sv": "-1000.00", "cpi": "0.86", "spi": "0.75", "eac": "11666.67" }
```

## Reglas de la versión de entrega

1. Se puede quitar una tarea mientras el proyecto está en borrador (para corregir errores antes de activar).
2. Solo se imputa y se envía a revisión con la línea base activa.
3. Una tarea aceptada ya no admite imputaciones nuevas. Las pendientes se pueden aprobar o rechazar.
4. La fecha de trabajo no puede ser futura. Puede caer fuera de las fechas del proyecto (trabajo atrasado).
5. Una imputación admite hasta 60,000 minutos, porque el caso de referencia registra 35 h en una sola.
6. Repetir `submit`, o decidir dos veces una imputación, devuelve 409.
7. La tarifa se puede cambiar en cualquier momento y solo afecta a imputaciones nuevas.
8. Los indicadores los consulta únicamente el PM.
9. Repetir la aceptación devuelve la tarea y su fecha original. Repetir la activación de una línea base activa devuelve 409.
10. Los cambios en un borrador se limitan a agregar y eliminar tareas y gestionar las tarifas. Si el proyecto se creó con datos base incorrectos, se puede crear uno nuevo antes de la demo. La interfaz consume estas rutas directamente.

La demo usa `pm` y `colaborador`. Los comandos y las variables del entorno están en el [README](../../README.md). La prueba de interfaz usa el entorno local o un puerto privado de Codespaces.
