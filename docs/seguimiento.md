# Acta, seguimiento y evidencias

**Actualización del 13 de diciembre de 2026, hora de Lima.** Los estados técnicos de esta página se apoyan en el repositorio, CI y la repetición local de la demo. Las horas registradas por el equipo y la conformidad humana siguen por recopilar.

## Acta de arranque · línea base v1.0

- **Fecha de emisión:** viernes 11 de diciembre de 2026. Sustentación el lunes 14. Horas en Lima. La hora oficial de entrega aún debe anotarse. Si el plazo oficial es anterior, prevalece.
- **Alcance:** ejecutar CA-01 a CA-06 de la [especificación](specs/mvp.md). Flujo obligatorio de dos roles con persistencia, línea base, imputaciones, decisiones, indicadores por fecha y demo reproducible. La Curva S queda como mejora opcional después de la aceptación. Temporizador, exportaciones, cliente, multimoneda e integraciones externas se postergan.
- **Stack de la entrega:** Node.js 22.19.0, TypeScript, Express y SQLite con `better-sqlite3`. Una sola aplicación sirve la API y la interfaz web. GitHub Actions comprueba Linux y Windows. Codespaces es la opción remota de demo.
- **Línea base técnica de arranque:** API v1.0 y [caso EVM](../fixtures/evm-caso-referencia.json). El [contrato vigente v1.1](specs/api.md) refleja las decisiones de integración registradas abajo. El Project Lead resuelve con los frentes afectados cualquier cambio de alcance, contrato o fecha.
- **Plan inicial:** 48 horas-persona y **USD 932** de costo académico simulado. **Gasto efectivo previsto: USD 0.** Las horas son estimaciones iniciales para empezar. Cada integrante comunica su disponibilidad y el Project Lead registra ajustes con fecha y motivo.
- **Registro real:** cada integrante reporta tiempo, enlace al entregable y revisión. Los datos de la consultora y la aceptación académica se documentan como simulación. La validación externa de mercado queda pendiente.

| Frente | Responsable operativo | Revisor | Horas plan | Tarifa simulada | Costo base |
|---|---|---|---:|---:|---:|
| Project Lead y base técnica | Integrante que ya ejerce el rol | QA | 10 | USD 20/h | USD 200 |
| Producto y artículo | Rommel Abraham Chambi Velazquez | Project Lead | 8 | USD 18/h | USD 144 |
| Datos y EVM | Joel Isaias Condori Leon | QA | 12 | USD 22/h | USD 264 |
| UX e integración | Max Junior Soncco Mamani | Datos y EVM | 10 | USD 18/h | USD 180 |
| QA y entrega | Peter Sebastian Zuñiga Villacorta | UX e integración | 8 | USD 18/h | USD 144 |

Si el Project Lead coincide con uno de los cuatro responsables nominales, Joe Daniel Flores Choquehuanca asume ese frente. Este documento fija la base de trabajo. La asistencia y las conformidades se registran cuando los integrantes respondan.

| Hito interno | Hora límite | Resultado verificable |
|---|---|---|
| Inicio de trabajo paralelo | Al compartir el acta | Cada persona indica frente, rama y disponibilidad. Se abren los PR en borrador cuando hay entregables para revisar. |
| Primer corte | Sábado 12, 20:00 | Integración del flujo principal o matriz de bloqueos, caso EVM reproducido y plan-real registrado. Referencia: 32 h-persona acumuladas planificadas. |
| Aceptación del MVP | Domingo 13, 16:00 | Revisar CA-01 a CA-06 y fijar el commit candidato. QA y Producto registran el resultado. |
| Segundo corte y ensayo | Domingo 13, 19:00 | Integración cerrada, artículo y defensa listos, acta de cierre y copia local probada. Referencia: 48 h-persona acumuladas planificadas. |

Desglose de esfuerzo por corte y órdenes de trabajo en [tareas paralelas](tareas-paralelas.md).

## Cortes del equipo

| Corte | Horas acumuladas plan / real | Entregables previstos / aceptados | Desviación y causa | Decisión, responsable y plazo | Evidencia |
|---|---|---|---|---|---|
| Sábado 12, 20:00 | 32 h / sin registro consolidado | Primer flujo integrado / flujo y pruebas disponibles en la rama | La API implementada difirió de la línea base. Node 22.13.1 falló al abrir SQLite en Windows. | Conciliar la API como v1.1 y fijar Node 22.19.0. El PR se integró a las 23:00 de Lima. | [Aceptación](aceptacion.md) · [PR #1](https://github.com/jdaeL/ChronosEVM/pull/1) |
| Domingo 13, 19:00 (meta) | 48 h / sin registro consolidado | CA-01 a CA-06 y paquete de entrega / verificación técnica realizada en `main` | El producto está integrado. Joel verificó CA-01 a CA-05. CA-06 queda pendiente de conformidad humana. | Exponer la versión de `main` con el PR #2 incorporado. QA registra CA-06. Cada integrante aporta sus horas y evidencia. | [CI de main](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349) · [Aceptación](aceptacion.md) |

| Registro | Fecha | Tarea o requisito | Cambio, riesgo o decisión | Impacto en alcance, horas o entrega | Responsable y estado | Evidencia |
|---|---|---|---|---|---|---|
| D-01 | 2026-12-12 | CE-03 a CE-06 | Se consolida la API implementada como v1.1. Cambian DTO, rutas de borrador, ventana de sesión y reintentos respecto de la propuesta de arranque. El cálculo EVM y CA-01 a CA-06 se conservan. | Actualiza el contrato para la interfaz y los consumidores | Integrado en el candidato | [Reglas de entrega](specs/api.md#reglas-de-la-versión-de-entrega) |
| D-02 | 2026-12-12 | CE-10 | La versión funcional incluye la Curva S después de probar el flujo obligatorio | Mejora opcional incluida en el candidato | Validación técnica en [aceptación](aceptacion.md) | [Captura](evidencias/curva-s.png) |
| D-03 | 2026-12-12 | CE-07, CA-06 | Node 22.13.1 aborta con SQLite en Windows. Se fija Node 22.19.0 y se agrega matriz CI de Linux y Windows con carga de semilla. | Establece el entorno reproducible de la versión | Verificado localmente para la instalación y la suite | [Versión y comandos](../README.md#ejecutar) |
| D-04 | 2026-12-12 | CE-07, CA-06 | El runner `windows-latest` falló en la instalación nativa de SQLite. Se usó `windows-2022` con Visual Studio 2022, compatible con la herramienta de compilación de Node 22.19.0. | Se conserva la cobertura de CI en Linux y Windows | Ambas plataformas pasaron después del ajuste | [CI fallido](https://github.com/jdaeL/ChronosEVM/actions/runs/49063530963) · [CI corregido](https://github.com/jdaeL/ChronosEVM/actions/runs/49063755896) |

## Aceptación y cierre

| Prueba | Estado | Evidencia y defecto si corresponde | Validó |
|---|---|---|---|
| CA-01 | Verificado técnica y manualmente | [Matriz y capturas](aceptacion.md#validación-manual-de-joel-condori-datos-y-evm) | Joel Condori, 2026-12-13 |
| CA-02 | Verificado técnica y manualmente | [Matriz y capturas](aceptacion.md#validación-manual-de-joel-condori-datos-y-evm) | Joel Condori, 2026-12-13 |
| CA-03 | Verificado técnica y manualmente | [Matriz y capturas](aceptacion.md#validación-manual-de-joel-condori-datos-y-evm) | Joel Condori, 2026-12-13 |
| CA-04 | Verificado técnica y manualmente | [Matriz y capturas](aceptacion.md#validación-manual-de-joel-condori-datos-y-evm) | Joel Condori, 2026-12-13 |
| CA-05 | Verificado técnica y manualmente | [Matriz y capturas](aceptacion.md#validación-manual-de-joel-condori-datos-y-evm) | Joel Condori, 2026-12-13 |
| CA-06 | Copia limpia, dos sesiones y reinicio verificados técnicamente; falta conformidad humana | [Matriz](aceptacion.md) | |

- **Demo de referencia:** MVP de `296f225` con la evidencia y la prueba adicional del [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2). Código de aplicación sin cambios en ese PR.
- **Verificación:** instalación, tipos, 16 pruebas, compilación y semilla con Node 22.19.0. En Edge se comprobó el flujo PM/colaborador, los indicadores del caso y la persistencia después de reiniciar. [CI del PR #2](https://github.com/jdaeL/ChronosEVM/pull/2/checks) · [Matriz CA-01 a CA-06](aceptacion.md)
- **Entregables:** MVP publicado en `main`, [cálculo manual](caso-manual.md) y [artículo IEEE actualizado](entregables/02_Articulo_IEEE_ChronosEVM.docx). Joel documentó CA-01 a CA-05. La confirmación humana de CA-06 queda pendiente.
- **Lección aprendida:** fijar el runtime y probar la instalación en las plataformas de entrega detecta incompatibilidades de las dependencias nativas antes de la demo.
- **Fecha y participantes de la conformidad:** por registrar tras el recorrido humano.

## Evidencia individual P6–P8

| Persona | Responsabilidad propia | Entregable y resultado verificable | Técnica, desviación o decisión que explicará | Evidencia para sustentar |
|---|---|---|---|---|
| Project Lead | Seguimiento e integración | Acta, PR y decisiones de integración disponibles | Conciliación de la API y del entorno | Confirmar identidad del responsable y enlazar la decisión propia |
| Producto y artículo | Caso y resultados | Cálculo manual y borrador IEEE disponibles | Alcance de la evidencia del caso sintético | Confirmar aporte individual y resultado |
| Joel Isaias Condori Leon (Datos y EVM) | Contraste del cálculo EVM y pruebas del motor | Prueba nueva de AC con imputaciones pendientes y rechazadas ([PR #2](https://github.com/jdaeL/ChronosEVM/pull/2)). Validación manual de CA-01 a CA-05 con capturas | Por qué el AC solo cuenta horas aprobadas dentro del corte, y por qué EAC = BAC ÷ CPI completo da 11,666.67 y no 11,627.91 | [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2), [capturas](evidencias/Joel/) y columna Validó de [aceptacion.md](aceptacion.md) |
| Max Junior Soncco Mamani (UX e integración) | Trazabilidad de requisitos y revisión del recorrido por los dos roles | [Mapa de requisitos y guion](mapa-requisitos-y-guion.md). CA-01 a CA-03 recorridos a mano, CA-04 a CA-06 comprobados en parte y siete hallazgos registrados | Separación de aprobación de horas y aceptación de tareas. Cambio de alcance del frente: 10 h en el acta, 5 h en el plan actualizado y 4.75 a 5.75 h reales aproximadas | [Mapa y esfuerzo](mapa-requisitos-y-guion.md#5-esfuerzo-del-frente-plan-y-real) · [Capturas](evidencias/Max/) |
| QA y entrega | Pruebas y reproducibilidad | CI y matriz disponibles | Versión de Node, runner Windows o persistencia | Confirmar aporte individual y registrar la conformidad si corresponde |

## Datos que debe confirmar el equipo

| Pedir a | Dato mínimo | Uso |
|---|---|---|
| Los cinco integrantes | Nombre, frente real, horas acumuladas hasta el sábado a las 20:00 y hasta el cierre del domingo | Completar plan-real. Si no hay registro, indicar «sin registro». |
| Los cinco integrantes | Un aporte propio con enlace, una decisión o revisión que puedan defender y el resultado observado | Completar P6–P8 y asignar los tramos de la presentación. |
| QA o Producto, con una persona distinta del autor | Nombre, fecha, entorno y resultado de CA-06 en la laptop del ensayo | Registrar aceptación humana. |
| Project Lead | Hora oficial, duración y canal de entrega. Confirmar la laptop y quién operará la demo. | Cerrar logística del ensayo y sustentación. |

Formato para recopilar respuestas: **Nombre / frente / horas sábado / horas domingo / evidencia / decisión o revisión / resultado**.
