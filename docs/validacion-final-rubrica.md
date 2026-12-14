# ChronosEVM — Validación previa a la presentación

> Revisión previa al cierre. La versión vigente, los seis entregables y la autoevaluación se encuentran en [Inventario y autoevaluación final](entregables-y-autoevaluacion.md).

**Alcance de la revisión:** código del MVP `296f225` y revisión `7233698` del PR #2, expediente de cierre del PR #3, artículo PDF y paquete de ensayo. La sustentación está prevista para el 14 de diciembre de 2026. Esta revisión aplica los niveles de la rúbrica del curso y deja las confirmaciones humanas en manos del equipo.

## 1. Verificaciones efectuadas

- **Producto integrado.** GitHub confirma el merge por el PR #1. El CI de ese commit terminó con éxito en Linux y Windows Server 2022. En copia limpia, Node 22.19.0 ejecutó **16 de 16** pruebas después de agregar la prueba de AC de Joel. [PR #1](https://github.com/jdaeL/ChronosEVM/pull/1) · [CI del merge](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349)
- **Flujo reproducido.** El recorrido automatizado en Edge usó una base descartable y dos sesiones. Comprobó el rechazo de un BAC descuadrado, registro y aprobación de horas, aceptación de la tarea, los ocho indicadores del corte, Curva S y persistencia tras reiniciar.
- **Cifras consistentes.** Excel recalculó las **48 h-persona**, **USD 932**, **26 h laborables**, **1 h de margen** y los **siete riesgos**. El artículo, el fixture y el cálculo manual coinciden en las proyecciones EAC de los cortes del **8 de noviembre (USD 11.666,67)** y del **9 de noviembre (USD 8.750,00)**.
- **Artículo completo para revisión.** El PDF de tres páginas incluye EDT, dos rutas críticas, matriz de riesgos, método, resultados, discusión y referencias. El apartado de seguimiento mantiene las horas reales como «sin registro».

## 2. Rúbrica, criterio por criterio

### Componente grupal · **6,50 de 8**

| Criterio | Nivel y puntaje | Evidencia disponible | Confirmación o límite |
|---|---|---|---|
| **P1 · Caso, valor y viabilidad** | Logrado · **1,50/2** | Problema, usuario objetivo, propuesta de valor y cálculo EVM reproducible en un caso sintético. Véase `docs/caso-manual.md` y el Excel del cálculo manual. | Rommel y Joel confirman el alcance de la afirmación en la defensa. El caso prueba viabilidad técnica. La validación externa y el ahorro de tiempo quedan sin medición. |
| **P2 · Planificación** | Destacado · **2,00/2** | Acta, EDT de cinco paquetes, 13 actividades, precedencias, responsables, presupuesto, dos rutas críticas y siete riesgos. Los totales del Excel y el artículo coinciden. | Joe confirma el alcance que se defenderá, el reparto final y la hora oficial. Las horas y el costo se exponen como estimaciones. |
| **P3 · Ejecución y control** | Logrado · **0,75/1** | Historial, dos cortes documentados y cambios con resultado comprobable. La API pasó a v1.1 y la corrección del entorno de Windows terminó con CI en verde. | Joe y los cinco confirman qué horas reales están respaldadas. Los faltantes quedan «sin registro» y el seguimiento se explica con hitos, cambios y resultados observados. |
| **P4 · Propuesta de artículo** | Logrado · **1,50/2** | El PDF incorpora problema, método, EDT, CPM, riesgos, resultados EVM, discusión y referencias. El texto identifica las limitaciones de gestión. | Joe y Rommel aprueban el PDF que circulará. Si entra evidencia humana o de esfuerzo, actualizar el texto y volver a cotejarlo con el guion. |
| **P5 · Producto y cierre** | Logrado · **0,75/1** | MVP integrado y reproducible. Pasan 16 pruebas, semilla y demo automatizada. Joel documentó CA-01 a CA-05. Criterios enlazados a pruebas y commit. | Peter o una persona distinta del autor repite el flujo y registra nombre, fecha, entorno y resultado de **CA-06** en `docs/aceptacion.md`. |

### Componente individual · 12 puntos por persona

| Criterio | Evidencia disponible | Qué valida el equipo |
|---|---|---|
| **P6 · Contribución personal (4)** | El historial identifica planificación e integración asociadas a Joe y la implementación en `mvp-funcional` asociada a Rommel. Joel enlazó su prueba de AC y la verificación manual de CA-01 a CA-05. Los frentes de Max y Peter están asignados en el plan y en el guion. | Cada integrante identifica su propio entregable, revisión o prueba, aporta un enlace y describe el resultado. El reparto de trabajo identifica responsables del cierre. |
| **P7 · Dominio y aplicación (4)** | El guion asigna una técnica y una pregunta a cada persona. | Antes de cerrar las diapositivas, cada uno explica en 30–45 segundos qué aplicó, por qué y qué resultado observó. La nota requiere observar su explicación. |
| **P8 · Sustentación personal (4)** | El guion tiene cinco turnos y 10 minutos propuestos. Cada turno apunta a una evidencia. | Confirmar que cada persona acepta su tramo y puede abrir su evidencia. La claridad, manejo del tiempo y respuestas se observan en el ensayo y la defensa. |

La puntuación grupal es orientativa. Los criterios individuales se evalúan con evidencia y desempeño de cada persona.

## 3. Aceptación técnica y registro humano

| CA | Resultado técnico verificado | Qué debe registrar quien haga la aceptación |
|---|---|---|
| CA-01 | Se rechaza el BAC descuadrado y se fija la línea base válida. | Resultado y evidencia de configuración y activación. |
| CA-02 | AC suma horas aprobadas. Las pruebas cubren permisos y tarifa congelada. | Resultado de probar la imputación pendiente, su aprobación y el costo resultante. |
| CA-03 | Aprobar cambia AC y aceptar cambia EV. Repetir la aceptación conserva el registro. | Resultado de las dos acciones y del reintento. |
| CA-04 | Coinciden los cortes del 8 y 9. El corte anterior permanece estable. | Cifras observadas y enlace al cálculo de referencia. |
| CA-05 | La suite confirma N/D para indicadores indefinidos. | Resultado al revisar un corte con denominador cero. |
| CA-06 | La suite, Edge y CI verifican instalación, dos sesiones y persistencia. | Copia limpia en la laptop del ensayo, reinicio y resultado firmado. |

Usar la [matriz de aceptación](aceptacion.md). Si un criterio falla, anotar el comportamiento observado y repetirlo después de la corrección.

## 4. Confirmaciones antes del PPTX y PDF grupal

| Responsable | Confirmación requerida | Evidencia o respuesta |
|---|---|---|
| **Joe** | Confirmar horario, duración, laptop y quién conduce la demo. Validar los datos disponibles del plan-real. | Hora y duración oficiales, nombre del operador, enlace al acta o estado «sin registro». |
| **Rommel** | Confirmar el PDF base y su tramo de implementación. | Un commit propio, un criterio relacionado y una frase sobre el resultado. |
| **Joel** | Reproducir el corte del 8 y explicar el EAC. | Captura o revisión del cálculo, con resultado de USD 11.666,67. |
| **Max** | Confirmar el guion de los dos roles y el respaldo de la demo. | Secuencia de pantallas o grabación de su recorrido y ruta a las capturas. |
| **Peter** | Coordinar la aceptación independiente y el arranque limpio. | Nombre, fecha, entorno y resultado de CA-06 en la matriz. |
| **Los cinco** | Confirmar turno, aporte verificable y pregunta que pueden responder. | Una línea por persona con evidencia y resultado. Adjuntar horas reales si existe registro. |

**Formato de respuesta del equipo:** Nombre · turno confirmado · aporte o revisión · enlace · resultado que puedo defender · horas reales por corte o «sin registro».

**Decisión del paso 2:** verificación técnica completada con la evidencia disponible. Para dar por cerrado el paso antes de consolidar la presentación, registrar la conformidad de CA-06, confirmar los cinco turnos con su evidencia y definir la logística de exposición. Los límites de validación de mercado y esfuerzo se conservan explícitos en el artículo y en la defensa.
