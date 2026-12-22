import test from 'node:test'
import assert from 'node:assert/strict'
import registro from '../../comun/materias.js'
import {Retos,Progreso} from '../../comun/progreso.js'
import {dirCentro} from '../../scripts/centro.mjs'
import {cargarCentro} from '../../scripts/esquemas.mjs'

const ficha=id=>registro.materias.find(m=>m.id===id)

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
    const p=new Progreso(ficha('fisica'),retos,store)
    assert.equal(p.leer().last,'muelle')
    assert.equal(retos.aciertos,0)
    p.recuperar(p.leer())
    assert.equal(retos.aciertos,2)
    assert.equal(retos.siguiente('orbitas',true),'movimiento')
    p.guardar()
    const otro=new Progreso(ficha('fisica'),new Retos([...ids].reverse()),store)
    otro.recuperar(otro.leer())
    assert.equal(otro.retos.estado('orbitas'),true)
    assert.equal(otro.last,'muelle')
    otro.borrar()
    assert.equal(store.memoria.size,0)
  })
}

test('Filosofía conserva mesas y épocas, ignora actividades desconocidas y borra solo su materia',()=>{
  const store=navegador({'camino.filosofia.cafe.v1':'["m","mileto","ajeno"]',otra:'intacta'})
  const p=new Progreso(ficha('filosofia'),new Retos(['mileto','m','d']),store)
  p.recuperar(p.leer())
  assert.equal(p.retos.aciertos,2)
  p.guardar()
  p.borrar()
  assert.deepEqual([...store.memoria],[['otra','intacta']])
})

test('Los talleres mantienen sus niveles y la ronda por id tras un cambio de orden',()=>{
  const store=navegador()
  const p=new Progreso(ficha('matematicas-b'),new Retos(['ruffini','potencias']),store)
  p.practica.ruffini={nivel:2,final:true}
  p.practica.potencias={nivel:80,final:'sí'}
  p.guardar()
  const q=new Progreso(ficha('matematicas-b'),new Retos(['potencias','ruffini']),store)
  q.recuperar(q.leer())
  assert.deepEqual(q.practica.ruffini,{nivel:2,final:true})
  assert.deepEqual(q.practica.potencias,{nivel:0,final:false})
})

test('La v2 tiene prioridad y la cuota agotada conserva la copia anterior',()=>{
  const store=navegador({'camino.filosofia.cafe.v1':'["m"]'})
  const p=new Progreso(ficha('filosofia'),new Retos(['m','n']),store)
  p.retos.responder('n',true)
  p.guardar()
  store.setItem=()=>{throw new DOMException('lleno','QuotaExceededError')}
  p.retos.responder('m',true)
  assert.throws(()=>p.guardar(),{name:'QuotaExceededError'})
  assert.deepEqual(p.leer().results,{n:true})
})

test('El segundo trimestre y un curso distinto no heredan claves ni migraciones de Física T1',()=>{
  const {catalogo:base,interacciones}=cargarCentro(dirCentro)
  const conTrimestre=structuredClone(base)
  conTrimestre.materias.find(m=>m.id==='fisica').entregas.push({trimestre:'segundo-trimestre',recursos:[]})
  const a=registro.prepararMaterias(conTrimestre,interacciones.puestos).find(m=>m.id==='fisica')
  const otro=structuredClone(base)
  otro.cursos.push({id:'3-eso',nombre:'3.º de ESO'})
  const copia=structuredClone(base.materias.find(m=>m.id==='fisica'))
  copia.curso='3-eso'
  delete copia.compatibilidad
  delete copia.plan
  otro.materias.push(copia)
  const puestos=structuredClone(interacciones.puestos)
  puestos.push({...puestos.find(p=>p.materia==='4-eso/fisica'),materia:'3-eso/fisica'})
  const b=registro.prepararMaterias(otro,puestos).find(m=>m.id==='fisica'&&m.curso==='3-eso')
  const claves=[...a.entregas,b].map(m=>new Progreso(m,new Retos(['x'])).claves)
  assert.deepEqual(claves[1],['caminodeclase:4-eso:fisica:segundo-trimestre:v2'])
  assert.deepEqual(claves[2],['caminodeclase:3-eso:fisica:primer-trimestre:v2'])
  assert.equal(a.entregas[1].href,'4-eso/fisica/segundo-trimestre/index.html')
})
