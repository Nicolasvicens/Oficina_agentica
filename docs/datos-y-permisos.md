# Datos y permisos: modelo conceptual

Este documento describe conceptos iniciales, no un esquema de base de datos definitivo.

| Concepto | Descripción preliminar | Preguntas abiertas |
| --- | --- | --- |
| Persona / cuenta | Usuario humano y su identidad de acceso | Invitación, cuentas y ciclo de vida |
| Departamento | Agrupación organizativa | Integrantes y responsabilidades |
| Agente | Identidad digital, rol y capacidades habilitadas | Responsables, límites y supervisión |
| Membresía y permiso | Relación de una identidad con ámbitos y acciones | Roles, excepciones y delegación |
| Conversación y mensaje | Intercambio entre participantes humanos y/o agentes | Visibilidad, retención y adjuntos |
| Tarea | Trabajo asignado con estado y responsable | Estados, prioridades y aprobaciones |
| Skill | Capacidad o instrucciones disponibles para un agente | Formato, versionado y autorización |
| Conexión | Configuración de acceso a un servicio o herramienta | Titularidad, alcance y revocación |
| Evento de actividad | Registro de una acción o cambio significativo | Detalle, visibilidad y retención |

Una identidad humana y un agente son conceptos distintos; sus permisos no se heredan automáticamente. Aplicar mínimo privilegio y validar acceso a recursos y acciones en el servidor. Evaluar políticas de PostgreSQL y seguridad por fila de Supabase cuando se diseñe el esquema, incluidas pruebas de aislamiento. Registrar acciones relevantes sin incluir secretos ni información innecesaria. Determinar reglas de conservación, borrado, auditoría y acceso antes de usar datos reales.
