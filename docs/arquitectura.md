# Arquitectura del MVP ChronosEVM

ChronosEVM sirve la interfaz web y la API desde una aplicación Node.js 22.19.0 con Express. El navegador usa el mismo origen para los archivos web y las llamadas a `/api`. La aplicación conserva los datos del proyecto en SQLite y ejecuta el cálculo EVM en un módulo del servidor.

```mermaid
flowchart LR
    subgraph Sesiones["Navegador"]
        PM["Interfaz PM"]
        COL["Interfaz colaborador"]
    end
    subgraph App["Una aplicación Node.js y Express"]
        API["API: sesión, roles y reglas de negocio"]
        EVM["Motor EVM: cálculo y series por fecha"]
    end
    DB[("SQLite: proyectos, tareas, horas y sesiones")]
    PM -->|Configura línea base, revisa y consulta| API
    COL -->|Registra horas y envía a revisión| API
    API <-->|Lee y persiste datos| DB
    API -->|Envía los datos de corte| EVM
    EVM -->|Devuelve indicadores y series| API
```

| Componente | Responsabilidad | Código o contrato |
|---|---|---|
| Interfaz web | Presenta los flujos de PM y colaborador. Consulta indicadores y Curva S. | [Interfaz y cliente de API](https://github.com/jdaeL/ChronosEVM/tree/23a2adf/src/web) |
| Aplicación y API | Sirve la interfaz, gestiona la sesión y verifica los permisos del proyecto. Fija la línea base y tramita imputaciones y tareas. | [Servidor Express](https://github.com/jdaeL/ChronosEVM/blob/23a2adf/src/server/app.ts) · [Contrato v1.1](specs/api.md) |
| Persistencia | Guarda usuarios, sesiones, proyectos, integrantes, tareas e imputaciones en un archivo SQLite. | [Esquema y conexión](https://github.com/jdaeL/ChronosEVM/blob/23a2adf/src/server/db.ts) |
| Motor EVM | Calcula PV, EV, AC y sus indicadores a una fecha de corte. Usa centavos y aritmética entera con BigInt. Redondea al presentar. | [Motor de cálculo](https://github.com/jdaeL/ChronosEVM/blob/23a2adf/src/server/evm.ts) |

## Flujo que se muestra en la defensa

1. El PM configura el proyecto y fija la línea base. El colaborador registra horas y solicita revisión de la tarea.
2. Aprobar una imputación incorpora su costo al AC. Aceptar la tarea incorpora su presupuesto al EV. Las acciones y sus fechas se registran por separado.
3. Al consultar un corte, el servidor lee la línea base y los eventos válidos a esa fecha. El motor devuelve los indicadores y la serie utilizada por la Curva S. [Caso de referencia](caso-manual.md)

La arquitectura se describe en **III.C** del [artículo IEEE](entregables/02_Articulo_IEEE_ChronosEVM.pdf). La **EDT** aparece en **III.D, Tabla I**, y su versión detallada está en el [plan de gestión](plan-gestion-proyectado.md) y en el [Excel de gestión](entregables/06_EDT_CPM_Riesgos_ChronosEVM.xlsx). La presentación grupal muestra la EDT en la diapositiva 2 y la relación entre API y aceptación en la diapositiva 5. [Presentación](entregables/05_Sustentacion_grupal_ChronosEVM.pdf)

En la versión técnica `23a2adf`, GitHub Actions ejecutó instalación, tipos, 16 pruebas, compilación y semilla en Linux y Windows. **CA-06** cuenta con verificación técnica de dos sesiones y persistencia tras reiniciar. La ratificación se asume para el cierre según el acta de aceptación. [CI](https://github.com/jdaeL/ChronosEVM/actions/runs/49206575707) · [Aceptación](aceptacion.md)
