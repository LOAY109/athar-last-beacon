import assert from 'node:assert/strict';
import {fresh,sanitize,afford,pay,RECIPES,heightAt,ISLANDS,islandAt} from './rules.mjs';
import * as M from './models.js';
import {bake} from './optimize.js';
import * as T from './three.module.js';
const s=fresh();assert.equal(s.tools.raft,false);assert.equal(s.inv.water,3);assert.equal(sanitize({}),null);assert.equal(sanitize({...s,health:-50}).health,1);assert.equal(sanitize({...s,inv:{...s.inv,wood:-9}}).inv.wood,0);assert.equal(sanitize({...s,cores:[true,false,true]}).inv.core,2);
let before=JSON.stringify(s.inv);assert.equal(pay(s.inv,RECIPES.raft.cost),false);assert.equal(JSON.stringify(s.inv),before);
for(const r of Object.values(RECIPES)){const inv={wood:100,stone:100,fiber:100,food:100,water:100,metal:100};assert.ok(afford(inv,r.cost));assert.ok(pay(inv,r.cost));for(const [k,n]of Object.entries(r.cost))assert.equal(inv[k],100-n)}
for(let i=0;i<3;i++){const a=ISLANDS[i];assert.equal(islandAt(a.x,a.z),i);assert.ok(heightAt(a.x,a.z)>2);assert.ok(heightAt(a.x+a.rx+10,a.z)<0)}assert.ok(heightAt(0,23)>.7);
for(const [x,z]of [[8,-7],[85,-40],[50,60],[-13,-8],[-12,12]])assert.ok(heightAt(x,z)>1);
const factories=[()=>M.tree(),()=>M.palm(),()=>M.rock(),()=>M.bush(true),M.metal,M.raft,()=>M.building('fire'),()=>M.building('shelter'),()=>M.building('purifier'),M.ruin,M.transmitter,M.wreck];for(const f of factories){let g=f(),meshes=0;g.traverse(o=>{if(o.isMesh){meshes++;assert.ok(o.geometry.attributes.position.count>0)}});assert.ok(meshes>0);let box=new T.Box3().setFromObject(g);assert.ok(!box.isEmpty());assert.ok(Number.isFinite(box.max.y))}
const human=M.human();assert.equal(human.limbs.length,4);assert.equal(M.boar().legs.length,4);assert.equal(M.guardian().legs.length,4);
let source=M.tree();let pre=0;source.traverse(o=>{if(o.isMesh)pre++});bake(source);let post=0;source.traverse(o=>{if(o.isMesh){post++;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++)assert.ok(Number.isFinite(a.getX(i)))}});assert.ok(post<pre);console.log('PASS: save validation, atomic crafting costs, all biomes and quest landmark terrain, 12 model factories, actor limbs, static mesh optimization.');
