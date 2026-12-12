# Contrato de integración del MVP · propuesta v0.1

Revisar y aprobar con Datos, UX y QA antes de repartir implementaciones. La [especificación](mvp.md) define el comportamiento de negocio. Los nombres de campos de esta página forman la propuesta inicial para comunicar ambas capas.

## Convenciones

- JSON bajo `/api`. IDs opacos como cadenas. Fechas de negocio `AAAA-MM-DD` en hora de Lima.
- BAC, presupuestos y tarifas se envían en centavos enteros. El tiempo se envía en minutos enteros. Las métricas con formato final se envían como cadenas con dos decimales. Las indefinidas se envían como `null` y la interfaz muestra N/D.
- El servidor obtiene usuario y rol de la sesión. Comprueba permiso y pertenencia al proyecto en cada operación. La cuenta de demo del PM y la del colaborador permiten validar ambas perspectivas.
- Errores con `{ "code": "...", "message": "..." }`. Usar 400 para entradas inválidas, 401 sin sesión, 403 sin permiso, 404 para identificador inexistente y 409 para transición incompatible con el estado actual.

## Operaciones iniciales

| Método y ruta | Datos principales | Resultado |
|---|---|---|
| `POST /api/session` y `DELETE /api/session` | Inicio con credenciales de demo | Abre o cierra la sesión. El inicio devuelve `userId` y `role`. |
| `GET /api/projects` | Sesión | Lista proyectos accesibles, cada uno con su ID, nombre y estado de línea base. |
| `POST /api/projects` | `name, currency, bacCents, startDate, endDate` | Proyecto en borrador. |
| `PUT /api/projects/:id/members/:userId` | `hourlyRateCents` | Asigna al colaborador existente o actualiza su tarifa. Conserva la tarifa congelada de cada imputación anterior. |
| `POST /api/projects/:id/tasks` | `title, assigneeId, budgetCents, plannedDate` | Tarea pendiente en el borrador. |
| `GET /api/projects/:id/tasks` | Sesión | Tareas y estado visibles para el actor. |
| `POST /api/projects/:id/baseline/activate` | ID de proyecto | Valida el BAC y fija la línea base. |
| `POST /api/tasks/:id/time-logs` | `workDate, minutes` | Imputación pendiente con tarifa congelada. |
| `GET /api/projects/:id/time-logs` | Sesión | Imputaciones que el usuario puede consultar, con estado y fecha de aprobación. |
| `POST /api/time-logs/:id/decision` | `decision` con `approve` o `reject` | Imputación resuelta por el PM. |
| `POST /api/tasks/:id/submit` | ID de tarea | Tarea en revisión solicitada por su colaborador. |
| `POST /api/tasks/:id/accept` | ID de tarea | Tarea aceptada por el PM. Repetir la aceptación devuelve la misma fecha. |
| `GET /api/projects/:id/evm?cutoff=AAAA-MM-DD` | Fecha de corte | `cutoff, currency, bac, pv, ev, ac, cv, sv, cpi, spi, eac`. |

**Punto de revisión:** acordar el mecanismo de sesión y el cuerpo final de las respuestas antes de generar el código de interfaz. Cambios posteriores requieren revisar la especificación y las pruebas afectadas en el mismo PR.
