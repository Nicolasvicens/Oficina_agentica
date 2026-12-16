# Arquitectura propuesta

La propuesta es un monolito modular inicial: facilita comenzar con límites claros sin asumir la complejidad de servicios separados. Su implementación y despliegue se decidirán en una etapa posterior.

## Componentes

| Componente | Responsabilidad prevista | Estado |
| --- | --- | --- |
| Interfaz web | Navegación, paneles, chats, tareas y configuración | Propuesto: Next.js y TypeScript |
| Oficina virtual | Escena, animaciones y selección de elementos | Propuesto: Phaser dentro de un componente cliente |
| Dominio | Personas, agentes, departamentos, tareas y reglas de negocio | Pendiente de diseño |
| Aplicación | Casos de uso, autorización y coordinación de operaciones | Pendiente de diseño |
| Persistencia e identidad | Almacenamiento, sesiones y control de acceso | Propuesto: PostgreSQL y Supabase |
| Integraciones | Adaptadores para proveedores IA, MCP y APIs | Contratos futuros; sin conexión |
| Actividad | Eventos y actualización de vistas | Transporte y persistencia pendientes |

La interfaz debe consultar casos de uso; Phaser presenta estado y emite interacciones, sin ser fuente de verdad ni decidir permisos. Los adaptadores aíslan proveedores externos detrás de contratos y deben poder reemplazarse o desactivarse. Las operaciones sensibles se autorizan en el servidor, no solamente en la interfaz.

## Flujo conceptual

Una persona interactúa con la interfaz; la aplicación valida identidad y permisos, ejecuta un caso de uso y consulta o actualiza datos autorizados. Los eventos resultantes pueden actualizar la escena. Un agente, cuando exista, operará con identidad, capacidades y permisos explícitos, con supervisión humana según el riesgo y las reglas acordadas.

## Integraciones futuras

- **IA y Codex:** definir proveedores, mecanismos de autenticación, límites de uso y costos antes de integrar. La vinculación de cuentas individuales requiere verificar las capacidades, condiciones y autorizaciones vigentes; no se presupone acceso a sesiones o suscripciones personales.
- **MCP y APIs:** evaluar servidores, herramientas permitidas, permisos, aislamiento, auditoría, consentimiento y manejo de secretos por conexión.
- **Tiempo real:** evaluar Supabase Realtime u otra opción según volumen, privacidad, costos y reconexión. Un indicador visual no debe simular actividad real.

## Estructura prevista de código

`src/app` para interfaz y rutas; `src/modules` para dominios y casos de uso; `src/integrations` para adaptadores; `src/office` para la escena; `src/shared` para utilidades y contratos compartidos. La estructura concreta podrá evolucionar al implementar.
