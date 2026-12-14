# ChronosEVM

MVP académico del Grupo 3 de Gestión de Proyecto de Software (UNSA). Un PM define una línea base, un colaborador registra horas y el PM aprueba imputaciones, acepta tareas y consulta el valor ganado a una fecha de corte.

**Estado:** candidato de integración del MVP, con el flujo obligatorio y la Curva S. Ver el [acta de arranque y seguimiento](docs/seguimiento.md), el [contrato API vigente](docs/specs/api.md) y la [matriz de aceptación](docs/aceptacion.md).

![Panel del PM](docs/evidencias/panel-pm.png)

## Ejecutar

Usa **Node.js 22.19.0**, la versión fijada en [.nvmrc](.nvmrc) y usada para CI y Codespaces. Con un gestor compatible con `.nvmrc`, ejecuta `nvm install` y `nvm use`. Comprueba la versión con `node --version` antes de instalar dependencias.

```bash
npm ci
npm run build
npm run seed     # carga el caso sintético (se puede repetir sin duplicar)
npm start        # http://localhost:3000
```

| Usuario | Contraseña | Rol |
|---|---|---|
| `pm` | `demo1234` | PM |
| `colaborador` | `demo1234` | Colaborador |

Son cuentas de demostración. Para otra contraseña, define `DEMO_PASSWORD` antes de crear la base por primera vez.

Para tener **las dos sesiones a la vez**, abre una en una ventana normal y otra en una ventana privada (o en otro navegador): dos pestañas comparten la cookie.

| Variable | Por defecto | Uso |
|---|---|---|
| `PORT` | `3000` | Puerto HTTP |
| `HOST` | `127.0.0.1` | Interfaz de red |
| `CHRONOS_DB` | `data/chronos.sqlite` | Archivo de la base de datos |
| `DEMO_PASSWORD` | `demo1234` | Contraseña inicial de las cuentas demo |

Los datos persisten en `data/`. Para empezar de cero, detén el servidor y borra esa carpeta.

## Verificar

```bash
npm test            # motor EVM y flujo CA-01 a CA-06 contra la API
npm run typecheck
```

GitHub Actions ([ci.yml](.github/workflows/ci.yml)) ejecuta instalación, tipos, pruebas, build y carga de la semilla en Linux y Windows.

## Guion de demostración (unos 5 minutos)

1. **PM:** crea un proyecto de USD 10,000 que incluya la fecha de hoy. Asigna al colaborador a USD 100/h.
2. Crea tareas de 3,000 y 1,000 con fecha de hoy. Intenta activar la línea base: se rechaza porque no cuadra.
3. Agrega la tarea de 6,000 con una fecha posterior y activa.
4. **Colaborador:** pulsa *Actualizar*, registra 35 h en la primera tarea y envíala a revisión.
5. **PM:** *Actualizar*, aprueba las horas en *Horas* (cambia AC) y acepta la tarea en *Tareas* (cambia EV). Con el corte de hoy: PV 4,000 · EV 3,000 · AC 3,500 · CPI 0.86 · SPI 0.75 · EAC 11,666.67.
6. Abre *Portal de comercio electrónico* (caso sembrado) y consulta los cortes del 8, 9 y 30 de noviembre de 2026.

## Codespaces

En GitHub, menú *Code*, pestaña *Codespaces*, *Create codespace*. El contenedor instala, compila y siembra. Luego ejecuta `npm start` y abre el puerto 3000 reenviado. Mantén el puerto privado: las cuentas son de demostración.

## Estructura

```
src/server/evm.ts    motor EVM (funciones puras, aritmética exacta)
src/server/app.ts    API, sesión, permisos y reglas de negocio
src/server/db.ts     esquema SQLite y usuarios demo
src/server/seed.ts   carga del caso de referencia
src/web/             interfaz de los dos roles y Curva S
test/                pruebas del motor y de aceptación
```

## Límites de esta versión

Sin temporizador, exportación, rol cliente, integraciones ni conversión de monedas. La línea base activa no se modifica. Las decisiones sobre imputaciones son finales. No hay gestión de usuarios: solo las cuentas de demostración. No está preparado para exponerse en internet (sin HTTPS).

## Documentación

[Especificación](docs/specs/mvp.md) · [Contrato API](docs/specs/api.md) · [Arquitectura](docs/arquitectura.md) · [Caso y cálculo manual](docs/caso-manual.md) · [Aceptación](docs/aceptacion.md) · [Pruebas](docs/pruebas.md) · [Normas ISO](docs/normas-iso.md) · [Entregables](docs/entregables-y-autoevaluacion.md) · [Presentación grupal](docs/entregables/05_Sustentacion_grupal_ChronosEVM.pdf) · [Plan](docs/plan.md) · [Seguimiento](docs/seguimiento.md) · [Tareas de arranque](docs/tareas-paralelas.md) · [Guía de defensa](docs/guia-defensa.md)
