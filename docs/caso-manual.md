# Caso sintético y cálculo manual

Datos: [fixtures/evm-caso-referencia.json](../fixtures/evm-caso-referencia.json). Son **sintéticos**.

## Perfil y flujo actual

Consultora de software pequeña. El avance se lleva en un tablero de tareas y el control de costos en una hoja de cálculo que se actualiza a mano. La necesidad de mercado es una hipótesis pendiente de validar con usuarios.

## Datos del caso

Proyecto *Portal de comercio electrónico*, BAC USD 10,000, noviembre de 2026, tarifa USD 100/h.

| Tarea | Presupuesto | Planificada | Aceptada |
|---|---:|---|---|
| T1 Catálogo | 3,000 | 8 nov | 8 nov |
| T2 Carrito | 1,000 | 8 nov | 9 nov |
| T3 Pagos y despliegue | 6,000 | 22 nov | — |

| Imputación | Tarea | Tiempo | Fecha de trabajo | Estado |
|---|---|---:|---|---|
| H1 | T1 | 35 h | 7 nov | aprobada el 8 nov |
| H2 | T2 | 2 h | 7 nov | pendiente |

La semilla agrega una imputación rechazada de 3 h para mostrar que aporta cero.

## Cálculo

| Indicador | Fórmula | Corte 8 nov | Corte 9 nov |
|---|---|---|---|
| PV | presupuestos con fecha planificada hasta el corte | 3,000 + 1,000 = **4,000** | **4,000** |
| EV | presupuestos aceptados hasta el corte (0/100) | **3,000** | 3,000 + 1,000 = **4,000** |
| AC | horas aprobadas × tarifa congelada | 35 × 100 = **3,500** | **3,500** |
| CV | EV − AC | **−500** | **500** |
| SV | EV − PV | **−1,000** | **0** |
| CPI | EV / AC | 3,000 / 3,500 = **0.86** | 4,000 / 3,500 = **1.14** |
| SPI | EV / PV | 3,000 / 4,000 = **0.75** | 4,000 / 4,000 = **1.00** |
| EAC | BAC × AC / EV | **11,666.67** | **8,750.00** |

## Dos puntos para la discusión

- **Redondeo.** Si se divide BAC entre el CPI ya redondeado (10,000 / 0.86) sale 11,627.91, la cifra que aparece en la propuesta ampliada. La especificación usa la precisión intermedia: 11,666.67.
- **Costo pendiente.** El CPI de 1.14 del día 9 es optimista: T2 ya aporta EV, pero sus 2 h siguen sin aprobar. Si se aprueban el día 10, AC pasa a 3,700, CPI a 1.08 y EAC a 9,250.

## Comparación con la conciliación manual

| Aspecto | Hoja de cálculo | ChronosEVM |
|---|---|---|
| Filtrar horas aprobadas por fecha | manual | automático |
| Conservar la tarifa vigente al registrar | requiere disciplina | la base de datos la congela |
| Repetir un corte pasado | requiere copias de la hoja | se recalcula desde eventos fechados |
| Coincidencia de resultados | referencia | 16 de 16 cifras (pruebas automatizadas) |
| Tiempo por corte | **[COMPLETAR: cronometrar]** | **[COMPLETAR: cronometrar]** |

Para medir el tiempo: la misma persona calcula el corte del 8 nov a mano y con la app, partiendo de los mismos datos, y se anotan minutos y errores.
