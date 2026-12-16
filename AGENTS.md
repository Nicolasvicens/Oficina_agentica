# Instrucciones del proyecto

## Propósito

MYM Agentic Office es una plataforma en planificación para una oficina híbrida de personas y agentes de IA de una fábrica de muebles. El alcance de cada cambio debe respetar la etapa y las indicaciones del usuario.

## Forma de trabajo

- Antes de modificar, leer la documentación relevante y respetar los cambios existentes.
- Distinguir hechos confirmados, propuestas y decisiones pendientes. No inventar procesos, cargos, permisos ni funciones de la empresa.
- Mantener módulos con responsabilidades claras y actualizar la documentación cuando cambien decisiones o contratos.
- La dirección incluye a Pablo Vicens y Nicolás Vicens; se prevén un agente coordinador y los departamentos Administración, Producción y Marketing. Los detalles de sus funciones están pendientes.
- Usar español claro en documentación de producto; código y nombres técnicos coherentes y descriptivos.
- Verificar los cambios con las herramientas adecuadas y comunicar limitaciones.

## Seguridad y límites

- No contratar servicios, generar gastos, crear credenciales reales ni activar integraciones externas sin autorización explícita.
- No guardar secretos ni datos personales reales en el repositorio. Usar ejemplos ficticios.
- Tratar permisos, acciones de agentes y acceso a herramientas como decisiones de seguridad explícitas; no asumir que una visualización confiere acceso o ejecución.
- La conexión de cuentas individuales de Codex es una posibilidad por investigar, no una capacidad implementada ni garantizada.
- No realizar acciones externas en nombre de personas o agentes sin autorización apropiada.

## Tecnologías y estética

Next.js, TypeScript, Phaser y PostgreSQL/Supabase son propuestas para evaluar. La estética solicitada es pixel art detallado con perspectiva isométrica o superior en tres cuartos; la perspectiva definitiva está pendiente. Representar maquinaria específica solo a partir de referencias validadas.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
