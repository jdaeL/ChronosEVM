# ChronosEVM — Entregables y autoevaluación

**Sustentación del 14 de diciembre de 2026 · Referencia técnica:** `main` en `296f225`

Las rutas de este informe son relativas al repositorio. El código y la verificación técnica están en `main`. El artículo actualizado, el plan de gestión y el guion se empaquetan desde la rama local `docs/cierre-sustentacion`. [PR del MVP](https://github.com/jdaeL/ChronosEVM/pull/1) · [CI del merge](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349)

## 1. Productos entregables

| Producto | Ubicación | Formato para la entrega o el ensayo | Estado y complemento |
|---|---|---|---|
| **Artículo IEEE** | `docs/entregables/02_Articulo_IEEE_ChronosEVM.docx` y `02_Articulo_IEEE_ChronosEVM.pdf` en el mismo directorio | **PDF** para entrega y lectura. **DOCX** para edición. | Artículo a dos columnas con EDT, rutas críticas y matriz de riesgos. Actualizar el plan-real y la conformidad humana si se documentan antes de entregar. |
| **Acta, alcance y línea base** | `docs/seguimiento.md`, `docs/plan.md`, `docs/backlog.md` | **Markdown** como fuente versionada. Una tabla en la presentación para exponer el alcance y los hitos. | Conserva 48 h-persona, USD 932 estimados y la trazabilidad del backlog. Falta confirmar horas reales y datos oficiales de entrega. |
| **EDT (WBS), cronograma CPM, presupuesto y matriz de riesgos** | `docs/plan-gestion-proyectado.md` | **Markdown** como fuente. Diagrama de rutas críticas y tabla breve de riesgos en la presentación. **XLSX** opcional si el docente requiere recalcular el cronograma o las holguras. | Un solo producto integra cinco paquetes, 13 actividades, dos rutas críticas y siete riesgos. Las hojas de cálculo de gestión serían un complemento por construir. |
| **Especificación y contrato** | `docs/specs/mvp.md`, `docs/specs/api.md` | **Markdown** enlazado desde el informe. | Trazabilidad de los criterios de aceptación y contrato API v1.1. Llevar un ejemplo CA-02 o CA-03 para la defensa. |
| **Código, demo y reproducibilidad** | `main`, `README.md`, `test/`, `.github/workflows/ci.yml` | **Git** para código y documentación. **Demo local** con dos sesiones. Capturas **PNG** de respaldo. | MVP integrado, semilla disponible y CI aprobado. Verificar el arranque en la laptop y la presentación en pantalla completa. |
| **Validación EVM y caso** | `docs/entregables/01_Calculo_manual_ChronosEVM.xlsx`, `docs/caso-manual.md`, `fixtures/evm-caso-referencia.json`, `docs/entregables/03_Caso_viabilidad_y_aceptacion.docx` | **XLSX** para mostrar el cálculo; **Markdown/JSON** para reproducirlo. **DOCX** del caso como anexo, o **PDF** si se pide entregar. | Dos cortes sintéticos y coincidencia del cálculo técnico. Validación de usuarios y estimación de valor comercial quedan pendientes. |
| **Pruebas, aceptación y cierre** | `docs/pruebas.md`, `docs/aceptacion.md`, `docs/seguimiento.md`, `docs/evidencias/` | **Markdown**, enlace a CI y **PNG**. | 15 pruebas y recorrido técnico documentados. Falta registrar nombre, fecha y resultado por CA de una revisión humana independiente. |
| **Guion y presentación grupal** | `docs/informe-y-guion-sustentacion.md`. La presentación de partida está en `docs/entregables/04_Sustentacion_Rommel.pptx`. | **Markdown** para ensayar. **PPTX** editable y **PDF** de respaldo para presentar. | El guion ya reparte cinco turnos en 10 min propuestos. Falta consolidar una sola presentación y añadir la evidencia individual de cada integrante. |

**Paquete para compartir con el equipo.** Enviar juntos el PDF IEEE, el enlace al repositorio, el guion de cinco turnos y el plan de gestión. Añadir al mismo envío el PPTX/PDF común cuando esté consolidado. Para el ensayo, dejar en una carpeta local el XLSX de EVM y las tres capturas de respaldo: colaborador, panel PM y Curva S. Los documentos versionados pueden circular como enlace una vez publicada la rama de documentación. Mientras quede local, adjuntar los archivos necesarios.

### Mejoras previas a la defensa

| Orden | Acción | Responsable propuesto | Evidencia de cierre |
|---|---|---|---|
| **1** | Repetir la demo desde una copia limpia y completar la matriz humana CA-01 a CA-06. | Peter, o un integrante distinto del autor | Nombre, fecha, entorno y resultado en `docs/aceptacion.md`. |
| **2** | Consolidar las horas reales disponibles y un resultado observable de una decisión de gestión. | Joe con los cinco | Dos cortes plan-real. Donde falten horas, indicar «sin registro» y conservar el resto de la evidencia. |
| **3** | Unificar la presentación y verificar evidencias individuales. | Equipo | Cinco intervenciones, un enlace verificable por persona y una pasada cronometrada. |
| **4** | Contrastar el PDF, las diapositivas y el corte del 8 de noviembre antes de compartir. | Joel, Max y Rommel | El mismo EAC de USD 11.666,67 y las mismas cifras de referencia en los tres medios. |

Si queda tiempo, una hoja editable con precedencias, tiempos tempranos/tardíos, holguras y matriz de riesgos facilitaría el recálculo. La validación externa puede mejorar la evidencia de viabilidad si se obtiene de forma documentada.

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
| **P6 · Contribución personal** | 4 | Hay evidencia de la planificación e integración y de la implementación de Rommel. Los demás frentes tienen actividades y productos propuestos. | Cada persona enlaza un aporte, revisión o prueba de su autoría y el resultado. |
| **P7 · Dominio y aplicación** | 4 | El guion asigna una técnica y una pregunta por persona. | Durante el ensayo, cada persona explica qué aplicó, por qué y cómo conoce el resultado. |
| **P8 · Sustentación personal** | 4 | Cinco turnos listos para ensayar. | Observar el ensayo y la defensa para evaluar claridad, uso de evidencia y respuestas. |

P6, P7 y P8 se califican por persona con la evidencia y la intervención efectivamente observadas. El subtotal grupal de **6,50/8** permite identificar dónde concentrar el cierre. Las acciones inmediatas con incidencia en la rúbrica son completar el plan-real, registrar la aceptación y preparar evidencia personal para los cinco.

**Fuentes de trabajo:** `docs/fuentes/gps_rubrica_tf.md`, `docs/plan-gestion-proyectado.md`, `docs/informe-y-guion-sustentacion.md`, `docs/seguimiento.md` y `docs/aceptacion.md`.
