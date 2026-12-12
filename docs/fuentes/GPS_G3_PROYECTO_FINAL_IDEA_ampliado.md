### UNIVERSIDAD NACIONAL DE SAN AGUSTÍN

### FACULTAD DE INGENIERÍA DE PRODUCCIÓN Y SERVICIOS

### ESCUELA PROFESIONAL DE INGENIERÍA DE SISTEMAS

*DISEÑO Y PLANIFICACIÓN DE UNA PLATAFORMA WEB PARA EL CONTROL* *PRESUPUESTARIO Y SEGUIMIENTO DE VALOR GANADO EN PROYECTOS DE SOFTWARE*

### Asignatura: GESTIÓN DE PROYECTOS DE SOFTWARE

### Mg. Jesús Martín Silva Fernandez

|Estudiantes|
|---|
|Joe Daniel Flores Choquehuanca|
|Rommel Abraham Chambi Velazquez|
|Joel Isaias Condori Leon|
|Max Junior Soncco Mamani|
|Peter Sebastian Zuñiga Villacorta|

### Arequipa, Perú — 2026

-- page 1 --

## DISEÑO Y PLANIFICACIÓN DE UNA PLATAFORMA WEB PARA EL CONTROL PRESUPUESTARIO Y SEGUIMIENTO DE VALOR

## GANADO EN PROYECTOS DE SOFTWARE

**Resumen—**El control financiero y el seguimiento del esfuerzo en pequeñas y medianas consultoras de desarrollo de software suelen ejecutarse de forma desarticulada, utilizando herramientas aisladas para la gestión de tareas y hojas de cálculo para el control presupuestario. Esta fragmentación ocasiona desviaciones tardías en costes y cronogramas, erosionando el margen de rentabilidad operativa. El presente informe técnico establece la formulación, delimitación de alcance y planificación preliminar para el desarrollo de una plataforma web enfocada en el seguimiento de horas imputadas, control de presupuestos y cálculo automatizado de métricas de Gestión del Valor Ganado (EVM). Se justifica la adopción de un marco metodológico híbrido que integra la gobernanza predictiva de la guía PMBOK con la ejecución iterativa e incremental de Scrum. Asimismo, se definen la Estructura de Desglose del Trabajo (EDT/WBS), el modelo de estimación financiera preliminar y la matriz de riesgos técnicos y de gestión para garantizar la viabilidad del Producto Mínimo Viable (MVP) dentro del ciclo académico.

**Palabras Clave—**Gestión de Proyectos de Software, Gestión del Valor Ganado (EVM), Enfoque Híbrido, PMBOK, Scrum, Control de Costes, Alcance del Proyecto.

-- page 2 --

# I. INTRODUCCIÓN

La industria del desarrollo de software a medida se caracteriza por una alta incertidumbre técnica y volatilidad en los requisitos, factores que impactan directamente en el cumplimiento de las líneas base de tiempo y coste [1]. Según reportes de la industria como el *CHAOS Report* del Standish Group, un porcentaje significativo de los proyectos tecnológicos experimenta sobrecostes o retrasos debido a una deficiente visibilidad en tiempo real sobre el consumo de recursos frente al avance real del producto [2].

En las pequeñas y medianas agencias de desarrollo (*software boutiques*), existe una brecha operativa recurrente: los equipos técnicos registran su avance en herramientas de gestión de flujo (como Jira, Trello o GitHub Projects), mientras que la dirección de proyectos evalúa la salud financiera en hojas de cálculo estáticas al cierre de cada mes. Esta desconexión impide detectar desviaciones de forma temprana.

El presente documento define y fundamenta la fase de iniciación y planificación preliminar del proyecto denominado **ChronosEVM** (Plataforma de Seguimiento de Horas, Costes y Rentabilidad de Proyectos). El propósito de este informe es delimitar rigurosamente las fronteras del sistema, justificar las decisiones metodológicas y tecnológicas adoptadas por el equipo, y establecer los artefactos de línea base que regirán el ciclo de vida del proyecto durante la asignatura de Gestión de Proyectos de Software.

# II. ESTADO DEL ARTE

Esta sección revisa la evidencia disponible sobre (i) las desviaciones de coste y alcance en proyectos de software, (ii) la Gestión del Valor Ganado (EVM) y su adaptación a entornos ágiles, y (iii) los enfoques híbridos y el uso de herramientas de gestión en organizaciones pequeñas, con el fin de situar ChronosEVM frente a lo ya investigado.

A. Desviaciones de Coste y Alcance en Proyectos de Software Las cifras del CHAOS Report [2] han sido muy citadas, pero también cuestionadas. Jørgensen y Moløkken-Østvold concluyen que el sobrecoste medio del 189 % reportado en 1994 es probablemente demasiado alto para representar a los proyectos de software típicos [3]. Por su parte, Eveleens y Verhoef aplicaron las definiciones de Standish a 5.457 pronósticos de 1.211 proyectos reales y observaron que las cifras no reflejaban la realidad de sus casos de estudio [4]. Con esa cautela, la evidencia más reciente resulta más informativa: Flyvbjerg et al. analizaron 5.392 proyectos de TI y encontraron que los sobrecostes siguen una distribución de ley de potencias, con una cola gruesa de proyectos con desviaciones extremas, por lo que suponer distribuciones casi normales subestima la probabilidad de grandes sobrecostes [5]. Este hallazgo refuerza la pertinencia de un monitoreo continuo de las desviaciones, en lugar de depender de promedios o de revisiones mensuales.

-- page 3 --

En cuanto al alcance, Komal et al. combinaron una revisión sistemática con entrevistas a expertos y encontraron que los factores de corrupción del alcance (*scope creep*) se asocian negativamente con el éxito de los proyectos de software, con especial atención a las pymes del sector [6]. Esto respalda la delimitación estricta del alcance adoptada en la Sección IV de este informe.

B. Gestión del Valor Ganado (EVM) en Proyectos de Software Aramali et al. realizaron una revisión de la literatura sobre EVM y sus sistemas (EVMS): identificaron 600 publicaciones desde el origen del concepto en 1962, de las cuales analizaron en detalle 160 de la última década, y señalaron una desconexión entre la academia y la industria en su aplicación [7]. En el ámbito del software ágil, Sulaiman et al. propusieron AgileEVM, un conjunto simplificado de cálculos de valor ganado adaptado a las métricas de Scrum, cuya relación matemática con los métodos de *burndown* demostraron y cuya utilidad evaluaron en dos proyectos [8]. Este antecedente es directamente relevante para ChronosEVM, cuyo modelo de datos (Anexo E) registra tanto puntos de historia como el porcentaje de avance de cada tarea para calcular el valor ganado.
C. Enfoques Ágiles, Híbridos y Herramientas en Organizaciones Pequeñas Dybå y Dingsøyr revisaron sistemáticamente los estudios empíricos sobre desarrollo ágil: de 1.996 estudios identificados, solo 36 eran empíricos, y concluyeron que se necesitan más y mejores estudios dentro de una agenda común de investigación [9]. Respecto a la combinación con enfoques tradicionales, Reiff y Schlegel presentan una revisión sistemática de la gestión híbrida, entendida como la combinación de técnicas tradicionales y ágiles para aprovechar las fortalezas de cada una, y discuten cuatro metodologías híbridas junto con sus beneficios, desafíos y prerrequisitos [10]. Este es el marco adoptado en el presente proyecto: la gobernanza predictiva del PMBOK [1] junto con la ejecución iterativa de Scrum [11]. En lo referente a las herramientas, Murphy y Ledwith, a partir de una encuesta a pymes irlandesas de alta tecnología, hallaron que las herramientas y técnicas de gestión de proyectos se utilizan en grado limitado [12].
D. Síntesis y Posicionamiento de ChronosEVM En síntesis, las fuentes revisadas indican que (i) las desviaciones de coste en proyectos de TI son frecuentes y de cola gruesa [5]; (ii) el *scope creep* afecta negativamente el éxito de los proyectos [6]; (iii) EVM puede adaptarse a Scrum mediante métricas propias del marco [8]; y (iv) las organizaciones pequeñas utilizan de forma limitada las herramientas de gestión [12]. En coherencia con los textos de referencia de ingeniería de software, que tratan la planificación, la estimación y el control como parte del proceso de desarrollo [13], [14], ChronosEVM propone integrar en una sola plataforma el registro de

-- page 4 --

horas y el cálculo automático de métricas EVM para equipos pequeños, sin pretender sustituir los marcos metodológicos citados. Esta síntesis se limita a las fuentes revisadas y no constituye una revisión sistemática exhaustiva.

# III. FORMULACIÓN DEL PROBLEMA Y JUSTIFICACIÓN

A. Planteamiento del Problema En los entornos de desarrollo por encargo o consultoría, la rentabilidad depende de la relación entre las horas-hombre presupuestadas (según el rol y tarifa de cada especialista) y el esfuerzo real invertido en cada entregable. Actualmente, las organizaciones pequeñas enfrentan dos extremos:
1. **Herramientas de *Time Tracking* simples (ej. Clockify, Toggl):** Registran el tiempo invertido, pero carecen de modelos nativos de análisis de Valor Ganado (*Earned Value Management*- EVM) que crucen el avance físico o por puntos de historia con el presupuesto consumido.
2. **Sistemas ERP corporativos (ej. SAP, Microsoft Project Server):** Poseen capacidades financieras completas, pero su coste de licenciamiento y curva de configuración resultan inviables para equipos ágiles de 5 a 25 personas.
B. Justificación en el Área de Gestión de Proyectos El desarrollo de **ChronosEVM** como proyecto de curso posee una doble justificación académica y práctica: **Alineación con áreas de conocimiento del PMBOK:** El dominio del problema obliga al equipo a modelar computacionalmente los procesos de *Gestión del Alcance, Gestión del Cronograma y* *Gestión de los Costos* [1]. **Trazabilidad empírica:** El sistema desarrollado podrá ser utilizado por el propio equipo del curso para auditar su desempeño, aplicando el concepto de *dogfooding* (uso interno del propio software para validar su calidad y utilidad).
# IV. DELIMITACIÓN Y GESTIÓN DEL ALCANCE

Para mitigar el riesgo de corrupción del alcance (*scope creep*), uno de los principales factores de fracaso en proyectos académicos con restricción de tiempo fijo, se establece una delimitación estricta mediante objetivos SMART y una matriz de inclusión/exclusión.

-- page 5 --

A. Objetivos del Proyecto **Objetivo General:** Desarrollar y desplegar un Producto Mínimo Viable (MVP) de una aplicación web para la gestión de horas, costes y métricas EVM en proyectos de software, cumpliendo con un plazo máximo de 12 semanas y manteniendo un Índice de Desempeño del Cronograma (*SPI* ≥ 0.90). **Objetivos Específicos:**
1. Diseñar y documentar el 100% de los artefactos de gestión (Project Charter, EDT, Backlog, Plan de Riesgos) en las primeras 3 semanas del ciclo.
2. Implementar un motor de cálculo financiero capaz de procesar y visualizar en tiempo real las métricas *PV, EV, AC, CPI* y *SPI* con un margen de error aritmético del 0%.
3. Ejecutar 3 Sprints de desarrollo bajo el marco Scrum, alcanzando una cobertura de pruebas unitarias en la lógica de negocio superior al 75%.
B. Límites del Alcance (In-Scope vs. Out-of-Scope) La Tabla I detalla las funcionalidades que conforman la línea base del alcance frente a aquellas excluidas explícitamente para fases posteriores. **TABLA I. MATRIZ DE DELIMITACIÓN DEL ALCANCE DEL MVP**

|Módulo / Dimensión|Dentro del Alcance (In-Scope)|Fuera del Alcance (Out-of-Scope)|
|---|---|---|
|Gestión de Proyectos y Presupuesto|Creación de proyectos, asignación de presupuesto base (BAC), configuración de tarifas por rol/hora y definición de hitos/paquetes.|Gestión multi-moneda con tipos de cambio dinámicos en tiempo real o contabilidad multimarca.|
|Registro de Esfuerzo (Time Tracking)|Imputación manual de horas por tarea/historia, temporizador básico en navegador y flujo de aprobación de horas por el PM.|Aplicaciones nativas móviles (iOS/Android) o agentes de escritorio con captura automática de pantalla.|
|Control Financiero y EVM|Cálculo automático de PV, EV, AC, CV, SV, CPI, SPI y EAC. Alertas visuales mediante semáforos de desviación.|Integración con sistemas de facturación electrónica tributaria (SUNAT) o pasarelas de pago bancarias.|
|Reportes y Analítica|Dashboard interactivo con curvas "S" de Valor Ganado, distribución de costes por rol y exportación de resumen en PDF/CSV.|Modelos predictivos basados en Inteligencia Artificial o Machine Learning para proyecciones complejas.|
|Seguridad y Roles|Autenticación JWT y control de acceso basado en 3 roles: Project Manager (Admin), Colaborador (Dev) y Cliente (Lectura).|Integración con directorios corporativos externos mediante SAML/LDAP empresarial.|

-- page 6 --

# V. METODOLOGÍA DE GESTIÓN Y ARQUITECTURA DE TRABAJO

A. Justificación del Enfoque Híbrido (PMBOK + Scrum) Se ha seleccionado una metodología de gestión **híbrida** [1], [11]. Esta decisión se fundamenta en la naturaleza dual del entorno académico:
1. **Marco Predictivo (PMBOK 6ta/7ma Ed.):** Las fechas de entregas parciales, exámenes y cierre de semestre son inamovibles (restricción temporal rígida). Por ello, la iniciación, la línea base del alcance (EDT), la matriz de riesgos y el control de costes se gestionan mediante procesos formales predictivos [1].
2. **Marco Adaptativo (Scrum):** La construcción técnica del software requiere flexibilidad e inspección continua. El desarrollo se dividirá en **3 Sprints de 2 semanas** cada uno, permitiendo entregar incrementos funcionales tempranos y ajustar las prioridades del *Product Backlog* según la velocidad real (*Velocity*) del equipo [11].
B. Estructura de Desglose del Trabajo (EDT / WBS) En cumplimiento con la regla del 100% de la gestión del alcance, la EDT descompone el proyecto en 5 cuentas de control principales:
**1.0 Gestión del Proyecto:** 1.1 Iniciación (Project Charter), 1.2 Planificación (EDT, Cronograma, Costes, Riesgos), 1.3 Monitoreo y Control (Informes EVM semanales), 1.4 Cierre (Acta de cierre y lecciones aprendidas).
**2.0 Ingeniería de Requisitos y UX/UI:** 2.1 Especificación de Historias de Usuario y Criterios de Aceptación (Gherkin), 2.2 Prototipado de Baja y Media Fidelidad (Figma), 2.3 Diseño del Modelo de Datos Relacional.
**3.0 Desarrollo Backend (API & Motor EVM):** 3.1 Módulo de Autenticación y Roles, 3.2 CRUD de Proyectos, Tarifas y Tareas, 3.3 Servicio de Imputación de Horas, 3.4 Motor de Cálculo de Indicadores EVM.
**4.0 Desarrollo Frontend:** 4.1 Vistas de Administración de Proyectos, 4.2 Interfaz de Registro de Tiempos (Timesheet), 4.3 Dashboard Analítico (Gráficos de Curva S y Semáforos).
**5.0 Aseguramiento de Calidad (QA) y Despliegue:** 5.1 Pruebas Unitarias y de Integración, 5.2 Configuración de Pipeline CI/CD, 5.3 Despliegue en Entorno Cloud y Pruebas de Aceptación (UAT).

-- page 7 --

C. Modelo Matemático del Dominio (Métricas EVM) Tanto para la lógica interna del software a construir como para la autoevaluación del equipo, se implementarán las ecuaciones estándar del PMI [1]: El Valor Ganado (*EV*) se calcula en función del porcentaje de avance completado (% Completado) respecto al Presupuesto hasta la Conclusión (*BAC*):
### EV = % Completado × BAC

Las variaciones de coste (*CV*) y de cronograma (*SV*) se determinan mediante:

### CV = EV − AC

### SV = EV − PV

Donde *AC* representa el Costo Real incurrido y *PV* el Valor Planificado hasta la fecha de corte. Los índices de eficiencia que dispararán las alertas del sistema son el Índice de Desempeño del Costo (*CPI*) y el Índice de Desempeño del Cronograma (*SPI*): <u>EV EV</u> *CPI =, SPI =* *AC PV*

Finalmente, la Estimación a la Conclusión (*EAC*) asumiendo que las variaciones actuales son típicas en el futuro se calculará como: <u>BAC</u> *EAC =* *CPI*

D. Justificación del Stack Tecnológico La selección tecnológica prioriza la velocidad de desarrollo, el tipado estático para evitar errores en cálculos financieros y el coste cero en infraestructura de desarrollo: **Frontend:** React con Next.js (TypeScript) y Tailwind CSS. Permite renderizado eficiente y uso de librerías gráficas como *Recharts* para dibujar las curvas *PV/EV/AC*. **Backend & Base de Datos:** Node.js (NestJS o API Routes tipadas) con **PostgreSQL** gestionado a través de Prisma ORM. Se elige una base de datos relacional (SQL) sobre una NoSQL debido a la necesidad estricta de integridad referencial y transacciones ACID en el cálculo de tarifas, horas y presupuestos. **Infraestructura y Gestión:** GitHub (Control de versiones + CI/CD con GitHub Actions), Jira/Linear (Gestión de Sprints) y despliegue en Vercel + Supabase/Neon (Capa gratuita).

-- page 8 --

# VI. ESTIMACIÓN PRELIMINAR DE RECURSOS, TIEMPOS Y COSTES

A. Cronograma de Hitos (Roadmap de Alto Nivel) El proyecto contempla una duración total de 12 semanas académicas distribuidas en 5 hitos de control (Tabla II). **TABLA II. CRONOGRAMA DE HITOS PRINCIPALES**

|Hito|Semana|Entregable de Gestión y Producto|Criterio de Aceptación del Hito|
|---|---|---|---|
|H1: Iniciación y Alcance|Sem 2|Informe IEEE, Project Charter y EDT/WBS aprobada.|Exposición preliminar aprobada por el docente.|
|H2: Línea Base y Diseño|Sem 4|Product Backlog estimado, Mockups UI y Esquema BD.|Definición de Listo (DoR) cumplida para el Sprint 1.|
|H3: Cierre Sprint 1 (Core)|Sem 6|Módulo de Autenticación, Proyectos y Tarifas desplegado.|Incremento funcional en entorno de Staging.|
|H4: Cierre Sprint 2 (Time & EVM)|Sem 9|Registro de horas y motor de cálculo CPI/SPI operativo.|Pruebas unitarias del motor financiero al 100%.|
|H5: Cierre Sprint 3 y Entrega|Sem 12|Dashboard Curva S, exportación de reportes y Cierre formal.|Despliegue en Producción y Defensa Final.|

B. Presupuesto Base Estimado (BAC Simulado) Para efectos del control de costes de la asignatura, se establece un presupuesto simulado basado en el esfuerzo de un equipo de 4 integrantes trabajando un promedio de 8 horas semanales dedicadas al proyecto durante 12 semanas (4 × 8 × 12 = 384 *horas totales*).

-- page 9 --

**TABLA III. ESTIMACIÓN DE COSTES DEL PROYECTO (LÍNEA BASE)**

|CATEGORÍA DE||ROL / CONCEPTO||CANTIDAD|TARIFA UNITARIA|COSTO TOTAL|
|---|---|---|---|---|---|---|
|RECURSO||||(HORAS / MESES)|(USD)|ESTIMADO (USD)|
|Talento Humano||Project Manager / Scrum|Master|96 hrs|$20.00|$1,920.00|
|Talento Humano||Product Owner / Analista||96 hrs|$18.00|$1,728.00|
||||UX||||
|Talento Humano||Arquitecto / Full-Stack Dev||96 hrs|$22.00|$2,112.00|
|Talento Humano||Diseñador UX/UI /|Frontend Dev|96 hrs|$18.00|$1,728.00|
|Talento Humano||QA Lead / Backend Dev||96 hrs|$18.00|$1,728.00|
|Infraestructura||Hosting Web y BD (Vercel/Supabase)||3 meses|$0.00$ (Free Tier)|$0.00|
|Reserva Contingencia||Fondo para riesgos conocidos (10%)||Global|—|$921.60|
|TOTAL Reserva)|(BAC|+ Línea Base de Costo||384 hrs|—|$10,137.60|

**de**

Siguiendo los lineamientos de la Gestión de los Riesgos del Proyecto, se han identificado y evaluado los ) e Impacto (

*I*) del 1 al 5, donde la
# VII. ANÁLISIS PRELIMINAR DE RIESGOS

riesgos críticos iniciales utilizando una escala de Probabilidad (*P* Severidad es *S* = *P* × *I* (Tabla IV).

**TABLA IV. MATRIZ DE RIESGOS PRELIMINARES Y RESPUESTA**

**ID DESCRIPCIÓN DEL RIESGO CATEGORÍA *P I S***

**R01** Sobrecarga académica del equipo en Recursos / 4 4 **16** semanas de exámenes parciales/finales Cronograma que reduzca la velocidad del Sprint.

**R02** Corrupción del alcance (*Scope Creep*) Alcance 3 5 **15** al intentar agregar funciones complejas de contabilidad durante el desarrollo.

**ESTRATEGIA Y PLAN DE** **MITIGACIÓN** **Mitigar:** Planificar menor carga de Puntos de Historia en las semanas 7 y 12, adelantando la lógica crítica (motor EVM) en los Sprints 1 y 2. **Evitar:** Aplicar control de cambios estricto mediante el Product Owner y respetar la Tabla I de exclusiones.

-- page 10 --

|ID|DESCRIPCIÓN DEL RIESGO|||CATEGORÍA|P I|S|ESTRATEGIA Y PLAN DE||||
|---|---|---|---|---|---|---|---|---|---|---|
||||||||MITIGACIÓN||||
|R03|Errores de en el cálculo múltiples monedas o tarifas históricas.|redondeo de fórmulas|o inconsistencia EVM|Técnico / Calidad con|3 4|12 Mitigar: Estandarizar todos los cálculos en utilizando tipos DECIMAL(12,2) y crear pruebas unitarias automatizadas con casos borde antes de construir la UI.|una única|moneda|base en|BD|
|R04|Baja adopción o fricción en la interfaz de registro de horas por parte de los usuarios de prueba.|||Producto / UX|2 3|6 Mitigar: Validar el prototipo en Figma en la Semana 3 con usuarios reales antes de codificar el frontend.|||||

# VIII. CONCLUSIONES Y PRÓXIMOS PASOS

La formulación presentada demuestra que el proyecto **ChronosEVM** es técnica y operativamente viable dentro de las restricciones del semestre académico. La elección de esta temática permite una sinergia directa entre el producto de software desarrollado y los conceptos teóricos de la asignatura, especialmente en lo referente al control de líneas base y métricas de Valor Ganado.

Asimismo, la adopción de un marco híbrido (PMBOK + Scrum) proporciona la estructura documental exigida por la ingeniería de software formal sin sacrificar la agilidad necesaria para entregar incrementos funcionales cada dos semanas. Como pasos inmediatos tras la aprobación de esta propuesta preliminar, el equipo procederá con la firma del *Project Charter* detallado, la elaboración del diccionario de la EDT y el refinamiento de las historias de usuario del Sprint 1.

-- page 11 --

# REFERENCIAS

[1] Project Management Institute, *A Guide to the Project Management Body of Knowledge (PMBOK* *Guide)*, 7th ed. Newtown Square, PA, USA: Project Management Institute, 2021. [2] The Standish Group, "CHAOS Report: Beyond Infinity," Standish Group International, Boston, MA, USA, Tech. Rep., 2020. [3] M. Jørgensen and K. Moløkken-Østvold, "How large are software cost overruns? A review of the 1994 CHAOS report," *Inf. Softw. Technol.*, vol. 48, no. 4, pp. 297–301, 2006, doi:

10.1016/j.infsof.2005.07.002. [4] J. L. Eveleens and C. Verhoef, "The rise and fall of the Chaos report figures," *IEEE Softw.*, vol. 27, no. 1, pp. 30–36, Jan./Feb. 2010, doi: 10.1109/MS.2009.154. [5] B. Flyvbjerg, A. Budzier, J. S. Lee, M. Keil, D. Lunn, and D. W. Bester, "The empirical reality of IT project cost overruns: Discovering a power-law distribution," *J. Manage. Inf. Syst.*, vol. 39, no. 3, pp. 607–639, 2022, doi: 10.1080/07421222.2022.2096544. [6] B. Komal *et al.*, "The impact of scope creep on project success: An empirical investigation," *IEEE* *Access*, vol. 8, pp. 125755–125775, 2020, doi: 10.1109/ACCESS.2020.3007098. [7] V. Aramali, H. Sanboskani, G. E. Gibson Jr., M. El Asmar, and N. Cho, "Forward-looking state-of-the- art review on earned value management systems: The disconnect between academia and industry," *J.* *Manage. Eng.*, vol. 38, no. 3, Art. no. 03122001, 2022, doi: 10.1061/(ASCE)ME.1943-5479.0001019. [8] T. Sulaiman, B. Barton, and T. Blackburn, "AgileEVM—Earned value management in Scrum projects," in *Proc. AGILE 2006 Conf.*, Minneapolis, MN, USA, 2006, pp. 7–16, doi:
10.1109/AGILE.2006.15. [9] T. Dybå and T. Dingsøyr, "Empirical studies of agile software development: A systematic review," *Inf.* *Softw. Technol.*, vol. 50, no. 9–10, pp. 833–859, 2008, doi: 10.1016/j.infsof.2008.01.006. [10] J. Reiff and D. Schlegel, "Hybrid project management – a systematic literature review," *Int. J. Inf.* *Syst. Project Manage.*, vol. 10, no. 2, pp. 45–63, 2022, doi: 10.12821/ijispm100203. [11] K. Schwaber and J. Sutherland, "The Scrum Guide: The Definitive Guide to Scrum: The Rules of the Game," Scrum.org, Nov. 2020. [Online]. Available: <u>[https://scrumguides.org/](https://scrumguides.org/)</u> [12] A. Murphy and A. Ledwith, "Project management tools and techniques in high-technology SMEs," *Manage. Res. News*, vol. 30, no. 2, pp. 153–166, 2007, doi: 10.1108/01409170710722973. [13] R. S. Pressman and B. R. Maxim, *Software Engineering: A Practitioner's Approach*, 9th ed. New York, NY, USA: McGraw-Hill Education, 2019. [14] I. Sommerville, *Software Engineering*, 10th ed. Boston, MA, USA: Pearson, 2016.

-- page 12 --

## ANEXO A: ACTA DE CONSTITUCIÓN DEL PROYECTO (PROJECT CHARTER RESUMIDO)

### TABLA A-I. FICHA TÉCNICA DEL ACTA DE CONSTITUCIÓN

|Campo de Control|Especificación Formal|
|---|---|
|Nombre del Proyecto|ChronosEVM — Plataforma Web de Control Presupuestario y Valor Ganado|
|Patrocinador (Sponsor)|Docente de la Asignatura de Gestión de Proyectos de Software|
|Gerente de Proyecto (PM)|[Integrante 1] — Autoridad asignada para gestión de recursos y control de cambios|
|Caso de Negocio|Reducir en un $80 el tiempo invertido por Project Managers en conciliar hojas de horas con presupuestos mediante el cálculo automatizado de indicadores EVM en tiempo real.|
|Supuestos (Assumptions)|1. Los 4 integrantes disponen de 8 horas semanales efectivas. 2. Las capas gratuitas de Vercel y Supabase mantendrán su disponibilidad durante las 12 semanas. 3. El docente actuará como Stakeholder principal en las revisiones de cada Sprint.|
|Restricciones (Constraints)|1. Tiempo fijo: Fecha límite improrrogable en la Semana 12. 2. Presupuesto real: $0.00 USD en licencias o servidores. 3. Alcance: Limitado estrictamente al MVP definido en la Tabla I.|
|Criterios de Éxito|• Cumplimiento del 100\% de las Historias de Usuario catalogadas como Must Have. • Desviación final de cronograma inferior al $10 (0. 90 ≤ 𝑆𝑃𝐼 ≤ 1. 10). • Cero defectos críticos (Blocker/Critical) en la demostración final en producción.|

## ANEXO B: MATRIZ DE ASIGNACIÓN DE RESPONSABILIDADES (RACI)

Para evitar ambigüedad de roles durante la ejecución híbrida, la Tabla B-I define los niveles de participación: **R** (*Responsible*- Ejecuta), **A** (*Accountable*- Aprueba/Rinde cuentas, solo uno por fila), **C** (*Consulted*- Consultado) e **I** (*Informed*- Informado).

-- page 13 --

### TABLA B-I. MATRIZ RACI POR ENTREGABLES DE LA EDT

### CÓDIG PAQUETE DE 1. Project 2. Product 3. 4. Diseñador 5. QA Lead /

### O EDT TRABAJO / Manager / Owner / Arquit UX/UI / Frontend Backend Dev

### ENTREGABLE Scrum Analista UX ecto / Dev

### Master Tech

### Lead

1.0 GESTIÓN DEL PROYECTO
1.1 Iniciación (Project A/R C C I I
Charter)

1.2 Planificación A/R C C I I
(EDT, Cronograma, Costes, Riesgos)

1.3 Monitoreo y A/R C I I I Control (Informes EVM semanales)
1.4 Cierre (Acta de A/R C C C C cierre y lecciones
aprendidas)

2.0 INGENIERÍA DE REQUISITOS Y
UX/UI

2.1 Especificación de I A/R C C C
Historias de Usuario y Criterios (Gherkin)

2.2 Prototipado de I C I A/R I Baja y Media Fidelidad (Figma)
2.3 Diseño del I C A/R I C Modelo de Datos
Relacional

3.0 DESARROLLO BACKEND (API & MOTOR EVM)
3.1 Módulo de I I A C R Autenticación y
Roles

3.2 CRUD de I C C I A/R Proyectos, Tarifas
y Tareas

|CÓDIG O EDT|PAQUETE DE TRABAJO / ENTREGABLE|1. Project Manager / Scrum Master|2. Product Owner / Analista UX|3. Arquit ecto / Tech Lead|4. Diseñador UX/UI / Frontend Dev|5. QA Lead / Backend Dev|
|---|---|---|---|---|---|---|
|3.3|Servicio de Imputación de Horas|I|C|C|C|A/R|
|3.4|Motor de Cálculo de Indicadores EVM|C|C|A|I|R|
|4.0|DESARROLLO FRONTEND||||||
|4.1|Vistas de Administración de Proyectos|I|C|I|A/R|C|
|4.2|Interfaz de Registro de Tiempos (Timesheet)|I|C|I|A/R|C|
|4.3 5.0|Dashboard Analítico (Gráficos de Curva S y Semáforos) ASEGURAMIEN TO DE CALIDAD (QA) Y DESPLIEGUE|C|I|C|A/R|C|
|5.1|Pruebas Unitarias y de Integración|I|I|C|R|A/R|
|5.2|Configuración de Pipeline CI/CD|I|I|A/R|I|C|
|5.3|Despliegue en Entorno Cloud y Pruebas de Aceptación (UAT)|I|A (UAT)|R (Cloud)|I|R|

-- page 14 --

## ANEXO C: PRODUCT BACKLOG INICIAL Y CRITERIOS DE ACEPTACIÓN

Se presenta el extracto de las Historias de Usuario (HU) nucleares del MVP, estimadas mediante *Planning Poker* (serie Fibonacci) y priorizadas bajo el método **MoSCoW**.

### TABLA C-I. BACKLOG PRELIMINAR DEL PRODUCTO (MVP CORE)

|ID|Épica|Historia de Usuario (Formato Connextra)|Prioridad|Story Points|Sprint Destino|
|---|---|---|---|---|---|
|HU-01|Gestión de Proyectos|Como Project Manager, quiero crear un proyecto asignando su presupuesto base (𝐵𝐴𝐶), fechas límite y tarifas por rol, para establecer la línea base financiera.|Must Have|5 SP|Sprint 1|
|HU-02|Gestión de Proyectos|Como Project Manager, quiero desglosar un proyecto en paquetes de trabajo/tareas con horas estimadas, para distribuir el Valor Planificado (𝑃𝑉).|Must Have|5 SP|Sprint 1|
|HU-03|Time Tracking|Como Colaborador (Dev), quiero registrar las horas trabajadas diariamente en una tarea asignada e indicar el $\%$ de avance físico, para actualizar el costo real (𝐴𝐶) y valor ganado (𝐸𝑉).|Must Have|8 SP|Sprint 2|
|HU-04|Motor EVM|Como Project Manager, quiero que el sistema calcule automáticamente 𝑃𝑉, 𝐸𝑉, 𝐴𝐶, 𝐶𝑃𝐼, 𝑆𝑃𝐼 y 𝐸𝐴𝐶 al aprobarse las horas, para detectar desviaciones sin usar hojas de cálculo.|Must Have|8 SP|Sprint 2|
|HU-05|Analítica y Reportes|Como Project Manager / Cliente, quiero visualizar un gráfico de Curva S evolutiva y semáforos de salud del proyecto, para tomar decisiones correctivas tempranas.|Should Have|5 SP|Sprint 3|
|HU-06|Analítica y Reportes|Como Project Manager, quiero exportar un informe ejecutivo en PDF con el estado financiero del proyecto en una fecha de corte, para presentarlo al comité o cliente.|Could Have|3 SP|Sprint 3|

Especificación de Criterio de Aceptación (Ejemplo Gherkin para HU-04):

- **Escenario 1: Cálculo de sobrecoste con atraso en cronograma**
- **Dado** que el proyecto *"Portal E-Commerce"* tiene un $BAC = \$10,000$, un Valor Planificado a la semana 4 de $PV = \$4,000$,

-- page 16 --

- **Y** las tareas completadas equivalen a un $30\%$ del alcance total con horas imputadas que suman $AC = \$3,500$,
- **Cuando** el Project Manager consulta el panel financiero del proyecto,
- **Entonces** el sistema debe calcular $EV = \$3,000$, un 𝐶𝑃𝐼 = 0. 86 (Semáforo Rojo: sobrecoste), un 𝑆𝑃𝐼 = 0. 75 (Semáforo Rojo: retraso) y proyectar un $EAC = $11,627.91.
## ANEXO D: DICCIONARIO DE LA EDT (PAQUETES DE TRABAJO CRÍTICOS)

### TABLA D-I. ESPECIFICACIÓN DE CUENTAS DE CONTROL SELECCIONADAS

|Código EDT|Nombre del Paquete|Descripción del Trabajo|Entregable Verificable|Criterio de Aceptación (Definition of Done)|
|---|---|---|---|---|
|1.3|Monitoreo y Control EVM|Recolección semanal de horas reales invertidas por los 4 alumnos y cálculo de 𝐶𝑃𝐼/𝑆𝑃𝐼 del propio proyecto académico.|Informe de Estado Semanal (Cortes en Sem 4, 8 y 11).|Datos reales cruzados con el tablero de Jira/GitHub Projects sin tareas huérfanas.|
|3.4|Motor de Cálculo EVM|Desarrollo de funciones puras en TypeScript para cálculo de métricas e historial de cortes semanales (snapshots).|Módulo evm-engine.ts y endpoints REST documentados.|Cobertura de pruebas unitarias (Jest/Vitest) del $100\%$ en fórmulas matemáticas.|
|4.3|Dashboard Analítico|Interfaz gráfica interactiva que consume el motor EVM y dibuja tarjetas KPI y gráfico multipunto de Curva S.|Vista /projects/[id]/dashboard responsiva.|Renderizado en menos de $1.5\text{s}$ y validación visual contra cálculos manuales de referencia.|

-- page 17 --

## ANEXO E: MODELO DE DATOS PRELIMINAR (ESQUEMA RELACIONAL)

Diagrama Entidad-Relación (Base de Datos para Cálculo EVM)

None‎

```
erDiagram
USERS ||--o{ PROJECT_MEMBERS : "asigna a"
```

|USERS|||--o{|PROJECT_MEMBERS|: "asigna|a"||
|---|---|---|---|---|---|
|PROJECTS|||--o{|PROJECT_MEMBERS|:|"tiene"||
|PROJECTS|||--o{|WORK_PACKAGES|: "desglosa||en (EDT)"|
|PROJECTS|||--o{|EVM_SNAPSHOTS|: "genera|cortes"||
|WORK_PACKAGES||||--o{|: "contiene"|||
|USERS|||--o{|TIME_LOGS|: "imputa"|||
|TASKS|||--o{|TIME_LOGS|: "registra|esfuerzo"||
|USERS|{|||||

```
TASKS
```

-- page 18 --

```
uuid id PK
string full_name
string email
```

|string|email|||||
|---|---|---|---|---|---|
|string|system_role|"ADMIN|| PM ||DEV | CLIENT"||
|decimal }|base_hourly_rate||"Tarifa|base referencial"||
|PROJECTS|{|||||
|uuid|id PK|||||
|string|code "Ej.|PRJ-2026-01"||||
|string|name|||||
|decimal|budget_at_completion||"BAC|(Presupuesto|Total)"|
|date|start_date|||||
|date|end_date|||||
|string }|status|"PLANNING|| ACTIVE|| CLOSED"||
|PROJECT_MEMBERS|{|||||
|uuid|id PK|||||
|uuid|project_id|FK||||
|uuid|user_id|FK||||
|string|project_role|"PM|| TECH_LEAD|| DEV|| QA"|
|decimal }|agreed_hourly_rate||"Tarifa|pactada|en el proyecto"|
|WORK_PACKAGES|{|||||
|uuid|id PK|||||
|uuid|project_id|FK||||
|string|wbs_code|"Ej. 1.2.1"||||
|string|name|||||
|decimal|planned_value|"PV|asignado|al paquete"||
|decimal } TASKS {|weight_percentage||"Peso relativo|en|el proyecto"|
|uuid|id PK|||||
|uuid|work_package_id|FK||||
|string|title|||||
|int|story_points|"Estimacion|agil"|||
|decimal|estimated_hours|||||
|string|status|"TODO | IN_PROGRESS||| DONE"||
|decimal }|completion_pct|"0%|a 100%|para calculo|EV"|
|TIME_LOGS|{|||||
|uuid|id PK|||||
|uuid|task_id|FK||||
|uuid|user_id|FK||||
|date|work_date|||||
|decimal|hours_logged|||||
|decimal|frozen_hourly_rate||"Tarifa|congelada|al imputar"|
|decimal|calculated_cost||"AC = hours_logged||* frozen_rate"|
|string }|approval_status|"PENDING|||APPROVED|| REJECTED"|
|EVM_SNAPSHOTS|{|||||
|uuid|id PK|||||
|uuid|project_id|FK||||
|date|cutoff_date|"Fecha|de corte|(ej. fin|de Sprint)"|
|decimal|cumulative_pv|"Valor|Planificado|Acumulado"||
|decimal|cumulative_ev|"Valor|Ganado|Acumulado"||
|decimal|cumulative_ac|"Costo|Real|Acumulado"||

-- page 19 --

|decimal|cpi "EV|/ AC"||
|---|---|---|---|
|decimal|spi "EV|/ PV"||
|decimal }|eac "Estimate||at Completion"|

Diagrama de Arquitectura Técnica del Sistema (C4 / Componentes)

-- page 20 --
