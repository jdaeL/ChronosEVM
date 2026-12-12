# ChronosEVM | Plan de entrega y especificación del MVP

**Grupo 3 · Gestión de Proyecto de Software · UNSA**  
**Versión 0.1 para revisión del equipo · viernes 11 de diciembre de 2026**  
**Cierre interno propuesto: domingo 13 de diciembre · sustentación: lunes 14 de diciembre**

Confirmar en el arranque la hora límite oficial y fijar el cierre interno con margen para la entrega.

## 1. Objetivo del fin de semana

Entregar una aplicación web reproducible que permita configurar un proyecto con presupuesto y tareas, registrar y aprobar horas, aceptar tareas terminadas y consultar indicadores de valor ganado a una fecha de corte. El flujo se acompaña de una propuesta de artículo estilo IEEE, evidencia de gestión del equipo y una demostración con participación de los cinco integrantes.

La propuesta original ya tiene acta, EDT, RACI, riesgos y backlog preliminares. Para esta entrega se reemplaza el plan de 12 semanas por un ciclo de fin de semana con dos cortes. El presupuesto anterior mezclaba cuatro personas, cinco partidas y 384 horas. La nueva línea base se calcula con las horas comprometidas por los cinco para este fin de semana. Las tarifas académicas son simuladas y se registran por separado del gasto efectivo.

La validación de producto usará un **caso sintético** de una consultora pequeña. Se puede comparar la conciliación manual del caso con la de ChronosEVM y registrar pasos, coincidencia de resultados y, si se mide con un protocolo común, tiempo. Esto permite sustentar factibilidad técnica y el beneficio esperado. La necesidad de mercado y la viabilidad comercial quedan como hipótesis para validar con usuarios. Para la ejecución del equipo se registran **horas, decisiones y avances reales** desde el primer día.

## 2. Arranque y calendario

| Momento | Trabajo | Evidencia para cerrar el bloque |
|---|---|---|
| **Viernes 11 · arranque de 45 minutos** | Los cinco revisan esta especificación, confirman responsables y comprometen horas. El Project Lead define con el equipo qué entra, el orden de integración y las reglas del caso EVM. | Acta breve con alcance aprobado, responsables, horas por tarea, tarifas simuladas, costo base, dependencias, riesgos y criterios de aceptación. Repositorio inicializado por el Project Lead y primer tablero. |
| **Sábado 12 · construcción e integración** | Trabajar en paralelo después de acordar el contrato de datos y rutas. Integrar primero un recorrido completo con datos semilla. Preparar método del artículo y caso manual en paralelo. | Recorrido ejecutable desde una copia limpia, prueba de referencia EVM y primer corte plan-real con desviaciones y decisiones. |
| **Domingo 13 · aceptación y entrega** | Ejecutar las pruebas con dos sesiones, corregir fallos, cerrar la versión, completar el artículo con resultados observados y ensayar. | Versión de entrega, CI verificada, resultados de aceptación, README, acta de cierre, artículo, diapositivas y segundo corte plan-real. |
| **Lunes 14 · sustentación** | Presentar el problema, el flujo funcional y las decisiones de gestión. Cada integrante explica una evidencia propia y responde preguntas sobre ella. | Demo ensayada en el entorno elegido y copia local preparada. |

**Regla de prioridad.** El flujo obligatorio y las evidencias de la rúbrica van primero. La Curva S entra solo cuando el flujo completo y sus pruebas estén aceptados. Temporizador, exportación, rol cliente, integraciones externas y multimoneda quedan fuera del compromiso del fin de semana.

**Control mínimo.** En el arranque, anotar por tarea `ID | responsable | fin previsto | horas planificadas | tarifa simulada | dependencia | aceptación`. En cada corte, añadir `horas reales | estado | evidencia | desviación | decisión | próximo responsable`. Comparar horas acumuladas y entregables aceptados frente a lo planificado hasta el corte. Si usan EVM para gestionar el fin de semana, calcularlo con esa línea base y las horas reales del equipo valorizadas con las tarifas académicas. El caso sintético del producto tiene sus propios datos.

| Riesgo | Señal de alerta | Respuesta y responsable |
|---|---|---|
| Rutas o datos incompatibles entre los frentes | El sábado hay pantallas y servicios sueltos que no completan el flujo. | Arquitectura y UX cierran el contrato antes de generar código. El Project Lead prioriza una integración temprana y pausa extras. |
| Resultados EVM inconsistentes | La aplicación difiere del cálculo manual o cambia un corte pasado. | Dominio y QA prueban el caso canónico y las fechas antes de aceptar el panel. |
| Entorno remoto indisponible | El acceso remoto falla o el alojamiento no está listo al cierre del sábado. | QA verifica el arranque local desde una copia limpia y prepara el mismo conjunto de datos para ambas opciones. |
| Evidencia individual dispersa | Un integrante carece de una decisión, un resultado o una revisión propia trazable. | Cada persona actualiza su evidencia al cerrar su tarea. El Project Lead la revisa en ambos cortes. |

## 3. Responsabilidades de los cinco

Asignación provisional según la nómina del borrador. El integrante que ya ejerce como Project Lead conserva el rol. Si figura en otro frente de la tabla, **Joe Daniel Flores Choquehuanca** asume ese frente. Si Joe es el Project Lead, se aplica la tabla tal como está. Confirmar los cinco nombres en el acta.

| Responsable | Trabajo del fin de semana | Entregable propio y revisión cruzada |
|---|---|---|
| **Project Lead · integrante que ya lo ejerce** | Crear el directorio del proyecto y ejecutar `git init`. Publicar el repositorio cuando corresponda. Cerrar alcance y línea base, administrar tablero y cambios, conducir ambos cortes y el cierre. | Acta, línea base, tablero, registro de cambios y acta de cierre. Revisa el caso y el planteamiento del artículo. |
| **Rommel Abraham Chambi Velazquez · Producto y artículo** | Preparar el caso sintético y el ejercicio manual, detallar CA-01 y CA-02 con UX, coordinar la aceptación funcional y consolidar el artículo con evidencia de todos. | Caso reproducible, ejercicio manual y borrador del artículo. Revisa que el panel y la demo respondan al problema formulado. |
| **Joel Isaias Condori Leon · Datos y motor EVM** | Acordar el contrato con UX y QA. Implementar persistencia, reglas de aprobación, cortes, cálculo y pruebas unitarias. Preparar datos semilla. | Contrato, motor, caso numérico y pruebas. Revisa que las pantallas usen la API y traten correctamente los estados. |
| **Max Junior Soncco Mamani · UX e integración** | Implementar formularios de proyecto, tareas e imputaciones, vista de revisión del PM y panel por fecha. Integrar los roles y ensayar el recorrido con el caso semilla. | PR del flujo web, capturas y demo completa. Revisa el contrato y la lectura de indicadores. |
| **Peter Sebastian Zuñiga Villacorta · QA y entrega** | Configurar GitHub Actions, preparar pruebas de integración y aceptación, verificar instalación limpia y probar la demo en Codespaces si está disponible. Documentar versión, defectos y ejecución. | Workflow, enlace a su ejecución, matriz de aceptación y README. Revisa cobertura del caso canónico y aceptación final. |

### Trabajo con agentes

- **Primero, decisiones del equipo.** Aprobar el alcance, el caso numérico y el contrato de datos antes de encargar implementaciones. La evidencia debe mostrar quién revisó cada decisión y quién aceptó el resultado.
- Cada integrante abre su tarea con el ID de requisito, archivos o módulo a cargo, criterios de aceptación y dependencias. Encarga trabajo a su agente en una rama propia y revisa el resultado antes de abrir un PR.
- Un segundo integrante revisa cada PR. Si cambia una regla o el contrato, se actualizan primero la especificación y las pruebas afectadas. Los PR enlazan sus tareas y sus criterios de aceptación. Para integrarlos deben pasar las pruebas aplicables.
- Cada persona conserva al menos un enlace a su entregable, un resultado verificable y una revisión o decisión que pueda defender. Las explicaciones se preparan a partir de su trabajo y de los datos registrados.

## 4. Checklist de la rúbrica

**P1–P5 suman 8 puntos grupales. P6–P8 suman 12 puntos individuales.** Marcar cada casilla al adjuntar su evidencia en el tablero o índice de entrega.

- [ ] **P1 · Caso, valor y viabilidad (G/2).** Documentar perfil objetivo, flujo actual con hojas de cálculo, caso sintético, propuesta de valor y comparación reproducible. Describir esfuerzo, costo y supuestos de viabilidad. Indicar expresamente que la necesidad de mercado queda pendiente de validación externa.
- [ ] **P2 · Planificación (G/2).** Adjuntar acta, alcance y backlog vinculados a responsables, cronograma corto, capacidad, costos simulados, dependencias y matriz de riesgos con respuestas.
- [ ] **P3 · Ejecución y control (G/1).** Guardar dos cortes plan-real con indicadores, estado del tablero, riesgos, cambios, decisiones correctivas y responsables.
- [ ] **P4 · Propuesta de artículo (G/2).** Entregar texto con problema, enfoque de gestión, método, indicadores, resultados trazables, discusión y referencias en estilo IEEE.
- [ ] **P5 · Producto y cierre (G/1).** Enlazar versión de entrega, código, README, datos semilla, evidencia de CI, matriz de aceptación y acta de cierre. Registrar qué quedó aceptado y las limitaciones de la entrega.
- [ ] **P6 · Contribución personal (I/4, por persona).** Enlazar una responsabilidad en planificación, ejecución o control, su entregable y el resultado de esa responsabilidad.
- [ ] **P7 · Dominio y aplicación (I/4, por persona).** Preparar una explicación sustentada sobre la técnica aplicada, un indicador o desviación, la decisión tomada y el resultado observado.
- [ ] **P8 · Sustentación personal (I/4, por persona).** Preparar un tramo de exposición con evidencia visible y ensayar respuestas sobre el aporte, las decisiones y sus límites.

Documentos asociados: [especificación](specs/mvp.md), [backlog](backlog.md), [seguimiento](seguimiento.md) y [artículo y defensa](articulo-y-defensa.md).
