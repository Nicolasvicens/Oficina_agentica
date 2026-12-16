# MYM Agentic Office

## Sprint 02: oficina virtual provisional

La oficina incluye 17 agentes simulados, dos directores, sectores, equipos individuales y controles de cámara. Los dibujos actuales son provisionales y no representan fielmente máquinas reales. Consultar [decisiones, pruebas y pendientes](docs/sprint-02.md).

Base de trabajo para una futura plataforma web de oficina agéntica para MYMFIBROFACIL. Integrará, progresivamente, personas, agentes digitales y una representación virtual animada de la empresa.

## Sprint 01: ejecución local

La aplicación contiene una interfaz de demostración, datos simulados y una escena técnica preliminar en Phaser. No hay agentes autónomos, chat real ni servicios externos conectados.

Requisitos: Node.js 20.9 o superior y npm. En PowerShell, si la política de scripts impide ejecutar `npm`, utilizar `npm.cmd`.

```bash
npm install
npm run dev
```

Abrir http://localhost:3000. Comprobaciones disponibles: `npm run lint`, `npm run typecheck` y `npm run build`. Consultar el [registro del sprint](docs/sprint-01.md) para conocer resultados y limitaciones.

## Estado inicial

La base inicial contenía documentación y estructura de desarrollo. El Sprint 01 agrega la aplicación de demostración; no hay cuentas, base de datos, servicios contratados ni integraciones configuradas.

## Organización propuesta

La dirección está conformada por Pablo Vicens y Nicolás Vicens. Debajo se prevé un agente coordinador y tres departamentos: Administración, Producción y Marketing. La distribución de personas, funciones, agentes y permisos está pendiente de definición.

## Estructura

- [docs/vision-y-alcance.md](docs/vision-y-alcance.md): propósito, alcance y límites de esta etapa.
- [docs/arquitectura.md](docs/arquitectura.md): componentes, límites e integraciones futuras.
- [docs/datos-y-permisos.md](docs/datos-y-permisos.md): entidades conceptuales y criterios de acceso.
- [docs/experiencia-visual.md](docs/experiencia-visual.md): dirección visual y referencias de maquinaria.
- [docs/decisiones-y-dependencias.md](docs/decisiones-y-dependencias.md): tecnologías propuestas y decisiones pendientes.
- [docs/hoja-de-ruta.md](docs/hoja-de-ruta.md): etapas y próximos acuerdos.
- [AGENTS.md](AGENTS.md): pautas para personas y asistentes que trabajen en el repositorio.
- `assets/`: futuros recursos gráficos y referencias autorizadas.
- `src/`: módulos reservados para el desarrollo futuro.

## Preparación para desarrollo

El repositorio está disponible en GitHub. Los módulos de dominio, la escena y las integraciones previstas están separados en `src`. Las versiones se encuentran en `package.json` y se documentan en el registro del sprint.

Nunca incorporar credenciales reales al repositorio. La configuración futura se documentará mediante ejemplos sin secretos.
