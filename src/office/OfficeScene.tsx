'use client';
import { useEffect, useRef, useState } from 'react';

export default function OfficeScene() {
  const parent = useRef<HTMLDivElement>(null);
  const [error,setError] = useState(false);
  useEffect(() => {
    let game: {destroy:(removeCanvas:boolean)=>void}|undefined;
    let cancelled = false;
    import('phaser').then(({default: Phaser}) => {
      if (cancelled || !parent.current) return;
      class Preview extends Phaser.Scene {
        create() {
          const g=this.add.graphics();
          g.fillStyle(0xe7e3d7); g.fillRoundedRect(30,25,700,370,18);
          g.lineStyle(1,0xd3d0c6,0.7);
          for(let x=45;x<720;x+=30) {g.lineBetween(x,40,x,380);}
          for(let y=40;y<385;y+=30) {g.lineBetween(45,y,715,y);}
          const zones=[{x:60,y:58,w:295,h:135,c:0xd3dccc,t:'DIRECCIÓN Y COORDINACIÓN'},{x:375,y:58,w:320,h:135,c:0xdde4d7,t:'ADMINISTRACIÓN'},{x:60,y:214,w:400,h:150,c:0xd9d8c5,t:'PRODUCCIÓN'},{x:480,y:214,w:215,h:150,c:0xe6d8ce,t:'MARKETING'}];
          zones.forEach(z=>{g.fillStyle(z.c);g.fillRoundedRect(z.x,z.y,z.w,z.h,10);g.lineStyle(2,0xffffff,0.75);g.strokeRoundedRect(z.x,z.y,z.w,z.h,10);this.add.text(z.x+17,z.y+15,z.t,{fontFamily:'Arial',fontSize:'11px',color:'#657066',fontStyle:'bold'});});
          const workstations=[[90,110],[180,110],[270,110],[405,110],[500,110],[590,110],[95,270],[190,270],[285,270],[380,270],[515,270],[605,270]];
          workstations.forEach(([x,y],i)=>{g.fillStyle(0x778c78);g.fillRoundedRect(x,y,50,30,5);g.fillStyle(0xf7f5ed);g.fillRoundedRect(x+8,y+5,34,19,3);const dot=this.add.circle(x+25,y+41,5,i%2?0x8eaa9a:0xc2a180);this.tweens.add({targets:dot,alpha:0.55,duration:1000+i*80,yoyo:true,repeat:-1});});
          this.add.text(300,379,'VISTA TÉCNICA PRELIMINAR', {fontFamily:'Arial',fontSize:'10px',color:'#8b9188'});
        }
      }
      game=new Phaser.Game({type:Phaser.AUTO,width:760,height:420,parent:parent.current,backgroundColor:'#f4f3ee',scene:Preview,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH}});
    }).catch(()=>{ if(!cancelled) setError(true); });
    return () => {cancelled=true;game?.destroy(true);};
  },[]);
  return <div ref={parent} className="phaser-scene" role="img" aria-label="Diagrama técnico preliminar de la oficina por áreas">{error && <p>No se pudo cargar la vista técnica.</p>}</div>;
}
