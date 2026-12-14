# Plan e informe de pruebas

Estructura inspirada en ISO/IEC/IEEE 29119-3.

## Alcance y entorno

Motor EVM, API, permisos, persistencia e interfaz de los dos roles. Ejecutado el 12 de diciembre de 2026 en Windows 11, Node.js 22.19 y Microsoft Edge.

## Niveles

| Nivel | Cómo se ejecuta |
|---|---|
| Unitarias del motor | `npm test` (`test/evm.test.ts`) |
| Aceptación contra la API, con reloj simulado | `npm test` (`test/api.test.ts`) |
| Recorrido por la interfaz con dos sesiones | Ejecución asistida en Edge; no forma parte del repositorio |
| Accesibilidad automática | axe-core 4.14.1, reglas WCAG 2.0 a 2.2 niveles A y AA; no forma parte del repositorio |

## Trazabilidad

| Requisito | Código | Prueba |
|---|---|---|
| CA-01 línea base | `app.ts`, ruta `baseline/activate` | `api.test.ts` CA-01 |
| CA-02 costo aprobado y permisos | `app.ts`, rutas de horas; `evm.ts` | `api.test.ts` CA-02 y CA-04 |
| CA-03 aceptación | `app.ts`, rutas `submit` y `accept` | `api.test.ts` CA-03 |
| CA-04 cifras y cortes estables | `evm.ts` | `evm.test.ts` y `api.test.ts` CA-04 |
| CA-05 denominadores cero | `evm.ts` | `evm.test.ts` CA-05 |
| CA-06 persistencia | `db.ts` | `api.test.ts` CA-06 |
| Precisión y hora de Lima | `evm.ts`, `dates.ts` | `evm.test.ts` |
| Bloqueo de intentos | `app.ts`, ruta `session` | `api.test.ts` |

## Resultados

| Prueba | Resultado |
|---|---|
| Automatizadas | 16 de 16 pasan en la revisión `7233698` con Node.js 22.19.0. La revisión inicial de `296f225` tenía 15 de 15. |
| Recorrido por la interfaz | Reproduce PV 4,000, EV 3,000, AC 3,500, CPI 0.86, SPI 0.75 y EAC 11,666.67 |
| Accesibilidad | 0 incumplimientos en 8 vistas (inicio, proyecto nuevo, equipo, diálogo, colaborador, horas, indicadores en tema claro y oscuro) |
| Pantalla de 390 px | Sin desplazamiento horizontal de página |

GitHub Actions ejecutó con éxito instalación, tipos, pruebas y build en la rama `mvp-funcional` ([ejecución](https://github.com/jdaeL/ChronosEVM/actions/runs/49046730607)).

Una herramienta automática solo detecta una parte de los problemas de accesibilidad.

Joel Condori verificó manualmente CA-01 a CA-05 en Codespaces. La [matriz](aceptacion.md) enlaza las capturas. La verificación técnica de CA-06 se repitió en una copia limpia en Windows.

## Pendiente

- Repetición de CA-06 por otra persona en otro equipo.
- Prueba en Codespaces.
- Revisión con teclado y lector de pantalla por una persona.
- Prueba de uso con usuarios.
