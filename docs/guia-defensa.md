# Guía de defensa

Qué debe poder explicar cada frente, dónde mirarlo y una pregunta probable. Cada persona la completa con su aporte y evidencia reales.

| Frente | Entender | Dónde | Pregunta probable y respuesta corta |
|---|---|---|---|
| Project Lead | Línea base, cortes, cambios | [plan](plan.md), [seguimiento](seguimiento.md) | *¿Por qué la línea base queda fija?* Para que el PV de un corte pasado no cambie. |
| Producto y artículo | Caso, cálculo manual, artículo | [caso](caso-manual.md), [artículo](entregables/02_Articulo_IEEE_ChronosEVM.docx) | *¿Por qué EAC es 11,666.67 y no 11,627.91?* El CPI no se redondea antes de dividir. |
| Datos y EVM | Reglas y motor | [evm.ts](../src/server/evm.ts), [db.ts](../src/server/db.ts) | *¿Por qué centavos y BigInt?* Para no perder precisión con decimales binarios. |
| UX e integración | Recorrido de ambos roles | [main.ts](../src/web/main.ts) | *¿Quién decide los permisos?* El servidor; la interfaz solo oculta lo que no aplica. |
| QA y entrega | Pruebas, CI, copia limpia | [test/](../test/), [aceptación](aceptacion.md) | *¿Cómo se prueban fechas pasadas?* Las pruebas inyectan el reloj en el servidor. |

Orden sugerido: desviación y respuesta (Lead) → caso (Producto) → cálculo (Datos) → demo (UX) → pruebas y ejecución limpia (QA).
