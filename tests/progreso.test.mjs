import test from 'node:test'
import assert from 'node:assert/strict'
import {Retos, Progreso} from '../comun/progreso.js'

function navegador(datos={}){
  const memoria=new Map(Object.entries(datos))
  return {memoria,getItem:k=>memoria.get(k),setItem:(k,v)=>memoria.set(k,v),removeItem:k=>memoria.delete(k)}
}
const ids=['muelle','movimiento','orbitas']
for(const marca of ['caminodeclase','cambiodeclase','entreclases']){
  test('Física recupera por el orden histórico de '+marca,()=>{
    const clave=marca+':4-eso:fisica:fisica-t1:v1'
    const store=navegador({[clave]:'{"last":5,"results":{"0":true,"1":false,"5":true,"8":true}}'})
    const retos=new Retos(ids)
    const p=new Progreso('fisica',retos,store)
    assert.equal(p.leer().last,'muelle')
    assert.equal(retos.aciertos,0)
    p.recuperar(p.leer())
    assert.equal(retos.aciertos,2)
    assert.equal(retos.siguiente('orbitas',true),'movimiento')
    p.guardar()
    const otro=new Progreso('fisica',new Retos([...ids].reverse()),store)
    otro.recuperar(otro.leer())
    assert.equal(otro.retos.estado('orbitas'),true)
    assert.equal(otro.last,'muelle')
    otro.borrar()
    assert.equal(store.memoria.size,0)
  })
}
test('Filosofía conserva mesas y épocas, ignora actividades desconocidas y borra solo su materia',()=>{
  const store=navegador({'camino.filosofia.cafe.v1':'["m","mileto","ajeno"]',otra:'intacta'})
  const p=new Progreso('filosofia',new Retos(['mileto','m','d']),store)
  p.recuperar(p.leer())
  assert.equal(p.retos.aciertos,2)
  p.guardar()
  p.borrar()
  assert.deepEqual([...store.memoria],[['otra','intacta']])
})
test('Sin consentimiento no se consulta ni escribe almacenamiento',()=>{
  const p=new Progreso('biologia',new Retos(['celula']),new Proxy({},{get(){throw Error('bloqueado')}}))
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
  const p=new Progreso('biologia',new Retos(['celula']),store)
  store.setItem(p.clave,'{')
  assert.throws(()=>p.leer())
  assert.equal(store.getItem(p.clave),'{')
  assert.equal(p.activo,false)
})
test('Los talleres mantienen sus niveles y la ronda por id tras un cambio de orden',()=>{
  const store=navegador()
  const p=new Progreso('matematicas-b',new Retos(['ruffini','potencias']),store)
  p.practica.ruffini={nivel:2,final:true}
  p.practica.potencias={nivel:80,final:'sí'}
  p.guardar()
  const q=new Progreso('matematicas-b',new Retos(['potencias','ruffini']),store)
  q.recuperar(q.leer())
  assert.deepEqual(q.practica.ruffini,{nivel:2,final:true})
  assert.deepEqual(q.practica.potencias,{nivel:0,final:false})
})
