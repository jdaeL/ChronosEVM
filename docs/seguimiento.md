# Acta, seguimiento y evidencias

Completar con acuerdos y registros reales del equipo. Identificar aparte los costos simulados y los datos sintéticos de la demostración.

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
| Sábado 12, 20:00 | 32 h / por recopilar | Primer flujo integrado / pruebas técnicas pasadas | La API entregada difirió de la línea base y Node 22.13.1 falló en Windows | Conciliar API y fijar Node 22.19.0 para el candidato | [Decisiones D-01 y D-03](#cortes-del-equipo) · [Aceptación](aceptacion.md) |
| Domingo 13, 19:00 | 48 h / pendiente | CA-01 a CA-06 y paquete de entrega / pendiente | | | |

| Registro | Fecha | Tarea o requisito | Cambio, riesgo o decisión | Impacto en alcance, horas o entrega | Responsable y estado | Evidencia |
|---|---|---|---|---|---|---|
| D-01 | 2026-12-12 | CE-03 a CE-06 | Se consolida la API implementada como v1.1. Cambian DTO, rutas de borrador, ventana de sesión y reintentos respecto de la propuesta de arranque. El cálculo EVM y CA-01 a CA-06 se conservan. | Actualiza el contrato para la interfaz y los consumidores | Integrado en el candidato | [Reglas de entrega](specs/api.md#reglas-de-la-versión-de-entrega) |
| D-02 | 2026-12-12 | CE-10 | La versión funcional incluye la Curva S después de probar el flujo obligatorio | Mejora opcional incluida en el candidato | Validación técnica en [aceptación](aceptacion.md) | [Captura](evidencias/curva-s.png) |
| D-03 | 2026-12-12 | CE-07, CA-06 | Node 22.13.1 aborta con SQLite en Windows. Se fija Node 22.19.0 y se agrega matriz CI de Linux y Windows con carga de semilla. | Establece el entorno reproducible de la versión | Verificado localmente para la instalación y la suite | [Versión y comandos](../README.md#ejecutar) |

## Aceptación y cierre

| Prueba | Estado | Evidencia y defecto si corresponde | Validó |
|---|---|---|---|
| CA-01 | Pasa en pruebas automatizadas; falta validación humana | [Matriz](aceptacion.md) | |
| CA-02 | Pasa en pruebas automatizadas; falta validación humana | [Matriz](aceptacion.md) | |
| CA-03 | Pasa en pruebas automatizadas; falta validación humana | [Matriz](aceptacion.md) | |
| CA-04 | Pasa en pruebas automatizadas; falta validación humana | [Matriz](aceptacion.md) | |
| CA-05 | Pasa en pruebas automatizadas; falta validación humana | [Matriz](aceptacion.md) | |
| CA-06 | Copia limpia, dos sesiones y reinicio verificados técnicamente; falta conformidad humana | [Matriz](aceptacion.md) | |

- Versión o commit de entrega:
- Enlaces a CI, ejecución y artículo:
- Entregables aceptados y pendientes:
- Lección aprendida:
- Fecha y participantes que validaron el cierre:

## Evidencia individual P6–P8

| Persona | Responsabilidad propia | Entregable y resultado verificable | Técnica, desviación o decisión que explicará | Evidencia para sustentar |
|---|---|---|---|---|
| Joel Isaias Condori Leon | Datos y EVM (CE-03 a CE-05): validación del motor y de las reglas de negocio, y pruebas del cálculo | Prueba nueva del motor que confirma que las imputaciones pendientes y rechazadas no suman al AC (7/7 pruebas del motor pasan). Validación manual de CA-01 a CA-05 en Codespaces con sesiones separadas de PM y colaborador | Por qué el AC solo cuenta horas aprobadas con fecha de trabajo y de aprobación dentro del corte, y por qué el cálculo usa centavos enteros y BigInt (EAC 11,666.67 y no 11,627.91, porque el CPI no se redondea antes de dividir) | [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2), [capturas](evidencias/joel/) y columna Validó de [aceptacion.md](aceptacion.md) |
| | | | | |
| | | | | |
| | | | | |
| | | | | |