# Mapa de requisitos y guion de demo por rol

**Responsable:** Max Junior Soncco Mamani (UX e integración) · **Actividades:** H e I del [plan de gestión](plan-gestion-proyectado.md) · **Revisor:** Datos y EVM

Se relaciona cada criterio de la [especificación](specs/mvp.md) con la pantalla donde se observa y la prueba que lo verifica. El detalle de código por requisito está en [pruebas](pruebas.md).

**Estado:** se recorrieron a mano CA-01 a CA-03 el 13 de diciembre de 2026, en Windows 11 y con dos sesiones, sobre `ed48cab`. CA-04, CA-05 y la persistencia de CA-06 se comprobaron después, con la versión de `feat/flujo-web`. Queda pendiente la instalación desde copia limpia de CA-06.

## 1. Mapa de requisitos

| ID | Rol y pantalla | Qué se hace | Qué se debe ver | Prueba automatizada | Resultado de la prueba manual |
|---|---|---|---|---|---|
| **CA-01** | PM · *Nuevo proyecto*, *Equipo* y *Tareas* | Crear un proyecto de 10,000 con tareas de 3,000 y 1,000. Activar. Agregar la de 6,000 y activar otra vez. | El primer intento se rechaza con los dos montos. El segundo activa la línea base y desaparecen *Quitar* y *Agregar tarea*. | `api.test.ts` · CA-01 | Conforme. Se rechazó [con 4,000 de 10,000](evidencias/Max/ca01-rechazo.png) y se activó al completar 10,000. |
| **CA-02** | Colaborador · *Registrar horas*. PM · *Horas* | Registrar 35 h a USD 100/h y otra imputación. Aprobar la primera y rechazar la segunda. | AC pasa de 0.00 a 3,500.00 solo con la aprobada. El colaborador no tiene botones para aprobar. | `api.test.ts` · CA-02 y CA-04 | Conforme. La imputación rechazada no sumó al AC. [35 h aprobadas cuestan 3,500](evidencias/Max/ca02-costo-3500.png). |
| **CA-03** | Colaborador · *Mis tareas*. PM · *Tareas* e *Indicadores* | Enviar la tarea a revisión. Aprobar sus horas. Aceptar la tarea. | Al aprobar cambia AC y EV sigue en 0.00. Al aceptar, EV sube a 3,000.00. | `api.test.ts` · CA-03 | Conforme. [Tras aceptar](evidencias/Max/ca03-panel-tras-aceptar.png): EV 3,000, AC 3,500, CPI 0.86 y SPI 0.75. |
| **CA-04** | PM · *Indicadores* del *Portal de comercio electrónico* | Consultar los cortes del 8 y del 9 de noviembre de 2026. | Día 8: PV 4,000, EV 3,000, AC 3,500, CPI 0.86, SPI 0.75, EAC 11,666.67. Día 9: EV 4,000. | `evm.test.ts` y `api.test.ts` · CA-04 | Conforme en el [corte del 8 de noviembre](evidencias/Max/ca04-corte-8-nov.png): PV 4,000, EV 3,000, AC 3,500, CPI 0.86 y SPI 0.75. Falta registrar el corte del 9. |
| **CA-05** | PM · *Indicadores* del *Portal de comercio electrónico* y del proyecto de ensayo | Consultar el corte del 1 de noviembre. En el ensayo, mirar el panel con horas aprobadas y sin tareas aceptadas. | Día 1: CPI, SPI y EAC en N/D. Ensayo: CPI 0.00 y EAC N/D. | `evm.test.ts` · CA-05 | Conforme en el corte sin PV ni AC: [CPI y SPI en N/D](evidencias/Max/ca05-nd.png), en el proyecto de ensayo al 8 de noviembre. Falta registrar el caso con AC positivo y EV cero. |
| **CA-06** | Los dos roles | Instalar desde una copia limpia, abrir dos sesiones, detener el servidor y volver a iniciarlo. | Los registros siguen después de reiniciar. | `api.test.ts` · CA-06 (reinicio) | Parcial. Se reinició el servidor y [los registros se conservaron](evidencias/Max/ca06-datos-tras-reinicio.png). Falta la copia limpia, en coordinación con QA. |

## 2. Hallazgos de la revisión de la interfaz

Se detectaron el 13 de diciembre de 2026 sobre `ed48cab`. U-1 a U-5 e I-1 se obtuvieron en un recorrido automatizado en Edge, asistido por IA. U-6 se encontró en el recorrido manual. Las correcciones de U-1 a U-5 se encuentran en la rama `feat/flujo-web`.

| N.º | Hallazgo | Efecto | Corrección | Reproducción manual |
|---|---|---|---|---|
| U-1 | El campo *Horas* traía un 1. Registrar solo 30 minutos guardaba 1 h 30 min. | Si el PM aprueba, AC queda inflado y CPI baja. A USD 100/h, cada caso suma USD 100 de más. | Campos vacíos y aviso si el total es cero. | Sí. Se escribieron solo 30 minutos y se guardó [1 h 30 min](evidencias/Max/u1-antes-1h30.png). |
| U-2 | CV y SV no distinguían valores favorables y desfavorables. | El panel señalaba solo CPI y SPI. | Verde desde cero, rojo si es negativo, sin color cuando el índice es N/D. | Corrección comprobada: [CV negativa en rojo](evidencias/Max/ca06-datos-tras-reinicio.png). |
| U-3 | El aviso flotante tapaba el valor de EAC durante unos segundos. | Ocultaba una cifra clave al consultar el corte. | El aviso aparece sobre la cabecera. | Pendiente |
| U-4 | Mensajes poco claros: «El campo minutes…» y «Failed to fetch». | La persona no sabe qué corregir. | Mensajes en español que dicen qué revisar. | Pendiente |
| U-5 | En un ancho de 390 px la tabla del corte recortaba los montos. | Había que deslizar la tabla para leerlos. | La tabla entra completa desde 360 px. | Pendiente |
| U-6 | El formato de fecha depende del idioma del navegador (mes/día/año) y un proyecto creado no se puede editar. | Es fácil invertir día y mes. Un proyecto con fechas equivocadas no admite las tareas previstas. | Sin cambio en esta versión: crear otro proyecto (regla 10 del [contrato](specs/api.md)). Revisar las fechas bajo el título antes de activar. | Sí, se encontró en el recorrido manual |
| I-1 | `npm ci` falla en una laptop con Windows sin Visual Studio: intenta compilar SQLite. | Bloquea el arranque desde copia limpia (CA-06, riesgo R2). | Funciona `npm ci --ignore-scripts`. Pendiente de que QA decida si se agrega al README. | Pendiente |

**Verificación de las correcciones:** se comprobaron tipos, 16 de 16 pruebas y compilación con Node.js 22.19.0. Se repitió el recorrido en Edge y se conservaron las cifras de referencia.

## 3. Guion de demo (2 min 30 s)

Este tramo se presenta de 5:45 a 8:15 de la exposición, con las diapositivas 7 y 8 de la presentación grupal.

**Preparar antes de exponer**

1. Iniciar la aplicación y abrir dos ventanas: PM en la normal y colaborador en la privada.
2. Crear un proyecto nuevo (BAC 10,000, fechas que incluyan el día de la exposición, tarifa 100). Comprobar las fechas bajo el título y que *Equipo* diga USD 100.00.
3. Agregar *Catálogo* 3,000 y *Carrito* 1,000 con la fecha del día, y *Pagos* 6,000 con una fecha posterior. Activar la línea base.
4. Dejar las capturas de respaldo abiertas.

| Tiempo | Rol | Acción | Mensaje que se transmite |
|---|---|---|---|
| 0:00 | — | Mostrar las dos ventanas. | La aplicación tiene dos roles. El colaborador registra su trabajo y el PM decide si cuenta. |
| 0:15 | Colaborador | Registrar 35 h en *Catálogo* y enviarla a revisión. | Las horas quedan pendientes y todavía no son costo del proyecto. |
| 0:45 | PM | *Actualizar*, *Horas*, aprobar. Abrir *Indicadores*. | Al aprobar, el costo real (AC) sube a 3,500. El valor ganado (EV) sigue en cero porque el PM aún no acepta el trabajo. |
| 1:20 | PM | *Tareas*, aceptar *Catálogo*. Volver a *Indicadores*. | Al aceptar, EV sube a 3,000. Son decisiones separadas: gastar horas no significa haber terminado. |
| 1:50 | PM | Abrir *Portal de comercio electrónico* con corte 2026-11-08. | CPI 0.86: cada dólar gastado produjo 86 centavos de valor. SPI 0.75: se ganó el 75 % de lo planificado. Las cifras coinciden con el cálculo de Joel. |
| 2:15 | — | Mostrar el hallazgo U-1 en este documento. | En la revisión se detectó que registrar 30 minutos guardaba 1 h 30 min, lo que infla AC y baja CPI. La corrección está en la rama `feat/flujo-web`. |
| 2:25 | — | Pasar la palabra. | A continuación se muestra cómo se comprobó que el resultado se puede reproducir. |

**Si falla la demo:** usar las capturas y seguir el mismo orden.

## 4. Preguntas probables

| Pregunta | Respuesta breve |
|---|---|
| ¿Por qué aprobar horas y aceptar tareas son acciones distintas? | Una mide costo (AC) y la otra avance (EV). Si fueran una sola, no se podría ver un sobrecosto. |
| ¿Qué pasa con un corte pasado si hoy se aprueban horas? | No cambia. El costo aparece desde la fecha de aprobación. |
| ¿Quién controla los permisos? | El servidor. La interfaz solo oculta lo que no corresponde al rol. |
| ¿Por qué algunos indicadores dicen N/D? | Habría que dividir entre cero: sin costo no hay CPI y sin plan a la fecha no hay SPI. |
| ¿Qué técnica de gestión se aplicó en este frente? | Trazabilidad de requisitos: cada criterio se sigue hasta su pantalla, su prueba y su resultado. Los defectos se registran con efecto y corrección. |
| ¿Hubo desviación en el frente de UX? | Sí. El acta asignaba 10 h para construir la interfaz. Se integró la versión implementada por Rommel y la proyección del frente pasó a 5 h de trazabilidad y revisión. |

## 5. Esfuerzo del frente: plan y real

| Concepto | Horas | Fuente |
|---|---:|---|
| Acta v1.0 | 10 | [Acta](seguimiento.md) |
| Plan actualizado | 5 | [Plan de gestión](plan-gestion-proyectado.md) |
| Prototipo, revisión, pruebas y documentación | 2.75 | Aproximado, según fechas de archivos e historial de Git del 12 y 13 de diciembre |
| Coordinación y revisión con el equipo | 2 a 3 | Aproximado, declarado por el responsable |
| **Real aproximado al 13 de diciembre, 20:45** | **4.75 a 5.75** | Suma de las dos filas anteriores |

El esfuerzo real queda cerca de las 5 h del plan actualizado y por debajo de las 10 h del acta. La diferencia con el acta se explica por el cambio de alcance del frente: de construir la interfaz se pasó a revisarla y documentar su trazabilidad.

## 6. Capturas de respaldo

En [evidencias/Max](evidencias/Max/), con datos sintéticos.

- [x] [Rechazo de la línea base](evidencias/Max/ca01-rechazo.png)
- [x] [Costo de 35 h a USD 100/h](evidencias/Max/ca02-costo-3500.png)
- [x] [Panel después de aceptar](evidencias/Max/ca03-panel-tras-aceptar.png)
- [x] [30 minutos guardados como 1 h 30 min](evidencias/Max/u1-antes-1h30.png)
- [x] [Corte de referencia del 8 de noviembre](evidencias/Max/ca04-corte-8-nov.png)
- [x] [Indicadores en N/D](evidencias/Max/ca05-nd.png)
- [x] [Datos conservados tras reiniciar](evidencias/Max/ca06-datos-tras-reinicio.png)
