'use client';
import {useEffect,useRef,useState} from 'react';
import {agents} from '@/modules/organization/data';
import {agentPositions,focusPoints,humans,machines,world,zones,type Machine} from './mapData';
import {isWalkable} from './navigation';
import {assetRegistry} from './assetRegistry';

type OfficeProps={focus:string; zoomCommand:number; onAgent:(id:string)=>void; onMachine:(machine:Machine)=>void};

export default function OfficeScene({focus,zoomCommand,onAgent,onMachine}:OfficeProps) {
  const parent=useRef<HTMLDivElement>(null);
  const sceneRef=useRef<Phaser.Scene|null>(null);
  const previousZoom=useRef(0);
  const callbacks=useRef({onAgent,onMachine});
  const [error,setError]=useState(false);
  useEffect(()=>{callbacks.current={onAgent,onMachine};},[onAgent,onMachine]);
  useEffect(()=>{
    let game:Phaser.Game|undefined; let cancelled=false;
    import('phaser').then(({default:Phaser})=>{
      if(cancelled||!parent.current)return;
      class Office extends Phaser.Scene {
        private moving:Phaser.GameObjects.Container|null=null;
        private cursors?:Phaser.Types.Input.Keyboard.CursorKeys;
        private dragging=false;
        private last={x:0,y:0};
        preload(){this.load.image('office-atlas',assetRegistry.officeAtlas);}
        create(){
          sceneRef.current=this;
          const atlas=this.textures.get('office-atlas');
          const image=atlas.getSourceImage();
          if(image&&image.width>0&&image.height>0){const w=Math.floor(image.width/3),h=Math.floor(image.height/2);for(let i=0;i<6;i++)atlas.add(`piece-${i}`,0,(i%3)*w,Math.floor(i/3)*h,w,h);}
          this.cameras.main.setBounds(0,0,world.width,world.height).setZoom(.52).centerOn(960,560);
          const floor=this.add.graphics().setDepth(0);
          floor.fillStyle(0xc9c8bc).fillRect(0,0,world.width,world.height);
          floor.lineStyle(1,0xb7b7ac,.35);
          for(let x=0;x<world.width;x+=45)floor.lineBetween(x,0,x,world.height);
          for(let y=0;y<world.height;y+=45)floor.lineBetween(0,y,world.width,y);
          // Circulation lanes remain unobstructed between configurable rooms.
          floor.fillStyle(0xb9beb0).fillRect(0,245,world.width,45).fillRect(0,625,world.width,35);
          floor.lineStyle(4,0xe4c858,.95).lineBetween(0,250,world.width,250).lineBetween(0,286,world.width,286).lineBetween(0,630,world.width,630).lineBetween(0,655,world.width,655);
          zones.forEach(z=>{
            const room=this.add.graphics().setDepth(1);
            room.fillStyle(0x536157,.16).fillRect(z.x+8,z.y+11,z.w,z.h);
            room.fillStyle(z.color).fillRect(z.x,z.y,z.w,z.h);
            room.lineStyle(4,0xf5f4e8).strokeRect(z.x,z.y,z.w,z.h);
            room.lineStyle(3,0x83a89d,.72).lineBetween(z.x+8,z.y+z.h-4,z.x+z.w-8,z.y+z.h-4);
            const wooden=['pablo','nicolas','coord','admin','marketing'].includes(z.id);
            room.lineStyle(1,wooden?0x795537:0xa6b1a4,wooden?.55:.4);
            for(let x=z.x+20;x<z.x+z.w;x+=40)room.lineBetween(x,z.y+10,x,z.y+z.h-10);
            for(let y=z.y+20;y<z.y+z.h;y+=40)room.lineBetween(z.x+10,y,z.x+z.w-10,y);
            room.fillStyle(0x304b43).fillRect(z.x+2,z.y+2,z.w-4,24);
            this.add.text(z.x+12,z.y+7,z.name,{fontFamily:'Arial',fontSize:'13px',fontStyle:'bold',color:'#f0ecda'}).setDepth(3);
          });
          // Workstations, desks, plants and meeting table are independent provisional objects.
          const furniture=this.add.graphics().setDepth(4);
          [[90,105],[340,105],[590,100],[815,70],[940,70],[1065,70],[865,145],[1010,145],[1235,70],[1355,70],[1475,70],[1285,145],[1425,145],[85,390],[225,390]].forEach(([x,y])=>{
            if(atlas.has('piece-0')){this.add.image(x+35,y+8,'office-atlas','piece-0').setDisplaySize(115,115).setDepth(50+y);return;}
            furniture.fillStyle(0x465c50,.22).fillRect(x+5,y+8,65,31).fillStyle(0x947453).fillRect(x,y,65,30).fillStyle(0xd4b58b).fillRect(x+4,y+3,57,19).fillStyle(0x536d65).fillRect(x+15,y-11,31,17).fillStyle(0xc8ddd5).fillRect(x+18,y-8,25,11);
          });
          furniture.fillStyle(0x9a7957).fillRoundedRect(1680,105,150,60,18).fillStyle(0xe6c995).fillRoundedRect(1690,110,130,40,14);
          if(atlas.has('piece-3'))[[820,60],[1050,60],[1250,60],[1495,60],[45,70],[300,70]].forEach(([x,y])=>this.add.image(x,y,'office-atlas','piece-3').setDisplaySize(75,75).setDepth(20+y));
          if(atlas.has('piece-4'))[[75,200],[495,200],[775,200],[1200,200],[1600,200],[360,540],[1850,590]].forEach(([x,y])=>this.add.image(x,y,'office-atlas','piece-4').setDisplaySize(65,65).setDepth(20+y));
          if(atlas.has('piece-5'))this.add.image(1755,135,'office-atlas','piece-5').setDisplaySize(170,120).setDepth(155);
          [[75,550],[345,550],[1640,210],[370,900],[1140,960]].forEach(([x,y])=>{furniture.fillStyle(0x875f46).fillRect(x,y,20,16).fillStyle(0x6f9872).fillCircle(x+10,y-2,14).fillStyle(0x88b38a).fillCircle(x+5,y-9,8);});
          machines.forEach(m=>{
            const body=this.add.graphics();
            body.fillStyle(0x354b42,.24).fillRect(7,8,m.w,m.h);
            if(m.type==='mesa'){
              body.fillStyle(0x8a694c).fillRect(0,0,m.w,m.h).fillStyle(0xd9b583).fillRect(5,5,m.w-10,m.h-12).fillStyle(0x9c7c55).fillRect(10,12,m.w-20,3);
            }else if(m.type==='embaladora'){
              body.fillStyle(0x6b867a).fillRect(0,10,m.w,m.h-10).fillStyle(0xaabeb1).fillRect(7,15,m.w-14,m.h-22).lineStyle(8,0x5e7770).strokeCircle(m.w/2,m.h/2+3,22).lineStyle(2,0xe4e5d8).strokeCircle(m.w/2,m.h/2+3,14);
            }else{
              body.fillStyle(0x4b645b).fillRect(0,0,m.w,m.h).fillStyle(0x9eb2a4).fillRect(4,4,m.w-8,m.h-9).fillStyle(0xdde3d8).fillRect(9,8,m.w-18,m.h-21);
              if(m.type==='cnc'){body.fillStyle(0x738e81).fillRect(m.w/2-4,8,8,m.h-19).fillStyle(0xe3bd55).fillRect(m.w/2-10,16,20,9).lineStyle(2,0x6e857b).strokeRect(14,12,m.w-28,m.h-30);}
              else if(m.type==='laser'){body.fillStyle(0x647f7a).fillRect(12,10,m.w-24,m.h-25).fillStyle(0xb0d2ca).fillRect(16,13,m.w-32,m.h-31);}
              else {body.fillStyle(0x6e8e80).fillRect(12,15,m.w-24,9).fillStyle(0xe1c251).fillRect(m.w-20,5,10,6);}
              body.fillStyle(0x334b41).fillRect(m.w-12,m.h-10,6,5);
            }
            const hit=this.add.zone(m.w/2,m.h/2,m.w,m.h).setInteractive({useHandCursor:true});
            const container=this.add.container(m.x-m.w/2,m.y-m.h/2,[body,hit]).setDepth(100+m.y);
            hit.on('pointerdown',()=>{this.dragging=false;callbacks.current.onMachine(m);});
            this.add.text(m.x,m.y+m.h/2+6,m.id,{fontFamily:'Arial',fontSize:'10px',color:'#40584d',backgroundColor:'#f4f4e9'}).setOrigin(.5,0).setDepth(110+m.y);
            container.setData('machine',m.id);
          });
          const drawPerson=(x:number,y:number,color:number,label:string,id?:string)=>{
            const art=this.add.graphics();
            art.fillStyle(0x314c40,.24).fillEllipse(0,18,29,12);
            art.fillStyle(0x425a54).fillRect(-8,9,6,11).fillRect(2,9,6,11);
            art.fillStyle(color).fillRoundedRect(-11,-8,22,20,5).fillStyle(0xe3b58e).fillCircle(0,-15,9);
            art.fillStyle(0x4b4b3d).fillRect(-8,-24,16,5).fillStyle(0xffffff).fillRect(-4,-17,2,2).fillRect(3,-17,2,2);
            art.lineStyle(2,0xe3b58e).lineBetween(-10,-4,-15,5).lineBetween(10,-4,15,5);
            const target=this.add.zone(0,0,40,52).setInteractive({useHandCursor:true});
            const caption=this.add.text(0,26,label,{fontFamily:'Arial',fontSize:'10px',color:'#354c40',backgroundColor:'#f7f5eb'}).setOrigin(.5,0);
            const visual=atlas.has('piece-2')?this.add.image(0,-8,'office-atlas','piece-2').setDisplaySize(68,68):art;
            const character=this.add.container(x,y,[visual,target,caption]).setDepth(100+y);
            if(id)target.on('pointerdown',()=>{this.dragging=false;this.moving=character;callbacks.current.onAgent(id);});
          };
          agents.forEach(a=>{const position=agentPositions[a.id]; if(position)drawPerson(position.x,position.y,0x699982,a.name,a.id);});
          humans.forEach(h=>drawPerson(h.x,h.y,0xb4816e,h.name));
          this.cursors=this.input.keyboard?.createCursorKeys();
          this.input.on('pointerdown',(p:Phaser.Input.Pointer,objects:Phaser.GameObjects.GameObject[])=>{if(objects.length===0){this.dragging=true;this.last={x:p.x,y:p.y};}});
          this.input.on('pointerup',()=>{this.dragging=false;});
          this.input.on('pointermove',(p:Phaser.Input.Pointer)=>{if(!this.dragging||!p.isDown)return;const cam=this.cameras.main;cam.scrollX-=(p.x-this.last.x)/cam.zoom;cam.scrollY-=(p.y-this.last.y)/cam.zoom;this.last={x:p.x,y:p.y};});
          this.input.on('wheel',(_p:Phaser.Input.Pointer,_over:unknown,_dx:number,dy:number)=>{const camera=this.cameras.main;camera.setZoom(Phaser.Math.Clamp(camera.zoom+(dy>0?-.08:.08),.4,1.8));});
        }
        update(){
          if(!this.moving||!this.cursors)return;
          const dx=(this.cursors.right.isDown?2:0)-(this.cursors.left.isDown?2:0),dy=(this.cursors.down.isDown?2:0)-(this.cursors.up.isDown?2:0);
          if(!dx&&!dy)return;
          const nx=Phaser.Math.Clamp(this.moving.x+dx,15,world.width-15),ny=Phaser.Math.Clamp(this.moving.y+dy,20,world.height-15);
          if(isWalkable(nx,ny,machines))this.moving.setPosition(nx,ny).setDepth(100+ny);
        }
      }
      game=new Phaser.Game({type:Phaser.AUTO,width:1100,height:650,parent:parent.current,backgroundColor:'#d5d9ce',scene:Office,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH}});
    }).catch(()=>{if(!cancelled)setError(true);});
    return()=>{cancelled=true;sceneRef.current=null;game?.destroy(true);};
  },[]);
  useEffect(()=>{const scene=sceneRef.current;const point=focusPoints[focus];if(scene&&point)scene.cameras.main.pan(point.x,point.y,400,'Sine.easeInOut').zoomTo(point.zoom,400);},[focus]);
  useEffect(()=>{const scene=sceneRef.current;const delta=zoomCommand-previousZoom.current;previousZoom.current=zoomCommand;if(scene&&delta)scene.cameras.main.setZoom(Math.max(.4,Math.min(1.8,scene.cameras.main.zoom+(delta>0?.12:-.12))));},[zoomCommand]);
  return <div ref={parent} className="phaser-scene" aria-label="Oficina virtual simulada; arrastrá para mover la cámara" role="img">{error&&<p>No se pudo cargar la oficina.</p>}</div>;
}
