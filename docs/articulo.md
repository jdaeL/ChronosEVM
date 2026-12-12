# Planificación y control de un MVP de valor ganado con desarrollo guiado por especificaciones: caso ChronosEVM

**Joe Daniel Flores Choquehuanca, Rommel Abraham Chambi Velazquez, Joel Isaias Condori Leon, Max Junior Soncco Mamani, Peter Sebastian Zuñiga Villacorta**
Universidad Nacional de San Agustín de Arequipa, Perú

> Borrador. Lo marcado **[COMPLETAR]** requiere registros reales del equipo. Las referencias vienen de la propuesta ampliada y deben revisarse contra la fuente antes de entregar. Pasar a la plantilla IEEE de conferencia.

**Resumen—[COMPLETAR al cierre: problema, método, resultado técnico, resultado de gestión y límite principal.]**

**Palabras clave—**gestión del valor ganado, control de costos, desarrollo guiado por especificaciones, enfoque híbrido.

## I. Introducción

En equipos de desarrollo pequeños, el avance suele registrarse en un tablero y el presupuesto en hojas de cálculo. Conciliar ambos a mano retrasa la detección de desviaciones. Este trabajo presenta ChronosEVM, un prototipo que une registro de horas, aprobación, aceptación de tareas e indicadores de valor ganado por fecha de corte, y se pregunta: ¿cómo se gestionó la entrega de ese MVP en un plazo de un fin de semana y qué evidencia deja ese control?

## II. Antecedentes

La gestión del valor ganado (EVM) compara el valor planificado, el ganado y el costo real para estimar el desempeño de un proyecto [1]. Aramali et al. señalan una desconexión entre la literatura y la aplicación industrial de EVM [2]. Sulaiman et al. propusieron una adaptación a Scrum [3]. La gestión híbrida combina técnicas predictivas y ágiles [4]. Flyvbjerg et al. encontraron que los sobrecostos en proyectos de TI tienen colas gruesas, lo que respalda un seguimiento continuo [5].

## III. Método

**A. Especificación primero.** Antes de programar se fijaron actores, reglas de cálculo, contrato de integración y seis criterios de aceptación (CA-01 a CA-06), con un caso numérico de referencia. Cada criterio se tradujo en pruebas.

**B. Reglas del modelo.** PV suma el presupuesto de las tareas planificadas hasta el corte. EV usa la regla 0/100: la tarea aporta su presupuesto cuando el PM la acepta. AC suma las horas aprobadas hasta el corte a la tarifa congelada al registrarlas. EAC = BAC/CPI. Los índices sin denominador se informan como no disponibles.

**C. Arquitectura.** Aplicación en Node.js y TypeScript con Express, SQLite y una interfaz web servida por el mismo proceso. El motor de cálculo es una función pura que usa fracciones enteras y redondea solo en la salida.

**D. Gestión.** Línea base, reparto en cinco frentes y dos cortes de control. **[COMPLETAR: horas planificadas, tarifas simuladas, tablero y criterio de cambios realmente usados.]**

**E. Validación.** Pruebas automatizadas del motor y del flujo, y comparación con el cálculo manual de un caso sintético.

## IV. Resultados

**A. Producto.** El flujo obligatorio funciona con dos roles y se añadió la Curva S. Pasan 14 pruebas automatizadas que cubren CA-01 a CA-05 y la persistencia de CA-06.

TABLA I. CASO DE REFERENCIA (USD)

| Corte | PV | EV | AC | CV | SV | CPI | SPI | EAC |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 8 nov | 4,000 | 3,000 | 3,500 | −500 | −1,000 | 0.86 | 0.75 | 11,666.67 |
| 9 nov | 4,000 | 4,000 | 3,500 | 500 | 0 | 1.14 | 1.00 | 8,750.00 |

Las 16 cifras de la aplicación coinciden con el cálculo manual. El corte del 8 no cambia con las aceptaciones y aprobaciones posteriores.

**B. Gestión. [COMPLETAR]**

TABLA II. SEGUIMIENTO PLAN-REAL DEL EQUIPO

| Corte | Horas plan / real | Entregables previstos / aceptados | Desviación y causa | Decisión |
|---|---|---|---|---|
| Sábado | | | | |
| Domingo | | | | |

## V. Discusión y conclusiones

El caso muestra una limitación de la regla 0/100 combinada con costo aprobado: el 9 de noviembre una tarea ya aporta EV mientras sus horas siguen pendientes, por lo que el CPI de 1.14 es optimista. Aprobar esas 2 h lo baja a 1.08. El control por fechas exige que la aprobación de horas sea oportuna.

**[COMPLETAR: desviaciones del equipo, correcciones aplicadas y lección aprendida.]**

Límites: datos sintéticos, un caso, sin usuarios externos, plazo muy corto y sin medición de tiempo de conciliación. La necesidad de mercado y la viabilidad comercial siguen como hipótesis.

## Referencias

[1] Project Management Institute, *A Guide to the Project Management Body of Knowledge (PMBOK Guide)*, 7th ed. Newtown Square, PA, USA: PMI, 2021.

[2] V. Aramali, H. Sanboskani, G. E. Gibson Jr., M. El Asmar, and N. Cho, "Forward-looking state-of-the-art review on earned value management systems: The disconnect between academia and industry," *J. Manage. Eng.*, vol. 38, no. 3, 2022, doi: 10.1061/(ASCE)ME.1943-5479.0001019.

[3] T. Sulaiman, B. Barton, and T. Blackburn, "AgileEVM—Earned value management in Scrum projects," in *Proc. AGILE 2006 Conf.*, 2006, pp. 7–16, doi: 10.1109/AGILE.2006.15.

[4] J. Reiff and D. Schlegel, "Hybrid project management – a systematic literature review," *Int. J. Inf. Syst. Project Manage.*, vol. 10, no. 2, pp. 45–63, 2022, doi: 10.12821/ijispm100203.

[5] B. Flyvbjerg, A. Budzier, J. S. Lee, M. Keil, D. Lunn, and D. W. Bester, "The empirical reality of IT project cost overruns: Discovering a power-law distribution," *J. Manage. Inf. Syst.*, vol. 39, no. 3, pp. 607–639, 2022, doi: 10.1080/07421222.2022.2096544.
