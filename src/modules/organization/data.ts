export type SimulatedStatus = 'Disponible'|'Trabajando'|'Colaborando'|'Esperando información'|'Esperando aprobación'|'Bloqueado'|'Desconectado'|'En descanso'|'En reunión';
export type Agent = { id:string; name:string; department:string; role:string; status:SimulatedStatus; responsibilities:string[]; skills:string[]; connections:string[]; tasks:string[]; activity:string[] };
export const departments = [
  {name:'Dirección', items:['Pablo Vicens','Nicolás Vicens']},
  {name:'Coordinación', items:['Agente Coordinador']},
  {name:'Administración', items:['Directorio','Comercial','Finanzas','Compras','RRHH']},
  {name:'Producción', items:['Diseño','Ingeniería','Mecanizado de placas','Pantógrafos','Grabado y láser','Ensamblaje y embalaje']},
  {name:'Marketing', items:['Contenido y redes','E-commerce','Diseño comercial','Branding','Análisis de mercado']},
];
export const statuses:SimulatedStatus[]=['Disponible','Trabajando','Colaborando','Esperando información','Esperando aprobación','Bloqueado','Desconectado','En descanso','En reunión'];
export const agents:Agent[] = departments.slice(1).flatMap((department,di)=>department.items.map((name,i)=>({id:`${di}-${i}`,name,department:department.name,role:di===0?'Coordinación general':`Área de ${department.name.toLowerCase()}`,status:'Disponible',responsibilities:[`Acompañar las tareas de ${name.toLowerCase()}`,'Coordinar prioridades con el equipo'],skills:['Organización','Seguimiento'],connections:['Sin conexiones configuradas'],tasks:['Sin tareas reales asignadas'],activity:['Sin actividad real registrada']})));
export const simulatedActivity=[{name:'Agente Coordinador',action:'Espacio de coordinación preparado',time:'Ahora',color:'mint'},{name:'Producción',action:'Área de trabajo disponible para configurar',time:'Hoy',color:'blue'},{name:'Marketing',action:'Departamento listo para organizar',time:'Hoy',color:'pink'}];
