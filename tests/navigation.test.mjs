import test from 'node:test';
import assert from 'node:assert/strict';
import {isWalkable,buildNavigationGrid} from '../src/office/navigation.ts';

test('la huella de una máquina bloquea el movimiento, el pasillo permanece libre',()=>{
  const obstacles=[{x:100,y:100,w:60,h:40}];
  assert.equal(isWalkable(100,100,obstacles),false);
  assert.equal(isWalkable(130,100,obstacles),false);
  assert.equal(isWalkable(180,100,obstacles),true);
});
test('la cuadrícula marca las celdas bloqueadas para una futura búsqueda de rutas',()=>{
  const grid=buildNavigationGrid(100,100,20,[{x:50,y:50,w:20,h:20}]);
  assert.equal(grid.length,5);
  assert.equal(grid[2][2],false);
  assert.equal(grid[0][0],true);
});
