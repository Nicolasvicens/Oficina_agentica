export type Obstacle={x:number;y:number;w:number;h:number};
/** Geometría independiente de Phaser para movimiento y futura búsqueda de rutas. */
export function isWalkable(x:number,y:number,obstacles:Obstacle[],radius=12):boolean {
  return !obstacles.some(o=>x>o.x-o.w/2-radius&&x<o.x+o.w/2+radius&&y>o.y-o.h/2-radius&&y<o.y+o.h/2+radius);
}
export function buildNavigationGrid(width:number,height:number,cellSize:number,obstacles:Obstacle[]):boolean[][] {
  return Array.from({length:Math.ceil(height/cellSize)},(_,row)=>Array.from({length:Math.ceil(width/cellSize)},(_,col)=>isWalkable((col+.5)*cellSize,(row+.5)*cellSize,obstacles)));
}
