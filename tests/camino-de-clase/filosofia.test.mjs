import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('Café • todas las ramas son accesibles y permiten terminar',()=>{
  const {version,mesas,nodos,personajes}=JSON.parse(readFileSync(new URL('../../4-eso/filosofia/primer-trimestre/cafe.json',import.meta.url)))
  assert.equal(version,1)
  assert.equal(mesas.length,personajes.length+1)
  const vistos=new Set(mesas.map(m=>m.inicio))
  const salida=new Set()
  for(const id of vistos){
    const n=nodos[id]
    assert.ok(n && personajes[n.personaje] && [0,1,2].includes(n.expresion) && n.texto,id)
    if(!n.opciones.length) salida.add(id)
    for(const o of n.opciones){
      assert.ok(o.texto && Object.hasOwn(nodos,o.destino),id)
      vistos.add(o.destino)
    }
  }
  assert.equal(vistos.size,Object.keys(nodos).length)
  let prev
  do{
    prev=salida.size
    for(const id of vistos)
      if(nodos[id].opciones.some(o=>salida.has(o.destino))) salida.add(id)
  }while(prev!==salida.size)
  assert.deepEqual(salida,vistos)
})
