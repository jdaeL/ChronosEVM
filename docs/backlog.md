# Backlog inicial

Los responsables se asignan por frente según el [plan](plan.md). El Project Lead convierte estas filas en issues y cierra nombres, revisores y horas en el [arranque](seguimiento.md). Las dependencias indican qué debe estar acordado o disponible para integrar.

| ID | Frente | Entregable verificable | Dependencias | Aceptación |
|---|---|---|---|---|
| CE-01 | Project Lead | Acta aprobada, tablero, línea base de horas/costo, riesgos y registro de cambios | Confirmación de los cinco | P2 |
| CE-02 | Producto y artículo | Caso sintético, referencia manual, protocolo de comparación y primera versión del método | Reglas de EVM acordadas | P1, P4, CA-04 |
| CE-03 | Datos y EVM | Proyecto, tareas, usuarios demo y activación de línea base persistente | CE-01 y contrato revisado | CA-01, CA-06 |
| CE-04 | Datos y EVM | Imputaciones, aprobación/rechazo, revisión y aceptación de tareas, con permisos en servidor | CE-03 | CA-02, CA-03 |
| CE-05 | Datos y EVM | Función de cálculo y consulta por corte, con pruebas de fechas, precisión y denominadores cero | Fixture y contrato acordados. Integración con CE-04 | CA-04, CA-05 |
| CE-06 | UX e integración | Formularios y panel en un recorrido completo con dos sesiones | Contrato para arrancar. CE-03 a CE-05 para integrar | CA-01 a CA-05 |
| CE-07 | QA y entrega | Workflow CI, prueba desde copia limpia, aceptación, README de ejecución y verificación del entorno de demo | Contrato para preparar pruebas. CE-06 para aceptación completa | P5, CA-01 a CA-06 |
| CE-08 | Project Lead y equipo | Dos cortes plan-real, decisiones correctivas y acta de cierre | CE-01. Segundo corte con resultados de CE-07 | P3, P5 |
| CE-09 | Producto y artículo, con los cinco | Artículo, evidencia individual y ensayo de defensa | Borrador en paralelo. Resultados de CE-02, CE-07 y CE-08 para cierre | P4, P6, P7, P8 |
| CE-10 | UX e integración | Curva S con PV, EV y AC acumulados | Solo si CE-07 completa el flujo obligatorio y el equipo aprueba capacidad | Alcance opcional |

**Primer punto de integración:** crear y activar un proyecto, imputar tiempo, aprobarlo, aceptar una tarea y consultar el corte. Se puede implementar el cálculo desde el inicio con el fixture y ensamblar la interfaz contra los acuerdos del contrato.
