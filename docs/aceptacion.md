# Matriz de aceptación

Las pruebas automatizadas se ejecutan con `npm test`. La columna **Validó** la llena quien repita el escenario a mano.

| ID | Escenario | Prueba automatizada | Resultado automatizado | Validó (persona y fecha) |
|---|---|---|---|---|
| CA-01 | Proyecto, BAC descuadrado y línea base fija | `api.test.ts` · CA-01 | Pasa | |
| CA-02 | AC solo con horas aprobadas, tarifa congelada, permisos | `api.test.ts` · CA-02 y CA-04 | Pasa | |
| CA-03 | Aprobar cambia AC, aceptar cambia EV, repetir conserva | `api.test.ts` · CA-03 | Pasa | |
| CA-04 | Cifras de referencia y cortes pasados estables | `evm.test.ts` y `api.test.ts` · CA-04 | Pasa | |
| CA-05 | Denominadores cero como N/D | `evm.test.ts` · CA-05 | Pasa | |
| CA-06 | Copia limpia, dos sesiones, datos tras reiniciar | `api.test.ts` · CA-06 (reinicio) | Pasa la persistencia | |

## Verificación técnica independiente del candidato

Se partió de una copia limpia con Node.js 22.19.0 en Windows. Pasaron instalación, verificación de tipos, **15/15 pruebas**, compilación y carga de la semilla.

El recorrido automatizado en Edge 159 abrió dos contextos de navegador con sesiones separadas y una base inicialmente vacía. Validó el rechazo del BAC descuadrado, activación, imputación pendiente, aprobación, restricción de acceso del colaborador, aceptación de la tarea y carga de la Curva S. El corte reprodujo los ocho indicadores de referencia y conservó los registros después de detener y volver a iniciar el servidor. El motor y la API cubren además denominadores cero, tarifa histórica y estabilidad de cortes anteriores.

El 13 de diciembre se repitió el recorrido desde `main` (`296f225`) con Node 22.19.0, Edge y una base de prueba separada. Pasaron los 15 tests. Se comprobó el flujo de los dos roles, el rechazo del BAC descuadrado, la Curva S, ocho indicadores y la persistencia tras reinicio. La base semilla de la demo quedó preparada y se verificó el corte del 8 de noviembre. [CI de main en Linux y Windows](https://github.com/jdaeL/ChronosEVM/actions/runs/49064364349)

## Pendiente de verificar a mano

- Un integrante distinto del autor repite el recorrido siguiendo el [README](../README.md) y registra su nombre, fecha y resultado en la tabla. Esta conformidad humana completa la evidencia de entrega.
- Confirmar la demo en Codespaces si se utiliza para la sustentación.

## Capturas

- [Panel del PM, corte del 8 de noviembre](evidencias/panel-pm.png)
- [Curva S, corte del 30 de noviembre](evidencias/curva-s.png)
- [Vista del colaborador](evidencias/colaborador.png)
