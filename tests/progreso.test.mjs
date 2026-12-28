import test from 'node:test'
import assert from 'node:assert/strict'
import {Retos, Progreso, CopiaIlegible} from '../comun/progreso.js'
import compat from '../comun/compatibilidad.js'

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
const VIEJA='caminodeclase:1-eso:matematicas:primer-trimestre:v2'
const NUEVA='caminodeclase:2-eso:matematicas:primer-trimestre:v2'
const entregaMatematicas2=()=>({
  curso:'2-eso',id:'matematicas',trimestre:'primer-trimestre',
  adaptador:compat.traslado({claves:[VIEJA]})
})

test('Matemáticas de 2.º ESO recupera la copia de 1.º ESO y la guarda en la clave nueva',()=>{
  const ids=['ascensor','fichas','signos']
  const vieja={last:'fichas',results:{ascensor:true,fichas:false},practica:{ascensor:{nota:1}}}
  const store=navegador({[VIEJA]:JSON.stringify(vieja)})
  const p=new Progreso(entregaMatematicas2(),new Retos(ids),store)
  assert.deepEqual(p.claves,[NUEVA,VIEJA])
  const dato=p.leer()
  assert.deepEqual(dato.results,{ascensor:true,fichas:false})
  assert.equal(dato.last,'fichas')
  assert.deepEqual(dato.practica,{ascensor:{nota:1}},'no se pierde la práctica guardada')
  p.recuperar(dato)
  assert.equal(p.retos.estado('ascensor'),true)
  p.guardar()
  const guardada=JSON.parse(store.getItem(NUEVA))
  assert.deepEqual(guardada.results,{ascensor:true,fichas:false})
  assert.deepEqual(guardada.practica,{ascensor:{nota:1}})
  assert.ok(store.getItem(VIEJA),'la clave antigua no se borra al guardar')
})

test('La clave nueva de Matemáticas de 2.º ESO tiene prioridad sobre la antigua de 1.º ESO',()=>{
  const store=navegador({
    [VIEJA]:JSON.stringify({last:'fichas',results:{ascensor:false},practica:{}}),
    [NUEVA]:JSON.stringify({last:'signos',results:{ascensor:true,signos:true},practica:{}})
  })
  const p=new Progreso(entregaMatematicas2(),new Retos(['ascensor','fichas','signos']),store)
  const dato=p.leer()
  assert.deepEqual(dato.results,{ascensor:true,signos:true})
  assert.equal(dato.last,'signos')
})

test('Borrar el progreso de Matemáticas de 2.º ESO elimina la clave nueva y la antigua',()=>{
  const store=navegador({
    [VIEJA]:JSON.stringify({last:'fichas',results:{ascensor:true},practica:{}}),
    [NUEVA]:JSON.stringify({last:'fichas',results:{ascensor:true},practica:{}}),
    otra:'intacta'
  })
  const p=new Progreso(entregaMatematicas2(),new Retos(['ascensor','fichas']),store)
  p.borrar()
  assert.equal(store.memoria.has(NUEVA),false)
  assert.equal(store.memoria.has(VIEJA),false)
  assert.equal(store.getItem('otra'),'intacta')
})

test('Una copia antigua corrupta o con forma desconocida sigue lanzando CopiaIlegible',()=>{
  for(const crudo of ['{',JSON.stringify({results:null}),JSON.stringify({results:[]}),
    JSON.stringify({results:{ascensor:'sí'}}),JSON.stringify({last:'ascensor'})]){
    const store=navegador({[VIEJA]:crudo})
    const p=new Progreso(entregaMatematicas2(),new Retos(['ascensor','fichas']),store)
    assert.throws(()=>p.leer(),error=>error instanceof CopiaIlegible,'debe lanzar CopiaIlegible con '+crudo)
    assert.equal(store.getItem(VIEJA),crudo,'la copia dañada no se borra')
  }
})
