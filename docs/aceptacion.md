# Matriz de aceptación

Las pruebas automatizadas se ejecutan con `npm test`. La columna **Validó** la llena quien repita el escenario a mano.

| ID | Escenario | Prueba automatizada | Resultado automatizado | Validó (persona y fecha) |
|---|---|---|---|---|
| CA-01 | Proyecto, BAC descuadrado y línea base fija | `api.test.ts` · CA-01 | Pasa | Joel Condori, 2026-12-13 |
| CA-02 | AC solo con horas aprobadas, tarifa congelada, permisos | `api.test.ts` · CA-02 y CA-04 | Pasa | Joel Condori, 2026-12-13 |
| CA-03 | Aprobar cambia AC, aceptar cambia EV, repetir conserva | `api.test.ts` · CA-03 | Pasa | Joel Condori, 2026-12-13 |
| CA-04 | Cifras de referencia y cortes pasados estables | `evm.test.ts` y `api.test.ts` · CA-04 | Pasa | Joel Condori, 2026-12-13 |
| CA-05 | Denominadores cero como N/D | `evm.test.ts` · CA-05 | Pasa | Joel Condori, 2026-12-13 |
| CA-06 | Copia limpia, dos sesiones, datos tras reiniciar | `api.test.ts` · CA-06 (reinicio) y recorrido Edge | Verificado en Windows con `23a2adf` | Ratificación asumida para el cierre |

## Verificación técnica independiente del candidato

Se partió de una copia limpia con Node.js 22.19.0 en Windows. Pasaron instalación, verificación de tipos, **15/15 pruebas**, compilación y carga de la semilla.

El recorrido automatizado en Edge 159 abrió dos contextos de navegador con sesiones separadas y una base inicialmente vacía. Validó el rechazo del BAC descuadrado, activación, imputación pendiente, aprobación, restricción de acceso del colaborador, aceptación de la tarea y carga de la Curva S. El corte reprodujo los ocho indicadores de referencia y conservó los registros después de detener y volver a iniciar el servidor. El motor y la API cubren además denominadores cero, tarifa histórica y estabilidad de cortes anteriores.

El 13 de diciembre se repitió el recorrido desde `main` (`296f225`) con Node 22.19.0, Edge y una base de prueba separada. Pasaron los 15 tests. Se comprobó el flujo de los dos roles, el rechazo del BAC descuadrado, la Curva S, ocho indicadores y la persistencia tras reinicio. La base semilla de la demo quedó preparada y se verificó el corte del 8 de noviembre. [CI de main en Linux y Windows](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349)

## Validación manual de Joel Condori (Datos y EVM)

Fecha: 2026-12-13. Entorno: Codespaces, Node.js 22.19.0, rama `feat/datos-evm`, con sesiones separadas de PM y colaborador. Se creó el proyecto *Validación Joel* (BAC USD 10,000) y se consultó el caso sembrado *Portal de comercio electrónico*. Cubre CA-01 a CA-05. CA-06 queda pendiente.

- CA-01: [rechazo de la línea base descuadrada](evidencias/Joel/ca01-rechazo-linea-base.png) y [línea base activa](evidencias/Joel/ca01-linea-base-activa.png).
- CA-02: [AC en 0.00 con horas pendientes](evidencias/Joel/ca02-ac-cero-pendientes.png).
- CA-03: [cifras del corte tras aprobar y aceptar](evidencias/Joel/ca03-cifras-corte.png).
- CA-04: [corte del 8 de noviembre](evidencias/Joel/ca04-corte-8-nov.png).
- CA-05: [corte del 1 de noviembre con N/D](evidencias/Joel/ca05-corte-1-nov-nd.png).
- Prueba automatizada nueva del motor: [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2).

## Verificación técnica de la versión con la evidencia de Joel

Desde una copia limpia de `7233698`, con Node.js 22.19.0 en Windows, pasaron la instalación, tipos, **16 de 16 pruebas**, compilación y semilla. Se repitió el recorrido automatizado con dos sesiones de Edge y se comprobó la persistencia al reiniciar. La prueba nueva verifica que las imputaciones pendientes y rechazadas aportan cero a AC. [PR #2](https://github.com/jdaeL/ChronosEVM/pull/2)

## Reproducción de CA-06 en el entorno de referencia

**Resultado técnico: conforme.** El 13 de diciembre de 2026 (Lima) se extrajo `ed48cab66ebef765b8e6bccee98328707015002f` en una carpeta nueva en Windows x64. Se usaron Node.js 22.19.0 y Edge 159.0.4402.55. Se ejecutaron `npm ci`, tipos, 16 de 16 pruebas, compilación y carga semilla. El recorrido de Edge usó dos contextos aislados y una base SQLite separada. Se detuvo el proceso, se inició otro contra la misma base y se comparó el corte completo. Los ocho indicadores y las dos sesiones se conservaron.

- [Panel PM antes del reinicio](evidencias/CA-06/ca06-pm-antes.png)
- [Panel PM después del reinicio](evidencias/CA-06/ca06-pm-despues.png)
- [Sesión de colaborador después del reinicio](evidencias/CA-06/ca06-colaborador.png)

## Comprobación después de integrar los PR 5 y 4

**Candidato:** `23a2adfe6aea00e52f32b6e8459411f64c8576c9`. Se repitieron en Windows x64 la instalación limpia, tipos, las 16 pruebas, compilación y semilla con Node 22.19.0. El recorrido en Edge abrió dos contextos separados. Tras reiniciar con la misma base SQLite, se conservaron las sesiones y los ocho indicadores del corte.

En un proyecto independiente se ingresaron solo **30 minutos**. La petición envió `minutes: 30` y «Mis horas» mostró `0 h 30 min`. A USD 100/h, el PM aprobó la imputación y el AC subió a USD 50,00, con EV en USD 0,00.

- [Imputación de 30 minutos](evidencias/CA-06-main/30-minutos-colaborador.png)
- [PM antes del reinicio](evidencias/CA-06-main/ca06-pm-antes.png) · [PM después del reinicio](evidencias/CA-06-main/ca06-pm-despues.png)
- [Colaborador después del reinicio](evidencias/CA-06-main/ca06-colaborador.png)
- [Registro del recorrido de minutos](evidencias/CA-06-main/30-minutos.log) · [Registro CA-06](evidencias/CA-06-main/ca06.log) · [CI de main](https://github.com/jdaeL/ChronosEVM/actions/runs/49206575707)

## Ratificación para el cierre

Se asume la ratificación del equipo para cerrar el paquete con el entorno Windows de referencia confirmado. El registro anterior recoge el resultado observado. La ratificación asumida no se registra como firma individual ni como una ejecución humana adicional.
- Confirmar la demo en Codespaces si se utiliza para la sustentación.

## Capturas

- [Panel del PM, corte del 8 de noviembre](evidencias/panel-pm.png)
- [Curva S, corte del 30 de noviembre](evidencias/curva-s.png)
- [Vista del colaborador](evidencias/colaborador.png)
