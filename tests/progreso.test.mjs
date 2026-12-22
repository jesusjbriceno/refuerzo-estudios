import test from 'node:test'
import assert from 'node:assert/strict'
import {Retos, Progreso} from '../comun/progreso.js'

// Ficha mínima: el progreso no depende de las materias de un centro.
const ficha=id=>({curso:'1-curso',id,trimestre:'primer-trimestre'})
const ids=['muelle','movimiento','orbitas']

function navegador(datos={}){
  const memoria=new Map(Object.entries(datos))
  return {memoria,getItem:k=>memoria.get(k),setItem:(k,v)=>memoria.set(k,v),removeItem:k=>memoria.delete(k)}
}

test('Sin consentimiento no se consulta ni escribe almacenamiento',()=>{
  const p=new Progreso(ficha('biologia'),new Retos(['celula']),new Proxy({},{get(){throw Error('bloqueado')}}))
  p.visitar('celula')
  assert.throws(()=>p.guardar(),/bloqueado/)
  assert.equal(p.activo,false)
  assert.throws(()=>p.leer(),/bloqueado/)
})
test('Retos distingue pendientes y fallos y evita contar dos veces',()=>{
  assert.throws(()=>new Retos(['a','a']))
  const r=new Retos(['a','b','c'])
  r.responder('b',false)
  r.responder('a',true)
  r.responder('a',true)
  assert.equal(r.aciertos,1)
  assert.equal(r.siguiente('b'),'c')
  assert.equal(r.siguiente('b',true),'b')
  r.responder('b',true)
  assert.equal(r.siguiente('b',true),undefined)
})

test('Una copia dañada no se borra al intentar leerla',()=>{
  const store=navegador()
  const p=new Progreso(ficha('biologia'),new Retos(['celula']),store)
  store.setItem(p.clave,'{')
  assert.throws(()=>p.leer())
  assert.equal(store.getItem(p.clave),'{')
  assert.equal(p.activo,false)
})

test('Dos sesiones conservan aciertos y no reponen una partida borrada',()=>{
  const store=navegador()
  const abrir=()=>new Progreso(ficha('fisica'),new Retos(ids),store)
  const a=abrir(),b=abrir()
  a.guardar()
  b.recuperar(b.leer())
  a.retos.responder('orbitas',true)
  a.guardar()
  b.retos.responder('muelle',true)
  b.guardar()
  assert.deepEqual(a.leer().results,{orbitas:true,muelle:true})
  a.borrar()
  assert.throws(()=>b.visitar('muelle'))
  assert.equal(store.memoria.size,0)
})
test('Las políticas distinguen último intento, dominio adquirido y primera elección',()=>{
  const r=new Retos(['a'])
  r.corregir('a',1,1)
  r.corregir('a',2,1,true)
  assert.equal(r.aciertos,1)
  r.corregir('a',2,1)
  assert.equal(r.fallos,1)
})

