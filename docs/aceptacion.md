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

GitHub Actions pasa en la rama ([ejecución](https://github.com/jdaeL/ChronosEVM/actions/runs/49046730607)).

## Pendiente de verificar a mano

- CA-06 completo: una persona distinta del autor sigue el [README](../README.md) desde una copia limpia en otro equipo.
- Demo en Codespaces.

## Capturas

- [Panel del PM, corte del 8 de noviembre](evidencias/panel-pm.png)
- [Curva S, corte del 30 de noviembre](evidencias/curva-s.png)
- [Vista del colaborador](evidencias/colaborador.png)
