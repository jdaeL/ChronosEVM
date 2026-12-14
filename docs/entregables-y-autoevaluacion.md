# ChronosEVM — Entregables y autoevaluación

**Sustentación del 14 de diciembre de 2026 · Referencia técnica del MVP:** `ed48cab`

Las rutas de este informe son relativas al repositorio. El código y las pruebas de la versión de entrega están en `main`. El artículo, la presentación y los Excel se reúnen en `docs/entregables/`. [PR del MVP](https://github.com/jdaeL/ChronosEVM/pull/1) · [Evidencia y validación de Joel](https://github.com/jdaeL/ChronosEVM/pull/2) · [CI de entrega](https://github.com/jdaeL/ChronosEVM/actions/runs/49184948164)

## 1. Productos entregables

| Producto | Ubicación | Formato para la entrega o el ensayo | Estado y complemento |
|---|---|---|---|
| **Artículo IEEE** | `docs/entregables/02_Articulo_IEEE_ChronosEVM.docx` y `02_Articulo_IEEE_ChronosEVM.pdf` en el mismo directorio | **PDF** para entrega y lectura. **DOCX** para edición. | Artículo a dos columnas con EDT, rutas críticas y matriz de riesgos. Actualizar el plan-real y la conformidad humana si se documentan antes de entregar. |
| **Acta, alcance y línea base** | `docs/seguimiento.md`, `docs/plan.md`, `docs/backlog.md` | **Markdown** como fuente versionada. Una tabla en la presentación para exponer el alcance y los hitos. | Conserva 48 h-persona, USD 932 estimados y la trazabilidad del backlog. Falta confirmar horas reales y datos oficiales de entrega. |
| **EDT (WBS), cronograma CPM, presupuesto y matriz de riesgos** | `docs/plan-gestion-proyectado.md` y `docs/entregables/06_EDT_CPM_Riesgos_ChronosEVM.xlsx`. La Tabla I del artículo resume la EDT. | **Markdown** como fuente y **XLSX** editable para duraciones, holguras y riesgos. | Cinco paquetes, 13 actividades, dos rutas críticas de 26 h y siete riesgos. |
| **Arquitectura, especificación y contrato** | `docs/arquitectura.md`, `docs/specs/mvp.md` y `docs/specs/api.md`. La sección III.C del artículo resume la arquitectura. | **Markdown** con diagrama de componentes, y **PDF IEEE** para entrega. | Trazabilidad de los criterios de aceptación y del contrato API v1.1. La diapositiva 5 relaciona API y pruebas. |
| **Código, demo y reproducibilidad** | `main`, `README.md`, `test/`, `.github/workflows/ci.yml` | **Git** para código y documentación. **Demo local** con dos sesiones. Capturas **PNG** de respaldo. | MVP integrado, semilla disponible y CI aprobado. Verificar el arranque en la laptop y la presentación en pantalla completa. |
| **Validación EVM y caso** | `docs/entregables/01_Calculo_manual_ChronosEVM.xlsx`, `docs/caso-manual.md`, `fixtures/evm-caso-referencia.json`, `docs/entregables/03_Caso_viabilidad_y_aceptacion.docx` | **XLSX** para mostrar el cálculo; **Markdown/JSON** para reproducirlo. **DOCX** del caso como anexo, o **PDF** si se pide entregar. | Dos cortes sintéticos y coincidencia del cálculo técnico. Validación de usuarios y estimación de valor comercial quedan pendientes. |
| **Pruebas, aceptación y cierre** | `docs/pruebas.md`, `docs/aceptacion.md`, `docs/seguimiento.md`, `docs/evidencias/` | **Markdown**, enlace a CI y **PNG**. | 16 pruebas y recorrido técnico documentados. Joel registró CA-01 a CA-05. Falta la conformidad humana de CA-06. |
| **Guion y presentación grupal** | `docs/informe-y-guion-sustentacion.md` y `docs/entregables/05_Sustentacion_grupal_ChronosEVM.pptx` / `.pdf`. | **PPTX** editable con notas del orador, **PDF** para compartir y **Markdown** para ensayar. | Diez diapositivas, cinco turnos y 10 min propuestos. El archivo 04 corresponde a la presentación individual de partida. |

**Paquete para compartir con el equipo.** Enviar la presentación grupal en PPTX y PDF, el artículo IEEE en PDF, los dos Excel, el guion, el plan de gestión y la arquitectura. Las capturas de la demo y de Joel están en `docs/evidencias/`. CA-06 continúa pendiente de conformidad humana.

### Mejoras previas a la defensa

| Orden | Acción | Responsable propuesto | Evidencia de cierre |
|---|---|---|---|
| **1** | Completar la conformidad humana de CA-06 desde copia limpia. | Peter, o un integrante distinto del autor | Nombre, fecha, entorno y resultado en `docs/aceptacion.md`. |
| **2** | Consolidar las horas reales disponibles y un resultado observable de una decisión de gestión. | Joe con los cinco | Dos cortes plan-real. Donde falten horas, indicar «sin registro» y conservar el resto de la evidencia. |
| **3** | Confirmar turnos y verificar evidencias individuales con la presentación grupal preparada. | Equipo | Cinco intervenciones, un enlace verificable por persona y una pasada cronometrada. |
| **4** | Contrastar el PDF, las diapositivas y el corte del 8 de noviembre antes de compartir. | Joel, Max y Rommel | El mismo EAC de USD 11.666,67 y las mismas cifras de referencia en los tres medios. |

La validación externa puede mejorar la evidencia de viabilidad si se obtiene de forma documentada.

## 2. Autoevaluación con la rúbrica

La rúbrica asigna **8 puntos grupales (P1–P5)** y **12 puntos individuales (P6–P8)**. Se aplica la escala oficial de 100 %, 75 %, 50 % y 25 % para Destacado, Logrado, En proceso e Inicial. La autoevaluación corresponde a la evidencia disponible en el repositorio y al artículo actualizado. La calificación docente se determina en la sustentación.

| Criterio grupal | Máx. | Nivel propuesto | Puntaje | Evidencia y brecha |
|---|---:|---|---:|---|
| **P1 · Caso, valor y viabilidad** | 2 | Logrado | **1,50** | Necesidad y valor definidos, caso sintético y verificación del cálculo. Falta validación con usuarios y evaluación de viabilidad comercial. |
| **P2 · Planificación** | 2 | Destacado | **2,00** | Acta, alcance, EDT, backlog, calendario CPM, recursos, costos estimados, riesgos y responsables integrados. Las 48 h-persona y USD 932 corresponden a la línea base proyectada. |
| **P3 · Ejecución y control** | 1 | Logrado | **0,75** | PR, registro de cambios y decisiones verificables sobre API y Windows. Los dos cortes tienen hitos y evidencia de avance. Falta consolidar las horas reales para cerrar la comparación de esfuerzo. |
| **P4 · Propuesta de artículo** | 2 | Logrado | **1,50** | Problema, método híbrido, EDT, ruta crítica, riesgos, resultados técnicos, discusión y referencias. La discusión de gestión conserva la limitación de horas reales y aceptación humana. |
| **P5 · Producto y cierre** | 1 | Logrado | **0,75** | Producto operativo y reproducible, demo, código y CI trazables. Queda por documentar la conformidad independiente en la matriz y el cierre humano. |
| **Total grupal orientativo** | **8** | | **6,50 / 8** | El puntaje usa la evidencia actual. |

### Parte individual · 12 puntos por persona

| Criterio | Máx. | Estado de preparación | Para poder evaluarlo |
|---|---:|---|---|
| **P6 · Contribución personal** | 4 | Hay evidencia de planificación e integración, de la implementación de Rommel y de la prueba de AC y la validación CA-01 a CA-05 de Joel. | Cada persona enlaza su aporte, revisión o prueba y el resultado que puede defender. |
| **P7 · Dominio y aplicación** | 4 | El guion asigna una técnica y una pregunta por persona. | Durante el ensayo, cada persona explica qué aplicó, por qué y cómo conoce el resultado. |
| **P8 · Sustentación personal** | 4 | Cinco turnos listos para ensayar. | Observar el ensayo y la defensa para evaluar claridad, uso de evidencia y respuestas. |

P6, P7 y P8 se califican por persona con la evidencia y la intervención efectivamente observadas. El subtotal grupal de **6,50/8** permite identificar dónde concentrar el cierre. Las acciones inmediatas con incidencia en la rúbrica son completar el plan-real, registrar la aceptación y preparar evidencia personal para los cinco.

**Fuentes de trabajo:** `docs/fuentes/gps_rubrica_tf.md`, `docs/plan-gestion-proyectado.md`, `docs/informe-y-guion-sustentacion.md`, `docs/seguimiento.md` y `docs/aceptacion.md`.
