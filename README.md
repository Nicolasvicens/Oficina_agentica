# MYM Agentic Office

Base de trabajo para una futura plataforma web de oficina agéntica para MYMFIBROFACIL. Integrará, progresivamente, personas, agentes digitales y una representación virtual animada de la empresa.

## Estado actual

Esta primera etapa contiene documentación y estructura de desarrollo. **Todavía no hay una aplicación ejecutable**, cuentas, base de datos, servicios contratados ni integraciones configuradas. Las decisiones propuestas deberán validarse antes de implementarse.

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

No se generó `package.json` ni se instalaron dependencias: las versiones y la configuración se definirán al iniciar la aplicación. No existen comandos de instalación, ejecución o pruebas todavía. Para inicializar Git, si el entorno permite escribir `.git`, ejecutar `git init` en esta carpeta; no se requiere crear un repositorio remoto.

Nunca incorporar credenciales reales al repositorio. La configuración futura se documentará mediante ejemplos sin secretos.
