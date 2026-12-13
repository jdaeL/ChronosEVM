# Instrucciones para trabajar en ChronosEVM

- Antes de implementar, lee el issue, [las reglas del MVP](docs/specs/mvp.md) y el [contrato API vigente](docs/specs/api.md). Las [órdenes de arranque](docs/tareas-paralelas.md) conservan el reparto original. El responsable humano confirma cambios a la línea base.
- Trabaja en la rama de tu tarea. Coordina si necesitas modificar archivos de otro frente. Conserva el alcance acordado en el issue.
- El caso de [referencia EVM](fixtures/evm-caso-referencia.json) sirve para contrastar las cifras. Si cambian reglas o datos del contrato, actualiza la especificación y las pruebas afectadas en el mismo PR e indica la decisión en el seguimiento.
- Al entregar, indica el criterio CA que cubres, cómo verificaste el resultado y qué queda pendiente. Un integrante distinto del autor revisa el PR.
- Usa datos sintéticos para demos y pruebas. Mantén las credenciales locales fuera de Git.
