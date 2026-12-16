# Sprint 01: decisiones y seguimiento

## Decisiones

- Next.js 16.5.2 con App Router y React 19.2; TypeScript para tipado; CSS propio para evitar una dependencia adicional de estilos.
- Phaser 4.3.0 cargado dinámicamente en el navegador; la escena es un diagrama técnico temporal, no el arte final.
- ESLint 9 y configuración de Next para lint; TypeScript para comprobación de tipos; Next para compilación. Node.js mínimo 20.9.
- Datos simulados en `src/modules/organization/data.ts`, separados de la escena y la interfaz. No hay persistencia, cuentas, conexión de agentes ni datos reales.
- `lucide-react` para iconos de interfaz. Recursos futuros de personajes, mobiliario, máquinas y mapas deben ser revisados y autorizados.

## Verificación

En el entorno local con Node 24.19.0: `npm run lint`, `npm run typecheck` y `npm run build` finalizaron correctamente. La instalación reportó cero vulnerabilidades en ese momento. Queda pendiente la verificación visual de navegación, selección y escena: el navegador no pudo conectarse al servidor iniciado en el entorno aislado.

## Pendientes y limitaciones

- La escena preliminar no es arte final ni representa maquinaria real; validar perspectiva, sprites, movimiento y referencias antes de implementarlos.
- El chat no envía mensajes; tareas, actividad, skills, conexiones y estados son simulados.
- Validar identidad, permisos, políticas de acceso, privacidad y fuente de datos antes de agregar usuarios o agentes reales.
- Evaluar compatibilidad y autorización de cuentas individuales de Codex antes de cualquier integración.
- La copia anterior se conserva sin modificar. GitHub es la base de esta rama; comparar y resolver cualquier diferencia de contenido antes de descartar la copia anterior.
- La comparación encontró diferencias de finales de línea y formato; los dos README de `assets` y `src` difieren solo en una línea en blanco y formato de código. El repositorio remoto fue tomado como base.
- La instalación advirtió que ESLint 9.39.5 no tiene soporte vigente. La configuración instalada de Next acepta ESLint 10, pero queda pendiente validar la actualización y sus complementos antes de cambiar la versión.
- No se contrataron servicios ni se configuraron credenciales dentro del proyecto.
