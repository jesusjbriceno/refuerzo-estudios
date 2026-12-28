// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Mapa.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import '../../5-primaria/matematicas/primer-trimestre/mapa.js'
const {destinos,montar} = globalThis.Mat5Mapa
test('Siete destinos, 41 talleres y retos',()=>{
  assert.equal(new Set(destinos.map(d=>d.id)).size,7)
  assert.deepEqual(destinos.map(d=>d.talleres.length),[6,6,5,6,8,6,4])
  for(const d of destinos) assert.ok(d.pregunta && d.respuesta && d.x>0 && d.x<100 && d.y>0 && d.y<100)
})
test('Selección de cada destino y desmontaje',()=>{
  globalThis.document={createElement:()=>({style:{},children:[],append(el){this.children.push(el)},setAttribute(){},remove(){this.removed=true}})}
  let nav, seleccionado
  const quitar=montar({replaceChildren(el){nav=el}},d=>seleccionado=d)
  assert.equal(nav.children.length,7)
  nav.children.forEach((b,i)=>{b.onclick();assert.equal(seleccionado,destinos[i])})
  quitar()
  assert.ok(nav.removed)
  delete globalThis.document
})
test('Recursos WebP locales',()=>{
  for(const n of ['mapa','atlas']) assert.equal(readFileSync(new URL('../../5-primaria/matematicas/primer-trimestre/'+n+'.webp',import.meta.url)).toString('ascii',8,12),'WEBP')
})
