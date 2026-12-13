# ChronosEVM — Plan de gestión proyectado

**Asignatura:** Gestión de Proyectos de Software (1704252) · **Ventana de referencia:** 11–13 de diciembre de 2026, hora de Lima · **Sustentación:** 14 de diciembre.

## Alcance y método

El proyecto termina con un MVP reproducible, verificación del cálculo EVM y de los criterios CA-01 a CA-06, expediente de gestión, artículo IEEE y sustentación. El flujo obligatorio comprende una línea base, tareas, imputaciones, decisiones del PM e indicadores por fecha de corte. La Curva S es una mejora incluida en la versión entregada. La validación externa con usuarios y la evaluación comercial quedan para una etapa posterior.

El enfoque de gestión es **híbrido**. La parte predictiva usa la EDT, el cronograma, el presupuesto, el registro de riesgos y los hitos de aceptación. La ejecución técnica usa **desarrollo guiado por especificaciones (SDD)**. El flujo parte del alcance y el contrato API, pasa por el backlog y las pruebas, y termina con integración en Git y verificación. La API v1.1 y el ajuste del entorno de Windows son ejemplos trazables de control de cambios. [PR de integración](https://github.com/jdaeL/ChronosEVM/pull/1) · [CI de main](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349)

**Base de cálculo:** 48 horas-persona, USD 932 de costo académico estimado y USD 0 de gasto efectivo previsto. Se mantienen los totales y las tarifas por integrante del acta v1.0. Se redistribuyen las horas para representar el peso de la planificación e integración y de la implementación del MVP. Las horas de las tablas son estimaciones. Las cifras reales permanecen «sin registro consolidado» hasta contar con una fuente que las respalde.

## 1. EDT por entregables

| EDT | Paquete y entregable | Responsable propuesto | Criterio de aceptación | Actividades y trazabilidad |
|---|---|---|---|---|
| **1.0** | **Dirección y planificación.** Acta, alcance, EDT y línea base. | Project Lead | Alcance y exclusiones, responsables, dependencias, horas y costo quedan reunidos en el plan. | A, B · CE-01 · P2 |
| **2.0** | **Requisitos y MVP.** Especificación, contrato API, flujo funcional y candidato trazable. | Rommel, con planificación del Project Lead | Los criterios del MVP se pueden ubicar en la especificación, el código y las pruebas del candidato. | C, D, E · CE-02 a CE-06 y CE-10 · P1, P5 |
| **3.0** | **Verificación y aceptación.** Cálculo manual, mapa requisito–prueba, guion de demo y acta de aceptación. | Joel, Max y Peter, según actividad | Dos cortes EVM coinciden con la referencia. Se prueba el flujo de dos roles y se registra el resultado humano de CA-01 a CA-06. | F, G, H, I, L · CE-02, CE-05 a CE-07 · P1, P5 |
| **4.0** | **Seguimiento, configuración e integración.** Cortes de control, riesgos, cambios, commit y CI. | Project Lead | El plan y el estado observado quedan fechados. Los cambios del contrato y del entorno enlazan a hechos y resultados verificables. | J, K · CE-07, CE-08 · P3 |
| **5.0** | **Cierre y defensa.** Artículo, acta, índice de entregables y cinco intervenciones. | Project Lead consolida. Cada persona prepara su evidencia. | Artículo y demo usan las mismas cifras. Cada integrante puede explicar un aporte o una revisión verificable y su resultado. | M · CE-08, CE-09 · P4, P6 a P8 |

Los temas del sílabo 2024-B quedan cubiertos así. Alcance, división del trabajo, ruta crítica, cronograma y costos en los paquetes 1.0 y 2.0. Roles, riesgos, monitoreo y control en los paquetes 3.0 y 4.0. Trazabilidad de requerimientos, configuración y cambios en 2.0 y 4.0. Herramientas de cierre y normas técnicas en 5.0 y en el artículo. El caso EVM sustenta la evaluación técnica del uso del producto.

## 2. Cronograma y camino crítico

Calendario común de referencia: **vie. 11, 18:00–22:00**; **sáb. 12, 08:00–20:00**; **dom. 13, 08:00–19:00**. Las franjas indican disponibilidad del proyecto. Cada actividad tiene un responsable principal, una duración en horas laborables y precedencias de fin a inicio. La hora 0 es el viernes a las 18:00. Las duraciones se suspenden fuera de las franjas. La tabla usa el inicio temprano para asignar trabajo.

| ID | EDT | Actividad | Responsable | Predecesoras | Dur. h | Inicio–fin temprano | Inicio–fin tardío | Holgura h |
|---|---|---|---|---|---:|---:|---:|---:|
| A | 1.0 | Definir alcance, objetivo y criterios de cierre | Project Lead | — | 3 | 0–3 | 0–3 | 0 |
| B | 1.0 | Preparar EDT, horas, costos y cronograma | Project Lead | A | 3 | 3–6 | 3–6 | 0 |
| C | 2.0 | Refinar especificación, contrato de trabajo y criterios | Rommel | A | 3 | 3–6 | 3–6 | 0 |
| D | 2.0 | Implementar el MVP en la rama de desarrollo | Rommel | B, C | 9 | 6–15 | 6–15 | 0 |
| E | 2.0 | Fijar candidato y resumir cambios técnicos para el artículo | Rommel | D | 2 | 15–17 | 18–20 | 3 |
| F | 3.0 | Preparar cálculo independiente y criterios EVM | Joel | C | 4 | 6–10 | 11–15 | 5 |
| G | 3.0 | Contrastar dos cortes y casos límite contra el MVP | Joel | D, F | 5 | 15–20 | 15–20 | 0 |
| H | 3.0 | Elaborar mapa de requisitos y guion por rol | Max | C | 3 | 6–9 | 15–18 | 9 |
| I | 3.0 | Revisar el recorrido de la interfaz y preparar respaldo visual | Max | D, H | 2 | 15–17 | 18–20 | 3 |
| J | 4.0 | Preparar registro de riesgos, cambios e indicadores | Project Lead | B, C | 4 | 6–10 | 16–20 | 10 |
| K | 4.0 | Integrar el candidato y verificar CI y entorno | Project Lead | E, J | 4 | 17–21 | 20–24 | 3 |
| L | 3.0 | Repetir la aceptación en una copia limpia y registrar CA-01 a CA-06 | Peter | E, G, I | 4 | 20–24 | 20–24 | 0 |
| M | 5.0 | Consolidar acta, artículo y guion de sustentación | Project Lead | K, L | 2 | 24–26 | 24–26 | 0 |

Los tiempos tempranos resultan del máximo fin temprano de las predecesoras. Los tardíos se calcularon tomando la hora **26** como fin del cronograma. La holgura es inicio tardío menos inicio temprano. Se revisó que las actividades programadas para una misma persona no se solapen en el programa temprano.

**Dos rutas críticas de 26 horas laborables:** **A → B → D → G → L → M** y **A → C → D → G → L → M**. B y C terminan a la vez y ambas habilitan D. La aceptación L arranca sobre el candidato fijado en E mientras K comprueba la integración y CI. M requiere ambos resultados. Cualquier cambio del candidato durante L exige repetir las pruebas afectadas.

| Hito | Hora del modelo | Fecha y hora de Lima | Resultado previsto |
|---|---:|---|---|
| Primer corte | 16 | Sáb. 12, 20:00 | MVP implementado en la rama y **32 h-persona acumuladas** en el programa temprano. |
| Aceptación | 24 | Dom. 13, 16:00 | Verificación de integración y registro de aceptación. |
| Paquete consolidado | 26 | Dom. 13, 18:00 | Acta, artículo, evidencias y guion de defensa. |
| Cierre interno del acta | 27 | Dom. 13, 19:00 | **1 h de margen de calendario** para revisión final o recuperación. |

La hora de margen se reserva al final del cronograma. Las **26 h** miden la duración del trabajo encadenado. Las **48 h-persona** suman el esfuerzo concurrente del equipo.

## 3. Reparto proyectado entre los cinco

| Integrante | Frente y responsabilidad | Actividades | Horas acta v1.0 | Horas al primer corte | Horas proyectadas al cierre | USD/h | Costo proyectado |
|---|---|---|---:|---:|---:|---:|---:|
| **Joe Daniel Flores Choquehuanca** | Project Lead propuesto. Planteamiento, planificación, integración y cierre. | A, B, J, K, M | 10 | 10 | **16** | 20 | **320** |
| **Rommel Abraham Chambi Velazquez** | Construcción del MVP y trazabilidad de cambios técnicos. | C, D, E | 8 | 13 | **14** | 18 | **252** |
| **Joel Isaias Condori Leon** | Cálculo independiente, contraste de cortes y casos límite. | F, G | 12 | 5 | **9** | 22 | **198** |
| **Max Junior Soncco Mamani** | Trazabilidad de requisitos, recorrido por roles y respaldo visual. | H, I | 10 | 4 | **5** | 18 | **90** |
| **Peter Sebastian Zuñiga Villacorta** | Aceptación independiente y ejecución reproducible. | L | 8 | 0 | **4** | 18 | **72** |
| **Total** | | | **48** | **32** | **48** | | **932** |

El Project Lead y Rommel concentran **30 h de 48 h (62,5 %)** y **USD 572 de USD 932** en esta proyección. El costo planificado acumulado en el primer corte es **USD 616**. El historial respalda la coordinación técnica y la integración en `main`, y los commits de Rommel en la rama del MVP respaldan su implementación. Joel, Max y Peter tienen entregables asignados de verificación, trazabilidad y aceptación. La columna de atribución individual del acta se completa cuando cada integrante enlaza su entrega, revisión o resultado. [Historial del PR #1](https://github.com/jdaeL/ChronosEVM/pull/1/commits)

## 4. Matriz de riesgos

Probabilidad **P** e impacto **I** se estiman de 1 (bajo) a 5 (alto). Prioridad = P × I. Escala de trabajo: 1–4 baja, 5–9 media, 10–16 alta y 17–25 crítica. Los puntajes reflejan la evaluación previa de cada escenario. El estado recoge lo que puede verificarse después.

| ID | Riesgo y consecuencia | P | I | P × I | Responsable | Señal y respuesta | Estado y evidencia |
|---|---|---:|---:|---:|---|---|---|
| R1 | El contrato de API diverge de la implementación y bloquea interfaz, pruebas o integración. | 4 | 4 | **16** | Project Lead y Rommel | Si difieren rutas o respuestas, registrar el cambio y conciliar contrato, código y pruebas antes de fijar el candidato. | Materializado y tratado en D-01. Contrato API v1.1 y rama integrada. |
| R2 | SQLite falla en el entorno de Windows y la demo o CI quedan indisponibles. | 3 | 5 | **15** | Project Lead | Si falla instalación, semilla o arranque, reproducir desde copia limpia. Fijar Node 22.19.0 y el runner Windows 2022. Mantener copia local preparada. | Materializado y tratado en D-03 y D-04. [CI de main](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349) |
| R3 | Los cortes EVM difieren por fecha, tarifa o redondeo y pierden credibilidad. | 3 | 5 | **15** | Joel | Ante cualquier diferencia, contrastar los dos cortes del fixture y revisar precisión, regla 0/100 y costos aprobados antes de aceptar. | Mitigación técnica disponible mediante fixture y pruebas. Revisión individual por confirmar. |
| R4 | La concentración de trabajo retrasa D o K y deja poco margen para aceptar. | 4 | 4 | **16** | Project Lead | Si faltan el candidato o CI en el hito esperado, congelar extras, compartir un candidato estable y reasignar documentación o verificación. | Vigilar el impacto en la ruta crítica y el margen de 1 h. |
| R5 | Faltan horas o evidencia individual y la sustentación pierde trazabilidad. | 5 | 4 | **20** | Project Lead y cinco integrantes | Si un registro está vacío en el corte, pedir hora, entrega y enlace. Mostrar datos pendientes y asignar una verificación concreta a cada frente. | Abierto. Horas reales sin consolidar y aportes individuales por confirmar. |
| R6 | Falta conformidad humana o falla el entorno de la defensa. | 4 | 5 | **20** | Peter y Max | Si CA-06 carece de fecha y validador, repetir la demo en la laptop de exposición con dos sesiones. Si falla la ejecución en vivo, usar capturas y el cálculo manual. | Verificación técnica disponible. Conformidad independiente pendiente. |
| R7 | La demostración se interpreta como validación de mercado o como ahorro ya medido. | 3 | 4 | **12** | Rommel y Joel | Revisar artículo y diapositivas antes del ensayo. Mostrar coincidencia del cálculo y presentar validación externa y medición de ahorro como siguientes pruebas. | Decisión de alcance documentada. |

## 5. Aplicación al cierre y a la sustentación

- **Control de cambios:** registrar ID, motivo, impacto en alcance/costo/cronograma, responsable, decisión y evidencia. Los cambios de contrato o entorno se revisan contra los criterios CA afectados.
- **Control del avance:** conservar las metas de 32 y 48 h. Registrar versiones y resultados observados por separado. El MVP está integrado en `296f225`, con CI aprobado. Se verificaron 15 pruebas, la demo de dos roles y la persistencia tras reiniciar. La conformidad humana queda pendiente. [PR](https://github.com/jdaeL/ChronosEVM/pull/1) · [CI del merge](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349)
- **Defensa individual:** Joe explica la línea base y una decisión de integración. Rommel explica la implementación y una decisión técnica. Joel contrasta EAC y los cortes. Max presenta el recorrido y su trazabilidad. Peter sustenta la aceptación y el plan de respaldo. Los cinco completan su evidencia al terminar el trabajo asignado.
