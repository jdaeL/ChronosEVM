# Normas ISO tomadas como referencia

**Alcance de esta página.** Relaciona prácticas del proyecto con normas por su materia y alcance. No es una auditoría contra el texto de cada norma y **no declara conformidad ni certificación**. Ediciones consultadas el 12 de diciembre de 2026.

| Norma | Materia | Qué se aplicó | Evidencia | Qué no cubre |
|---|---|---|---|---|
| ISO 21508:2026 | Gestión del valor ganado | Línea base fija, PV, EV (0/100), AC aprobado, variaciones, índices, EAC y Curva S por fecha de corte | [evm.ts](../src/server/evm.ts), [caso](caso-manual.md) | ETC, VAC, TCPI, revisión de línea base integrada y cambios de línea base |
| ISO 21502:2020 | Guía de dirección de proyectos | Alcance y exclusiones, backlog, responsables, criterios de aceptación y dos cortes de control | [plan](plan.md), [backlog](backlog.md), [seguimiento](seguimiento.md) | Registros reales de horas, adquisiciones e interesados |
| ISO/IEC/IEEE 29148:2018 | Ingeniería de requisitos | Requisitos verificables (CA-01 a CA-06) con trazabilidad a código y pruebas | [especificación](specs/mvp.md), [pruebas](pruebas.md) | Especificación completa de requisitos de sistema y de partes interesadas |
| ISO/IEC/IEEE 29119-3:2021 | Documentación de pruebas | Alcance, entorno, casos, resultados y pendientes | [pruebas](pruebas.md) | Registro formal de incidentes por ejecución |
| ISO/IEC 25010:2023 | Calidad del producto | Ver la tabla siguiente | | Evaluación con usuarios y métricas acordadas de calidad |
| ISO/IEC 40500:2025 (WCAG 2.2) | Accesibilidad web | Contraste, foco visible, etiquetas, tablas con encabezados, teclado, enlace para saltar al contenido, avisos anunciados | [pruebas](pruebas.md) | Revisión manual con lector de pantalla |
| ISO 31000:2018 | Gestión del riesgo | Registro de riesgos con respuesta | Tabla de abajo | Aprobación y seguimiento por el equipo |

ISO 31000 y ISO/IEC/IEEE 29148 tienen una nueva edición en preparación y ISO 21502 también; se citan las publicadas.

## Calidad del producto (ISO/IEC 25010)

| Característica | Medida en ChronosEVM |
|---|---|
| Adecuación funcional | Flujo obligatorio completo; 16 de 16 cifras del caso coinciden |
| Eficiencia de desempeño | Un corte con 500 tareas y 10,000 imputaciones: 1.2 ms de cálculo en un i7-12700KF |
| Compatibilidad | API JSON documentada |
| Capacidad de interacción | Confirmación antes de acciones irreversibles, mensajes que explican cómo corregir, indicadores leídos en palabras, diseño adaptable |
| Fiabilidad | Datos persistentes tras reiniciar; la línea base se valida antes de fijarse |
| Seguridad | Contraseñas con scrypt, sesión `HttpOnly`, permisos por rol en el servidor, bloqueo tras cinco intentos fallidos, política de contenido restrictiva. Sin HTTPS: solo para uso local |
| Mantenibilidad | TypeScript estricto, motor de cálculo separado, pruebas automatizadas |
| Flexibilidad | Se instala con `npm ci`; configuración por variables de entorno |
| Protección (safety) | No aplica a este producto |

## Riesgos del producto (propuesta para el equipo)

| ID | Riesgo | Probabilidad | Impacto | Respuesta | Responsable propuesto |
|---|---|---|---|---|---|
| R1 | Cifras EVM distintas del cálculo manual | Baja | Alto | Caso de referencia como prueba en cada cambio | Datos |
| R2 | La demo falla en el equipo de la sustentación | Media | Alto | Ensayar desde copia limpia y llevar capturas | QA |
| R3 | CPI optimista por horas sin aprobar | Media | Medio | Revisar horas pendientes antes de cada corte | PM |
| R4 | Ramas que implementan lo mismo y chocan al integrar | Alta | Alto | Acordar el reparto antes de publicar la rama | Project Lead |
| R5 | No poder sustentar una parte que no se comprende | Media | Alto | Cada persona repasa su módulo con la guía de defensa | Todos |
