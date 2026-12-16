import { agents } from '@/modules/organization/data';
export type Zone={id:string;name:string;x:number;y:number;w:number;h:number;color:number;department:string};
export type Machine={id:string;name:string;type:string;sector:string;x:number;y:number;w:number;h:number;state:string;agentId:string;tasks:string[]};
export const world={width:1920,height:1200};
export const zones:Zone[]=[
 {id:'pablo',name:'PABLO VICENS',x:35,y:45,w:235,h:180,color:0xe4d6bd,department:'Dirección'},
 {id:'nicolas',name:'NICOLÁS VICENS',x:285,y:45,w:235,h:180,color:0xe4d6bd,department:'Dirección'},
 {id:'coord',name:'COORDINACIÓN',x:535,y:45,w:245,h:180,color:0xd8e6d5,department:'Coordinación'},
 {id:'admin',name:'ADMINISTRACIÓN',x:800,y:45,w:405,h:180,color:0xe8e6d8,department:'Administración'},
 {id:'marketing',name:'MARKETING',x:1225,y:45,w:390,h:180,color:0xebded5,department:'Marketing'},
 {id:'meeting',name:'SALA DE REUNIONES',x:1635,y:45,w:250,h:180,color:0xe4ded0,department:'Reuniones'},
 {id:'design',name:'DISEÑO E INGENIERÍA',x:35,y:310,w:340,h:250,color:0xe4ded1,department:'Producción'},
 {id:'p01',name:'P01  MECANIZADO DE PLACAS',x:395,y:310,w:470,h:300,color:0xcdd9cf,department:'Producción'},
 {id:'p02',name:'P02  PANTÓGRAFOS',x:885,y:310,w:490,h:300,color:0xd5dfd7,department:'Producción'},
 {id:'p03',name:'P03  GRABADO Y LÁSER',x:1395,y:310,w:490,h:300,color:0xd8ded7,department:'Producción'},
 {id:'break',name:'ESPACIO COMÚN',x:35,y:675,w:340,h:250,color:0xe4dec9,department:'Descanso'},
 {id:'p04',name:'P04  ENSAMBLAJE Y EMBALAJE',x:395,y:675,w:750,h:320,color:0xe3d9c5,department:'Producción'},
];
const owner=(name:string)=>agents.find(a=>a.name===name)?.id ?? '';
export const machines:Machine[]=[
 {id:'P01-SEC-01',name:'Seccionadora Marzica Quadra 320',type:'seccionadora',sector:'P01 · Mecanizado de placas',x:480,y:435,w:115,h:55,state:'Disponible',agentId:owner('Mecanizado de placas'),tasks:['Sin tareas reales asignadas']},
 {id:'P01-CAN-01',name:'Canteadora Marzica Marathon 396JC',type:'canteadora',sector:'P01 · Mecanizado de placas',x:650,y:410,w:150,h:48,state:'Disponible',agentId:owner('Mecanizado de placas'),tasks:['Sin tareas reales asignadas']},
 {id:'P01-FLX-01',name:'Flex KDT Ultraflex 610R',type:'flex',sector:'P01 · Mecanizado de placas',x:670,y:510,w:105,h:52,state:'Disponible',agentId:owner('Mecanizado de placas'),tasks:['Sin tareas reales asignadas']},
 {id:'P02-CNC-01',name:'Pantógrafo CNC 1',type:'cnc',sector:'P02 · Pantógrafos',x:1000,y:415,w:145,h:70,state:'Disponible',agentId:owner('Pantógrafos'),tasks:['Sin tareas reales asignadas']},
 {id:'P02-CNC-02',name:'Pantógrafo CNC 2',type:'cnc',sector:'P02 · Pantógrafos',x:1195,y:490,w:145,h:70,state:'Disponible',agentId:owner('Pantógrafos'),tasks:['Sin tareas reales asignadas']},
 {id:'P03-GRA-01',name:'Grabadora láser',type:'laser',sector:'P03 · Grabado y láser',x:1480,y:410,w:100,h:55,state:'Disponible',agentId:owner('Grabado y láser'),tasks:['Sin tareas reales asignadas']},
 {id:'P03-LAS-01',name:'Cortadora DIP Laser 1',type:'laser',sector:'P03 · Grabado y láser',x:1620,y:415,w:110,h:60,state:'Disponible',agentId:owner('Grabado y láser'),tasks:['Sin tareas reales asignadas']},
 {id:'P03-LAS-02',name:'Cortadora DIP Laser 2',type:'laser',sector:'P03 · Grabado y láser',x:1760,y:500,w:110,h:60,state:'Disponible',agentId:owner('Grabado y láser'),tasks:['Sin tareas reales asignadas']},
 {id:'P04-MES-01',name:'Mesa de ensamblaje 1',type:'mesa',sector:'P04 · Ensamblaje y embalaje',x:515,y:780,w:120,h:65,state:'Disponible',agentId:owner('Ensamblaje y embalaje'),tasks:['Sin tareas reales asignadas']},
 {id:'P04-MES-02',name:'Mesa de ensamblaje 2',type:'mesa',sector:'P04 · Ensamblaje y embalaje',x:700,y:780,w:120,h:65,state:'Disponible',agentId:owner('Ensamblaje y embalaje'),tasks:['Sin tareas reales asignadas']},
 {id:'P04-EMB-01',name:'Embaladora orbital Lett Emballtec',type:'embaladora',sector:'P04 · Ensamblaje y embalaje',x:1005,y:810,w:110,h:70,state:'Disponible',agentId:owner('Ensamblaje y embalaje'),tasks:['Sin tareas reales asignadas']},
];
export const agentPositions:Record<string,{x:number;y:number}>={
 '0-0':{x:650,y:155},'1-0':{x:840,y:145},'1-1':{x:910,y:145},'1-2':{x:980,y:145},'1-3':{x:1050,y:145},'1-4':{x:1120,y:145},
 '2-0':{x:120,y:450},'2-1':{x:260,y:450},'2-2':{x:535,y:535},'2-3':{x:1110,y:550},'2-4':{x:1540,y:550},'2-5':{x:900,y:890},
 '3-0':{x:1260,y:145},'3-1':{x:1330,y:145},'3-2':{x:1400,y:145},'3-3':{x:1470,y:145},'3-4':{x:1540,y:145},
};
export const humans=[{id:'human-pablo',name:'Pablo Vicens',x:150,y:150},{id:'human-nicolas',name:'Nicolás Vicens',x:400,y:150}];
export const focusPoints:Record<string,{x:number;y:number;zoom:number}>={'Oficina':{x:960,y:560,zoom:.52},'Dirección':{x:280,y:145,zoom:1.05},'Coordinación':{x:655,y:145,zoom:1.3},'Administración':{x:1000,y:145,zoom:1.05},'Marketing':{x:1420,y:145,zoom:1.05},'Producción':{x:1130,y:600,zoom:.70},'P01':{x:630,y:460,zoom:1.15},'P02':{x:1130,y:460,zoom:1.15},'P03':{x:1640,y:460,zoom:1.15},'P04':{x:770,y:835,zoom:1.0},'Reuniones':{x:1760,y:145,zoom:1.2},'Descanso':{x:205,y:800,zoom:1.2}};
