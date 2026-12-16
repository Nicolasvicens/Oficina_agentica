'use client';
import {useRef,useState} from 'react';
import {Maximize2,Minus,Plus} from 'lucide-react';
import OfficeScene from './OfficeScene';
import type {Machine} from './mapData';

export default function OfficeView({onAgent,onMachine}:{onAgent:(id:string)=>void;onMachine:(m:Machine)=>void}){
  const [focus,setFocus]=useState('Oficina');
  const [zoom,setZoom]=useState(0);
  const [expanded,setExpanded]=useState(false);
  const container=useRef<HTMLDivElement>(null);
  const locations=['Oficina','Dirección','Coordinación','Administración','Marketing','Producción','P01','P02','P03','P04','Reuniones','Descanso'];
  return <div className={'office-view'+(expanded?' expanded':'')} ref={container}>
    <div className="office-toolbar"><div className="office-locations" aria-label="Enfocar departamento">{locations.map(x=><button key={x} className={focus===x?'active':''} onClick={()=>setFocus(x)}>{x}</button>)}</div><div className="camera-actions"><button onClick={()=>setZoom(x=>x-1)} aria-label="Alejar cámara"><Minus size={17}/></button><button onClick={()=>setZoom(x=>x+1)} aria-label="Acercar cámara"><Plus size={17}/></button><button onClick={()=>{if(expanded){setExpanded(false);return;} if(document.fullscreenElement){void document.exitFullscreen().catch(()=>setExpanded(false));return;} const request=container.current?.requestFullscreen();if(request)void request.catch(()=>setExpanded(true));else setExpanded(true);}} aria-label={expanded?'Salir de vista ampliada':'Pantalla completa'}><Maximize2 size={17}/></button></div></div>
    <OfficeScene focus={focus} zoomCommand={zoom} onAgent={onAgent} onMachine={onMachine}/>
    <div className="office-hint"><span>Arrastrá para mover · Rueda para zoom · Seleccioná un agente o equipo · Flechas para mover el agente seleccionado</span><b>RECURSOS PROVISIONALES · DATOS SIMULADOS</b></div>
  </div>;
}
