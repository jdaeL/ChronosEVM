# ChronosEVM · Inventario y autoevaluación final

**Sustentación del 14 de diciembre de 2026.** La versión técnica de entrega es `ed48cab` en `main`. La ejecución de CA-06 se verificó el 13 de diciembre, hora de Lima, en Windows con Node.js 22.19.0 y Edge. La ratificación del equipo se asume para el cierre del paquete conforme a la indicación de cierre. Esta premisa no equivale a una firma individual ni a una segunda ejecución humana registrada. [CI de entrega](https://github.com/jdaeL/ChronosEVM/actions/runs/49184948164) · [Aceptación y capturas](aceptacion.md)

## Los seis archivos del ZIP final

| Archivo | Contenido que se puede verificar | Fuente en el repo |
|---|---|---|
| `02_Articulo_IEEE_ChronosEVM.pdf` | Artículo IEEE a dos columnas. Presenta el método, la gestión, las cifras EVM y 16 pruebas en `ed48cab`. | [PDF](entregables/02_Articulo_IEEE_ChronosEVM.pdf) · [DOCX editable](entregables/02_Articulo_IEEE_ChronosEVM.docx) |
| `07_Informe_de_gestion_ChronosEVM.docx` | Expediente Word aprobado. Siete figuras, matriz CA, evidencia del reinicio, trazabilidad de gestión y autoría. | [Word](entregables/07_Informe_de_gestion_ChronosEVM.docx) |
| `05_Sustentacion_grupal_ChronosEVM.pptx` | Diez diapositivas editables, notas del orador y cinco intervenciones en diez minutos. | [PowerPoint](entregables/05_Sustentacion_grupal_ChronosEVM.pptx) |
| `05_Sustentacion_grupal_ChronosEVM.pdf` | Versión de lectura de las mismas diez diapositivas. | [PDF de sustentación](entregables/05_Sustentacion_grupal_ChronosEVM.pdf) |
| `01_Calculo_manual_ChronosEVM.xlsx` | Cálculo independiente de los cortes EVM del 8 y 9 de noviembre. | [Excel de cálculo](entregables/01_Calculo_manual_ChronosEVM.xlsx) |
| `06_EDT_CPM_Riesgos_ChronosEVM.xlsx` | Cinco paquetes EDT, 13 actividades, holguras, dos rutas críticas, costos y siete riesgos. | [Excel de gestión](entregables/06_EDT_CPM_Riesgos_ChronosEVM.xlsx) |

El [acta y seguimiento](seguimiento.md), la [arquitectura](arquitectura.md), la [especificación](specs/mvp.md), el [contrato API](specs/api.md), las [capturas](evidencias/) y el [guion](informe-y-guion-sustentacion.md) permanecen como evidencia enlazada en el repositorio. El ZIP contiene únicamente las seis entradas de la tabla.

## Revisión de los PR abiertos

| PR | Resultado de la revisión | Incidencia en el cierre |
|---|---|---|
| [#4 · Trazabilidad y UX](https://github.com/jdaeL/ChronosEVM/pull/4) | Mapa requisito–pantalla–prueba, guion de dos roles, siete capturas y esfuerzo aproximado del frente de UX de 4,75–5,75 h frente a 5 h proyectadas. CI en Linux y Windows en verde. | Sustenta el aporte de Max en P6 y el seguimiento parcial en P3. Los resultados manuales están acotados por versión. Su registro CA-06 cubre el reinicio, con la instalación limpia aún pendiente en su equipo. La aceptación técnica del paquete se apoya en el entorno Windows de referencia. |
| [#5 · Registro de horas y panel](https://github.com/jdaeL/ChronosEVM/pull/5) | Corrige el valor inicial de una hora, mejora avisos y lectura del panel, y conserva CI verde en Linux y Windows. La revisión del formulario comprobó que introducir solo 30 minutos envía 90 en `ed48cab` y 30 en `9ca7842`. | Es una corrección relevante para AC y CPI. El paquete conserva el candidato ya verificado. En la demo sobre `ed48cab`, se fijan explícitamente las horas y los minutos cuando se usa este formulario. |

La evidencia de los PR puede citarse con su número y versión. Los dos seguían abiertos durante la revisión y sus cambios permanecen fuera del candidato de entrega.

## Autoevaluación grupal

La [rúbrica](fuentes/gps_rubrica_tf.md) asigna 8 puntos grupales y 12 individuales. Los niveles Destacado, Logrado, En proceso e Inicial equivalen a 100 %, 75 %, 50 % y 25 %. La nota siguiente es una autoevaluación del expediente y de la versión empaquetada.

| Criterio | Puntaje | Nivel y justificación |
|---|---:|---|
| **P1 · Caso, valor y viabilidad** | **1,50/2** | **Logrado.** Necesidad y usuario delimitados, propuesta de valor y dos cortes sintéticos comprobados. Ahorro, validación con usuarios y viabilidad comercial siguen sin medir. |
| **P2 · Planificación** | **2,00/2** | **Destacado.** Acta, alcance, EDT, CPM, dos rutas de 26 h, presupuesto, responsables y riesgos integrados. Las 48 h-persona y USD 932 son estimaciones académicas. |
| **P3 · Ejecución y control** | **0,75/1** | **Logrado.** Dos cortes, decisiones sobre API y Windows con respaldo de PR y CI, y un registro aproximado del frente UX. Falta consolidar el esfuerzo real del resto del equipo. |
| **P4 · Artículo** | **2,00/2** | **Destacado.** Problema, método, EDT, riesgos, resultados reproducibles, discusión y referencias coherentes con el candidato de 16 pruebas. El informe complementa la trazabilidad de los resultados. |
| **P5 · Producto y cierre** | **0,75/1** | **Logrado.** MVP reproducible, 16 pruebas, CA-01 a CA-05 con evidencia manual y CA-06 reproducido en Windows. Se asume la ratificación y se conserva la incidencia de registro por minutos en el candidato. |
| **Total grupal orientativo** | **7,00/8** | El paquete respalda la planificación, el método y la reproducibilidad del caso. El esfuerzo real consolidado, la validación externa y el defecto del formulario limitan el puntaje. |

## Evaluación individual

| Criterio | Qué respalda el expediente | Qué se evalúa en la defensa |
|---|---|---|
| **P6 · Contribución personal (4)** | Joe, planificación e integración. Rommel, implementación principal. Joel, prueba de AC y aceptación CA-01 a CA-05. Max, trazabilidad y revisión UX en los PR #4 y #5. El aporte propio de Peter sigue por documentar. | Cada integrante muestra su evidencia, identifica su responsabilidad y explica el resultado. La ratificación asumida no prueba autoría. |
| **P7 · Dominio y aplicación (4)** | El informe y el guion asignan una técnica y un resultado a cada turno. | La persona justifica lo que hizo y conecta la decisión, la desviación y el indicador. |
| **P8 · Sustentación personal (4)** | Presentación de diez diapositivas y cinco turnos. | Claridad, manejo del tiempo, uso de evidencia y respuestas observadas. |

Los criterios P6–P8 quedan sin puntuar hasta observar las intervenciones y verificar los aportes personales.
