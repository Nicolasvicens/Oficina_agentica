export type Agent = { id:string; name:string; department:string; role:string; status:string; responsibilities:string[]; skills:string[]; connections:string[]; tasks:string[]; activity:string[] };
export const departments = [
  {name:'Dirección', items:['Pablo Vicens','Nicolás Vicens']},
  {name:'Coordinación', items:['Agente Coordinador']},
  {name:'Administración', items:['Soporte de Dirección','Comercial','Finanzas','Compras y Abastecimiento','RRHH y Asistencia']},
  {name:'Producción', items:['Diseño','Ingeniería','Seccionadora','Pegadora de canto','Flex y mecanizado manual','Pantógrafos CNC','Grabadora','Corte láser','Ensamblaje y embalado','Calidad','Mantenimiento','Depósito y despacho']},
  {name:'Marketing', items:['Contenido y redes','E-commerce','Diseño comercial','Branding','Análisis de mercado']},
];
export const agents:Agent[] = departments.slice(1).flatMap((department, di) => department.items.map((name, i) => ({
  id:`${di}-${i}`, name, department:department.name, role:di === 0 ? 'Coordinación general' : `Área de ${department.name.toLowerCase()}`, status:'Disponible',
  responsibilities:[`Acompañar las tareas de ${name.toLowerCase()}`, 'Coordinar con el equipo según las prioridades'],
  skills:['Organización','Seguimiento'], connections:['Sin conexiones configuradas'], tasks:['Sin tareas reales asignadas'], activity:['Sin actividad real registrada']
})));
export const simulatedActivity = [
  {name:'Agente Coordinador', action:'Espacio de coordinación preparado', time:'Ahora', color:'mint'},
  {name:'Producción', action:'Área de trabajo disponible para configurar', time:'Hoy', color:'blue'},
  {name:'Marketing', action:'Departamento listo para organizar', time:'Hoy', color:'pink'},
];
