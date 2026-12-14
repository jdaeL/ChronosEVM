# ChronosEVM — Informe preliminar y guion de sustentación

**Gestión de Proyectos de Software · UNSA · Sustentación del 14 de diciembre de 2026**

Este informe reúne el texto de gestión que se incorporará al artículo y el guion de los cinco integrantes. La duración propuesta para la exposición es **10 minutos**, sujeta al tiempo que indique el docente. La referencia es el MVP integrado en `main`, con la prueba y la evidencia manual de Joel del [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2).

## 1. Texto para incorporar al artículo

### III.D. Metodología de gestión y estructura del trabajo

La planificación del MVP se organizó con un enfoque híbrido. La planificación predictiva fijó el alcance, la estructura de desglose del trabajo (EDT), el cronograma, la estimación de costos y los hitos de aceptación. El desarrollo se guio por especificaciones. Los criterios CA-01 a CA-06 vincularon los requisitos con decisiones de implementación y pruebas de aceptación. El contrato API y el historial de integración permitieron seguir los cambios entre la especificación inicial y la versión entregada. Este enfoque aborda los temas de alcance, cronograma, riesgos, configuración, trazabilidad y cierre de la asignatura. [Contrato API](https://github.com/jdaeL/ChronosEVM/blob/296f225/docs/specs/api.md) · [PR de integración](https://github.com/jdaeL/ChronosEVM/pull/1)

**Tabla propuesta — EDT por entregables**

| Paquete | Entregable principal | Verificación del paquete |
|---|---|---|
| **1.0 Dirección y planificación** | Acta, alcance, EDT y línea base | Dependencias, horas, costo y responsables registrados. |
| **2.0 Requisitos y MVP** | Especificación, contrato y versión funcional | Criterios vinculados al código, pruebas y candidato. |
| **3.0 Verificación y aceptación** | Cálculo independiente, guion de demo y matriz CA-01 a CA-06 | Comparación de dos cortes y prueba del flujo PM–colaborador. |
| **4.0 Seguimiento e integración** | Cortes de control, decisiones y CI | Estado y resultado vinculados a un cambio o a un commit. |
| **5.0 Cierre y sustentación** | Artículo, acta y evidencias individuales | Cifras coherentes entre artículo, cálculo y demo. Aporte verificable por integrante. |

La EDT se trasladó a una red de **13 actividades** con precedencias de fin a inicio. Se calcularon los tiempos tempranos con un recorrido hacia adelante y los tardíos con un recorrido hacia atrás. La diferencia entre ambos inicios dio la holgura de cada actividad. El modelo produjo **dos rutas críticas de 26 horas laborables**: **A → B → D → G → L → M** y **A → C → D → G → L → M**. La planificación detallada (B) y la especificación (C) se ejecutan en paralelo en el modelo y ambas habilitan la implementación (D). Desde ese punto la secuencia crítica continúa con el contraste de EVM (G), la aceptación (L) y el cierre (M).

```mermaid
flowchart LR
    A["A · Alcance"] --> B["B · EDT y cronograma"]
    A --> C["C · Especificación"]
    B --> D["D · MVP"]
    C --> D
    D --> G["G · Contraste EVM"]
    G --> L["L · Aceptación"]
    L --> M["M · Cierre"]
```

*Figura propuesta — Ramas de holgura cero del cronograma. La red íntegra de 13 actividades está en* `docs/plan-gestion-proyectado.md`.

El proyecto estimó **48 horas-persona** de esfuerzo concurrente y **USD 932** de costo académico, con 32 horas-persona acumuladas al primer corte. El escenario situó la aceptación el domingo a las 16:00 y el paquete consolidado a las 18:00, con una hora de reserva hasta el cierre interno. La duración de 26 horas corresponde al trabajo encadenado en el calendario proyectado. El esfuerzo de 48 horas-persona agrega la carga de los integrantes. El cálculo usa horas estimadas y no permite inferir horas reales.

Para priorizar riesgos se estimaron probabilidad e impacto en una escala de 1 a 5 y se multiplicaron ambas valoraciones. Cada registro incluyó responsable, señal de alerta y respuesta. Si se materializaba un riesgo, se anotaba la decisión y se vinculaba su resultado al repositorio o a CI.

### IV.C. Seguimiento de la entrega y respuesta a riesgos

**Tabla propuesta — Plan y evidencia observada**

| Punto de control | Referencia del plan | Evidencia observada |
|---|---|---|
| Primer corte, sábado 12 a las 20:00 | 32 h-persona acumuladas y flujo funcional en la rama | Implementación y pruebas disponibles en `mvp-funcional`. Horas reales sin registro consolidado. |
| Cierre interno, domingo 13 a las 19:00 | 48 h-persona acumuladas, aceptación y paquete de entrega | MVP integrado en `296f225`, CI en verde y demo local verificada. Horas reales y conformidad humana de CA-06 pendientes. |

**Tabla propuesta — Riesgos e incidencias de mayor relevancia**

| ID | Escenario y prioridad prevista | Acción y estado al cierre técnico |
|---|---|---|
| R1 | Divergencia entre API y especificación, **16** | Se concilió el contrato como v1.1 y se mantuvieron las reglas EVM. Incidencia tratada. |
| R2 | Incompatibilidad de SQLite en Windows, **15** | Se fijó Node 22.19.0 y se seleccionó Windows Server 2022 para CI. Instalación, pruebas y semilla pasaron. Incidencia tratada. |
| R4 | Concentración del trabajo en implementación e integración, **16** | Se mantuvo un candidato y se condicionó el cierre a la integración y la aceptación. Riesgo vigilado en el escenario. |
| R5 | Falta de horas o evidencia individual, **20** | Se conservaron las estimaciones y se identificaron los registros pendientes. Riesgo abierto. |
| R6 | Falta de aceptación independiente o fallo de la demo, **20** | Se verificó la demostración en dos sesiones y se preparó respaldo visual. Conformidad humana pendiente. |

El merge se completó en `296f225`. GitHub Actions verificó instalación, tipos, pruebas, compilación y semilla en Linux y Windows. Las **15 pruebas** pasaron y el recorrido local comprobó el flujo de los dos roles, el corte de referencia y la persistencia después de reiniciar. El acta registra dos correcciones concretas: la conciliación del contrato API y el ajuste del entorno de Windows. [CI de main](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349) · [Matriz CA-01 a CA-06](https://github.com/jdaeL/ChronosEVM/blob/182cd41/docs/aceptacion.md)

### V. Discusión

El cronograma localizó el menor margen en la secuencia que une implementación, verificación EVM y aceptación. En ese tramo un cambio tardío del candidato vuelve a abrir las pruebas afectadas. La corrección de Windows ilustra cómo un riesgo del entorno puede comprometer la entrega aun cuando el cálculo y el flujo funcional estén disponibles. La selección del runner se respaldó comparando el CI que falló con el CI corregido. La distribución estimada concentra 30 de las 48 horas-persona en planificación/integración e implementación. El contraste del cálculo y la aceptación se asignaron a frentes distintos para contar con revisión independiente. [CI con fallo](https://github.com/jdaeL/ChronosEVM/actions/runs/49063530963) · [CI corregido](https://github.com/jdaeL/ChronosEVM/actions/runs/49063755896)

La evidencia permite establecer factibilidad técnica en un caso sintético y reconstruir las decisiones de gestión registradas. La desviación de esfuerzo sigue sin cuantificarse por falta de horas reales consolidadas. La aceptación humana del recorrido y la validación con usuarios externos quedan pendientes. En la versión IEEE, conservar las referencias existentes y vincular PR y CI con las entradas de repositorio y verificación ya previstas.

## 2. Guion para los cinco integrantes

**Orden de evidencias:** EDT y camino crítico → historial y especificación → cálculo independiente → demo → CI y aceptación. Cuando se describa un aporte personal, cada integrante usa el registro de lo que puede demostrar. Las asignaciones de revisión y aceptación se presentan con su estado al momento de exponer.

### 0:00–2:15 — Joe Daniel Flores Choquehuanca · Dirección y control

- **Explica:** objetivo del MVP, método híbrido, cinco paquetes EDT y dos rutas críticas. Distingue 26 horas laborables, 48 horas-persona estimadas y USD 932 de costo académico. Relaciona un cambio de gestión con su resultado, por ejemplo la decisión de fijar el entorno y verificarlo en CI.
- **Muestra:** la EDT y el diagrama de este informe. Abre solamente el corte de seguimiento o el PR si se necesita evidencia de la decisión. [Acta y seguimiento](https://github.com/jdaeL/ChronosEVM/blob/182cd41/docs/seguimiento.md) · [PR #1](https://github.com/jdaeL/ChronosEVM/pull/1)
- **Guion breve:** «La EDT organizó cinco entregables. Planificación y especificación se podían trabajar en paralelo, pero ambas habilitaban la implementación. A partir de ahí, el contraste EVM y la aceptación determinaban el cierre previsto. Las 48 horas-persona son nuestra línea base de esfuerzo».
- **Pase:** «Rommel muestra cómo esa especificación se convirtió en el MVP».

### 2:15–4:00 — Rommel Abraham Chambi Velazquez · Implementación

- **Explica:** qué problema aborda la app, qué implementó en `mvp-funcional` y cómo el contrato vinculó roles, acciones y pruebas. Usa como ejemplo que la aprobación de horas y la aceptación de tareas son acciones independientes.
- **Muestra:** un commit propio de la rama y una ruta o criterio asociado. Puede usar `8b57d4b` para el primer MVP y `8fe30d7` para la iteración. [Commits del PR](https://github.com/jdaeL/ChronosEVM/pull/1/commits) · [Contrato API v1.1](https://github.com/jdaeL/ChronosEVM/blob/296f225/docs/specs/api.md)
- **Guion breve:** «Implementé el recorrido de los dos roles en la rama del MVP. El colaborador imputa y solicita revisión. El PM decide sobre las horas y acepta la tarea por separado. Esa distinción permitió comprobar cuándo cambian AC y EV».
- **Pase:** «Joel compara la salida del sistema con el cálculo de referencia».

### 4:00–5:45 — Joel Isaias Condori Leon · Contraste EVM

- **Explica:** PV como presupuesto previsto a la fecha, EV como presupuesto de tareas aceptadas y AC como costo de horas aprobadas. Reproduce el corte del 8 de noviembre y aclara por qué EAC se obtiene con precisión completa.
- **Muestra:** su prueba de AC, las capturas de CA-01 a CA-05 y la tabla del cálculo manual o el fixture. [Evidencia de Joel](aceptacion.md#validación-manual-de-joel-condori-datos-y-evm) · [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2) Señala en pantalla **PV 4.000, EV 3.000, AC 3.500, CPI 0,86, SPI 0,75 y EAC USD 11.666,67**. Explica que `10.000 ÷ (3.000 ÷ 3.500) = 11.666,67` al redondear al final. [Cálculo manual](https://github.com/jdaeL/ChronosEVM/blob/296f225/docs/caso-manual.md) · [Fixture](https://github.com/jdaeL/ChronosEVM/blob/296f225/fixtures/evm-caso-referencia.json)
- **Guion breve:** «La tarea aceptada aporta USD 3.000 de EV y las horas aprobadas suman USD 3.500 de AC. Por eso el CPI queda por debajo de uno. Para proyectar el EAC conservamos el CPI completo y redondeamos al presentar».
- **Pase:** «Max muestra en la aplicación qué acciones producen esos cambios».

### 5:45–8:15 — Max Junior Soncco Mamani · Recorrido y trazabilidad

- **Explica:** el flujo que valida CA-02, CA-03 y CA-04. Con dos sesiones preparadas, muestra el registro o la solicitud de revisión del colaborador, la aprobación del PM y la aceptación de la tarea. Luego abre el corte del **8 de noviembre** del proyecto semilla para contrastar las cifras de Joel.
- **Muestra:** la demo local y, si se queda sin tiempo o falla el entorno, las capturas de colaborador, panel PM y Curva S. Para el recorrido en vivo usa un proyecto de ensayo y reserva el proyecto semilla para mostrar los cortes históricos. [Capturas del MVP](https://github.com/jdaeL/ChronosEVM/tree/296f225/docs/evidencias) · [Guion de demo del README](https://github.com/jdaeL/ChronosEVM/blob/296f225/README.md)
- **Guion breve:** «El registro queda pendiente hasta que el PM lo aprueba. Esa aprobación cambia AC. EV cambia cuando el PM acepta la tarea. Ahora abro el corte histórico para comparar el panel con la referencia».
- **Pase:** «Peter muestra cómo se comprobó que el resultado se puede reproducir».

### 8:15–10:00 — Peter Sebastian Zuñiga Villacorta · QA, aceptación y cierre

- **Explica:** qué verifican las 16 pruebas de la versión con el PR #2, cómo se validó la persistencia y cómo CI hace reproducible la entrega. Distingue la verificación técnica de la conformidad humana de los criterios CA-01 a CA-06.
- **Muestra:** el CI verde de Windows y Linux y la matriz. Joel registró CA-01 a CA-05. CA-06 conserva su estado pendiente hasta la revisión humana de arranque limpio, dos sesiones y reinicio. [CI del PR #2](https://github.com/jdaeL/ChronosEVM/pull/2/checks) · [Matriz de aceptación](aceptacion.md)
- **Guion breve:** «El mismo commit pasó instalación, tipos, pruebas, compilación y semilla en ambos sistemas. La verificación local comprobó dos sesiones y persistencia tras reiniciar. La matriz deja trazado el resultado por criterio».
- **Cierre:** «Entregamos un MVP reproducible y evidencia de cómo se planificó, verificó e integró».

## 3. Preparación del ensayo

- [ ] Joe abre la EDT, la figura de rutas críticas y el acta antes de compartir pantalla.
- [ ] Rommel elige su commit y un criterio de aceptación que pueda relacionar con el código.
- [ ] Joel recalcula el EAC y deja a un clic la fila del 8 de noviembre.
- [ ] Max deja preparadas las dos sesiones, el proyecto de ensayo y el proyecto semilla. Abre las capturas como respaldo.
- [ ] Peter abre CI y comprueba el estado actual de la matriz. Si ejecuta la aceptación independiente, registra el resultado.
- [ ] Cada integrante identifica una evidencia propia y su resultado. El tiempo oficial se confirma antes de cronometrar.

**Preguntas probables para el ensayo**

| Pregunta | Responde | Respuesta breve |
|---|---|---|
| ¿Cómo puede durar 26 horas si planificaron 48? | Joe | 26 horas son la duración de la secuencia crítica. 48 horas-persona suman el trabajo de los cinco, incluidas las actividades simultáneas. |
| ¿Qué pasa si una hora registrada sigue pendiente de aprobación? | Rommel | Queda registrada y todavía no contribuye al AC. La aceptación de una tarea se gestiona en una acción distinta. |
| ¿Por qué el EAC da 11.666,67? | Joel | Se divide el BAC entre el CPI completo. El 0,86 que aparece en pantalla ya está redondeado. |
| ¿Cómo se preserva un corte pasado cuando se aprueba una imputación nueva? | Max | Se toma la fecha de aprobación y se incluye el costo desde ese corte. El caso semilla permite recorrer fechas y comparar el resultado. |
| ¿Qué cubre CI y cómo reportaron lo pendiente? | Peter | CI verifica instalación, tipos, pruebas, build y semilla en Linux y Windows. La matriz registra aparte la aceptación humana por criterio. |
