# Especificación funcional del MVP · v1.0

## Actores y flujo

- **PM.** Crea un proyecto con una moneda, presupuesto base (BAC), fechas y tarifa de colaborador. Configura tareas con presupuesto asignado y fecha planificada, y activa la línea base. Revisa horas, acepta tareas y consulta los cortes.
- **Colaborador.** Entra con una cuenta de prueba, registra tiempo sobre una tarea que tiene asignada y la envía a revisión cuando termina.
- **Flujo de aceptación.** El PM activa la línea base → el colaborador imputa tiempo y solicita revisión → el PM aprueba o rechaza la imputación y acepta la tarea por separado → el panel presenta indicadores para la fecha seleccionada.

## Contrato inicial para implementar en paralelo

| Entidad | Datos mínimos | Reglas |
|---|---|---|
| Proyecto | ID, nombre, moneda, BAC, fechas, estado de línea base | BAC positivo. Una moneda por proyecto. Las fechas de las tareas quedan dentro de las del proyecto. |
| Tarea | ID, proyecto, título, responsable, presupuesto, fecha planificada, estado, fecha de aceptación | Presupuesto positivo. La suma de tareas iguala el BAC para activar la línea base. La línea base activa queda fija en el MVP para preservar el PV histórico. Estados `pendiente`, `en revisión` y `aceptada`. |
| Imputación | ID, tarea, autor, fecha de trabajo, minutos, tarifa congelada, estado, fecha de aprobación | Minutos enteros positivos. Se congela la tarifa vigente al registrar. Estados `pendiente`, `aprobada` y `rechazada`. Las decisiones son finales para este MVP. |
| Corte EVM | Fecha, moneda, BAC, PV, EV, AC, CV, SV, CPI, SPI y EAC | Se deriva de la línea base fija y de los eventos fechados. La consulta incluye eventos hasta el final del día en hora de Lima. |

Arquitectura de la línea base: **Node.js 22, TypeScript en el servidor, Express y SQLite**, con una interfaz de HTML, CSS y JavaScript modular servida desde la misma aplicación. Un solo repositorio, una base de datos local persistente y dos cuentas de demostración. El servidor verifica el rol y la pertenencia al proyecto en cada operación. Datos sintéticos para el entorno de demo y USD como moneda de la v1.0.

El [contrato API v1.0](api.md) fija la integración. Usar el [caso de referencia](../../fixtures/evm-caso-referencia.json) para las primeras pruebas.

## Reglas de cálculo

1. **PV.** Suma del presupuesto de las tareas con fecha planificada en el corte o antes. Para este MVP el presupuesto de cada tarea entra completo en su fecha planificada.
2. **EV.** Regla **0/100 %** por tarea, ponderada por su presupuesto. Se gana todo el presupuesto asignado cuando el PM acepta la tarea. Las aceptaciones posteriores al corte aparecen en cortes posteriores.
3. **AC.** Suma de costos de imputaciones aprobadas al corte, con fecha de trabajo hasta ese día. Costo por imputación = minutos ÷ 60 × tarifa congelada. Esta convención usa costo aprobado. Una aprobación tardía aparece desde la fecha en que se aprueba.
4. **Variaciones e índices.** `CV = EV − AC`, `SV = EV − PV`, `CPI = EV / AC`, `SPI = EV / PV` y `EAC = BAC / CPI` bajo el supuesto de que continúa la eficiencia de costos observada.
5. **Precisión y datos iniciales.** Persistir importes base y tarifas en centavos, usar aritmética decimal para costos e indicadores y mostrar dos decimales. CPI con AC = 0, SPI con PV = 0 y EAC con CPI indefinido o cero se muestran como **N/D**. EAC usa el CPI con precisión intermedia.

## Criterios de aceptación

| ID | Escenario | Resultado esperado |
|---|---|---|
| **CA-01** | El PM crea un proyecto de USD 10.000 con tareas de USD 3.000, 1.000 y 6.000. | Puede activar la línea base. Si el total de tareas difiere del BAC, la activación se rechaza con un mensaje claro. La línea base activa conserva presupuesto y fechas. |
| **CA-02** | El colaborador registra 35 h a USD 100/h y el PM las aprueba. Hay una imputación pendiente y otra rechazada. | La aprobada aporta USD 3.500 al AC. Pendientes y rechazadas aportan cero. Si la pendiente se aprueba después del corte, su costo aparece a partir de la fecha de aprobación. Un cambio posterior de tarifa conserva el costo original. El colaborador solo imputa en tareas asignadas y el servidor rechaza su intento de aprobar. |
| **CA-03** | El colaborador envía a revisión la tarea presupuestada en USD 3.000. El PM aprueba sus horas y luego acepta la tarea. | La aprobación cambia AC. EV sigue en cero hasta la aceptación, que añade USD 3.000. Una repetición de la aceptación conserva el registro original. |
| **CA-04** | Con el caso sintético, las tareas de USD 3.000 y 1.000 vencen el 8 de noviembre de 2026 y la de USD 6.000 vence el 22. Hasta el día 8 solo se acepta la primera y se aprueban USD 3.500 de costo. | Al 8 de noviembre, **PV 4.000, EV 3.000, AC 3.500, CV −500, SV −1.000, CPI 0,86, SPI 0,75 y EAC USD 11.666,67**. Si el día 9 se acepta la segunda tarea, el corte del día 8 conserva los mismos resultados. El corte del día 9 muestra EV de USD 4.000. |
| **CA-05** | Se consulta un corte sin PV ni AC, y otro con AC positivo y EV igual a cero. | En el primer corte CPI, SPI y EAC muestran N/D. En el segundo CPI muestra 0,00 y EAC muestra N/D. |
| **CA-06** | Una persona distinta del autor sigue el README desde una copia limpia y abre dos sesiones de prueba. | Puede iniciar la app, ejecutar las pruebas, repetir el recorrido entre PM y colaborador y recuperar los registros después de reiniciar el proceso. |

La versión se acepta cuando pasan CA-01 a CA-06, el equipo puede repetir la demo desde una copia limpia y todos los defectos que bloquean el flujo tienen resolución comprobada. GitHub Actions ejecuta instalación con dependencias fijadas, pruebas y build. **Codespaces es la opción de demo remota** si el equipo dispone de acceso y verifica el puerto reenviado. El mismo servidor se ejecuta localmente para la sustentación. GitHub Pages aloja contenido estático. [GitHub Codespaces](https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace) · [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
