# Acta, seguimiento y evidencias

Completar con acuerdos y registros reales del equipo. Identificar aparte los costos simulados y los datos sintéticos de la demostración.

## Acta de arranque · línea base v1.0

- **Fecha de emisión:** viernes 11 de diciembre de 2026. Sustentación el lunes 14. Horas en Lima. La hora oficial de entrega aún debe anotarse. Si el plazo oficial es anterior, prevalece.
- **Alcance:** ejecutar CA-01 a CA-06 de la [especificación](specs/mvp.md). Flujo obligatorio de dos roles con persistencia, línea base, imputaciones, decisiones, indicadores por fecha y demo reproducible. La Curva S queda como mejora opcional después de la aceptación. Temporizador, exportaciones, cliente, multimoneda e integraciones externas se postergan.
- **Stack:** Node.js 22, TypeScript para el servidor, Express y SQLite con `node:sqlite`. HTML, CSS y JavaScript modular en el navegador, servidos desde la misma aplicación. GitHub Actions verificará instalación, compilación y pruebas. Demo local verificada y Codespaces como opción remota si está disponible.
- **Línea base técnica:** [contrato API v1.0](specs/api.md) y [caso EVM](../fixtures/evm-caso-referencia.json). Los cambios de alcance, contrato o fecha se registran en este documento y el Project Lead los resuelve con los frentes afectados. Un cambio puede desplazar trabajo opcional si la capacidad se mantiene.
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
| Sábado 12, 20:00 | 32 h / pendiente | Primer flujo integrado / pendiente | | | |
| Domingo 13, 19:00 | 48 h / pendiente | CA-01 a CA-06 y paquete de entrega / pendiente | | | |

| Registro | Fecha | Tarea o requisito | Cambio, riesgo o decisión | Impacto en alcance, horas o entrega | Responsable y estado | Evidencia |
|---|---|---|---|---|---|---|
| | | | | | | |

## Aceptación y cierre

| Prueba | Estado | Evidencia y defecto si corresponde | Validó |
|---|---|---|---|
| CA-01 | Pendiente | | |
| CA-02 | Pendiente | | |
| CA-03 | Pendiente | | |
| CA-04 | Pendiente | | |
| CA-05 | Pendiente | | |
| CA-06 | Pendiente | | |

- Versión o commit de entrega:
- Enlaces a CI, ejecución y artículo:
- Entregables aceptados y pendientes:
- Lección aprendida:
- Fecha y participantes que validaron el cierre:

## Evidencia individual P6–P8

| Persona | Responsabilidad propia | Entregable y resultado verificable | Técnica, desviación o decisión que explicará | Evidencia para sustentar |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
