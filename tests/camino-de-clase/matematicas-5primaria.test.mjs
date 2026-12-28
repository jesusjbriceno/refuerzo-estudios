// Pruebas de Node de Matemáticas de 5.º de Primaria · El archipiélago de los números.
// Cubre el adaptador de la API Materia.iniciar con dobles y la estructura de la entrega.
//   node --test tests/camino-de-clase/matematicas-5primaria.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import {cargarMateria} from '../../scripts/esquemas.mjs'

const raiz=dirname(dirname(dirname(fileURLToPath(import.meta.url))))
const entrega=join(raiz,'5-primaria','matematicas','primer-trimestre')
const leer=nombre=>readFileSync(join(entrega,nombre),'utf8')
const IDS=['cifras','mina','volcan','templo','ciudad','puerto','barco']
const ISLAS=['cifras','mina','volcan','templo','ciudad','puerto']

function arrancar({estado=null,actividades=IDS}={}){
 const montajes=[]
 const llamadas={activadas:[],guardados:[],aprobadas:[],leidos:0}
 const host={}
 const escenario={querySelector:selector=>selector==='.archipielago5'?host:null}
 const contexto={
  actividades:actividades.map(id=>({id,titulo:id,tipo:'Isla'})),
  leerEstado(){llamadas.leidos++;return typeof estado==='function'?estado():estado},
  guardarEstado(dato){llamadas.guardados.push(structuredClone(dato));return true},
  activar(id){llamadas.activadas.push(id)},
  marcarAprobada(id){llamadas.aprobadas.push(id)},
  anunciar(){},
  alCambiarProgreso(){}
 }
 const oyentes={}
 const window={
  addEventListener(tipo,fn){(oyentes[tipo]??=new Set()).add(fn)},
  removeEventListener(tipo,fn){oyentes[tipo]?.delete(fn)}
 }
 const Mat5Archipielago={
  montar(hostRecibido,opciones){
   const registro={host:hostRecibido,opciones,abiertas:[],desmontado:0}
   const api={
    abrir(ruta){registro.abiertas.push(ruta);opciones.alNavegar(ruta)},
    desmontar(){registro.desmontado++}
   }
   registro.api=api
   montajes.push(registro)
   opciones.alNavegar('mapa')
   return api
  }
 }
 const Materia={iniciar:null}
 runInNewContext(leer('adaptador.js'),{Materia,Mat5Archipielago,console,window})
 const limpiar=Materia.iniciar(escenario,contexto)
 for(const m of montajes)m.opciones={...m.opciones,completadas:[...m.opciones.completadas],misiones:structuredClone(m.opciones.misiones)}
 return {host,escenario,contexto,Materia,montajes,llamadas,oyentes,limpiar,
  montaje:()=>montajes.at(-1),
  navegar:ruta=>montajes.at(-1).api.abrir(ruta),
  estado:()=>JSON.stringify({ruta:'x',completadas:[]})}
}

test('Materia.iniciar monta la experiencia en .archipielago5 sin marcar progreso',()=>{
 const prueba=arrancar()
 assert.equal(prueba.montajes.length,1)
 assert.equal(prueba.montaje().host,prueba.host)
 assert.deepEqual(prueba.montaje().opciones.completadas,[])
 assert.deepEqual(prueba.montaje().abiertas,[])
 assert.deepEqual(prueba.llamadas.aprobadas,[],'leer el estado no marca actividades aprobadas')
 assert.deepEqual(prueba.llamadas.guardados,[],'montar en el mapa no reescribe el estado')
})
test('La navegación interna guarda la ruta y activa la actividad correspondiente',()=>{
 const prueba=arrancar()
 prueba.navegar('cifras')
 assert.deepEqual(prueba.llamadas.guardados.at(-1),{ruta:'cifras',completadas:[]})
 assert.equal(prueba.llamadas.activadas.at(-1),'cifras')
 prueba.navegar('mision/templo')
 assert.deepEqual(prueba.llamadas.guardados.at(-1),{ruta:'mision/templo',completadas:[]})
 assert.equal(prueba.llamadas.activadas.at(-1),'templo')
 prueba.navegar('barco')
 assert.deepEqual(prueba.llamadas.activadas.at(-1),'barco')
 assert.deepEqual(prueba.llamadas.guardados.at(-1),{ruta:'barco',completadas:[]})
 prueba.navegar('mapa')
 assert.equal(prueba.llamadas.guardados.at(-1).ruta,'mapa')
 assert.equal(prueba.llamadas.activadas.at(-1),'barco','el mapa no activa una actividad')
})
test('Las misiones completadas se guardan una vez y se ignoran ids inválidos',()=>{
 const prueba=arrancar()
 const {alCompletar}=prueba.montaje().opciones
 alCompletar('cifras')
 alCompletar('cifras')
 assert.deepEqual(prueba.llamadas.guardados.at(-1),{ruta:'mapa',completadas:['cifras']})
 const antes=prueba.llamadas.guardados.length
 for(const malo of ['barco','mision/cifras','desconocida',42,null])alCompletar(malo)
 assert.equal(prueba.llamadas.guardados.length,antes,'los ids inválidos no se guardan')
 assert.deepEqual(prueba.llamadas.guardados.at(-1).completadas,['cifras'])
 alCompletar('templo')
 assert.deepEqual(prueba.llamadas.guardados.at(-1).completadas,['cifras','templo'])
})
test('Una misión con ayuda queda completada pero no aprobada; sin ayuda se aprueba una vez por sesión',()=>{
 const prueba=arrancar()
 const {alCompletar}=prueba.montaje().opciones
 alCompletar('cifras', false)
 assert.deepEqual(prueba.llamadas.aprobadas,[])
 assert.deepEqual(prueba.llamadas.guardados.at(-1).completadas,['cifras'])
 alCompletar('cifras', true)
 assert.deepEqual(prueba.llamadas.aprobadas,['cifras'])
 alCompletar('cifras', true)
 alCompletar('cifras', true)
 assert.deepEqual(prueba.llamadas.aprobadas,['cifras'],'se marca como mucho una vez por sesión')
 const barco=arrancar()
 barco.montaje().opciones.alAprobar('barco')
 barco.montaje().opciones.alAprobar('barco')
 assert.deepEqual(barco.llamadas.aprobadas,['barco'])
})
test('El estado guardado antiguo no aprueba nada al leerse',()=>{
 const prueba=arrancar({estado:{ruta:'mapa',completadas:['cifras','mina','volcan','templo','ciudad','puerto'],misiones:{cifras:{v:2,a:false}}}})
 assert.deepEqual(prueba.llamadas.aprobadas,[])
 assert.deepEqual(prueba.montaje().abiertas,[])
})
test('El avance y la ayuda de cada misión se guardan y se validan al leer',()=>{
 const prueba=arrancar()
 prueba.montaje().opciones.alCambiarMision('cifras',{v:1,a:true})
 const guardado=prueba.llamadas.guardados.at(-1)
 assert.deepEqual(guardado.misiones,{cifras:{v:1,a:true}})
 assert.ok(JSON.stringify(guardado).length<4096)
 const leido=arrancar({estado:{ruta:'mision/cifras',completadas:[],
  misiones:{cifras:{v:1,a:true},mina:{v:99,a:'sí'},volcan:'mal',templo:{v:2,a:false},
   puerto:{v:1,a:true},barco:{v:0,a:false},desconocida:{v:0,a:true}}}})
 assert.deepEqual(leido.montaje().opciones.misiones,{cifras:{v:1,a:true},templo:{v:2,a:false},puerto:{v:1,a:true}})
})
test('Recupera la ruta y las misiones guardadas después de validarlas',()=>{
 const prueba=arrancar({estado:{ruta:'mision/ciudad',completadas:['cifras','ciudad','cifras','barco','desconocida',42]}})
 assert.deepEqual(prueba.montaje().opciones.completadas,['cifras','ciudad'])
 assert.deepEqual(prueba.montaje().abiertas,['mision/ciudad'])
 assert.equal(prueba.llamadas.activadas.at(-1),'ciudad')
 assert.deepEqual(prueba.llamadas.guardados,[],'recuperar no vuelve a guardar')
})
test('Un estado guardado inválido se ignora y arranca en el mapa',()=>{
 for(const estado of [null,undefined,'basura',42,[],{ruta:'mision/barco',completadas:['cifras']},{ruta:42,completadas:'cifras'},{ruta:'desconocida',completadas:[]}]){
  const prueba=arrancar({estado})
  assert.deepEqual(prueba.montaje().abiertas,[],JSON.stringify(estado))
  assert.deepEqual(prueba.montaje().opciones.completadas,
   estado&&typeof estado==='object'&&!Array.isArray(estado)&&Array.isArray(estado.completadas)?estado.completadas.filter(id=>ISLAS.includes(id)):[],
   JSON.stringify(estado))
 }
 const prueba=arrancar({estado:{ruta:'templo',completadas:['mina','x',3]}})
 assert.deepEqual(prueba.montaje().abiertas,['templo'])
 assert.deepEqual(prueba.montaje().opciones.completadas,['mina'])
})
test('Sin contenedor .archipielago5 falla con un mensaje claro',()=>{
 const Materia={iniciar:null}
 runInNewContext(leer('adaptador.js'),{Materia,Mat5Archipielago:{montar(){}},console})
 assert.throws(()=>Materia.iniciar({querySelector:()=>null},{actividades:[{id:'cifras'}]}),
  /archipielago5/)
})
test('Desmonta la sesión una sola vez y conserva la página al salir de ella',()=>{
 const prueba=arrancar()
 assert.equal(typeof prueba.limpiar,'function')
 prueba.limpiar()
 prueba.limpiar()
 assert.equal(prueba.montaje().desmontado,1)
 const segunda=arrancar()
 assert.equal(segunda.oyentes.pagehide?.size??0,0)
 assert.equal(segunda.montaje().desmontado,0)
})

test('materia.json declara las siete actividades estables',()=>{
 const materia=cargarMateria(entrega)
 assert.deepEqual(materia.actividades.map(a=>a.id),IDS)
 assert.equal(materia.actividades.some(a=>a.apaisado),false)
})
test('cuerpo.html declara el escenario y carga los scripts en orden',()=>{
 const cuerpo=leer('cuerpo.html')
 assert.match(cuerpo,/<template data-escenario>/)
 assert.match(cuerpo,/<div class="archipielago5"><\/div>/)
 assert.ok(!cuerpo.includes('data-actividad'))
 const fuentes=[...cuerpo.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1])
 assert.deepEqual(fuentes,['mapa.js','numeros.js','reino.js','operaciones.js','mina.js',
  'potencias.js','cubos.js','volcan.js','divisibilidad.js','isla.js','geometria.js','cuerpos.js',
  'ciudad.js','decimales.js','puerto.js','travesia.js','barco.js','misiones.js','teoria.js','archipielago.js','adaptador.js'])
 assert.ok(cuerpo.trim().endsWith('<script src="adaptador.js"></script>'))
})
test('cabecera.html solo enlaza las hojas del paquete y el adaptador',()=>{
 const cabecera=leer('cabecera.html')
 assert.deepEqual([...cabecera.matchAll(/href="([^"]+\.css)"/g)].map(m=>m[1]),
  ['mapa.css','reino.css','mina.css','volcan.css','isla.css','ciudad.css','puerto.css','barco.css','teoria.css','archipielago.css','adaptador.css'])
 assert.ok(!cabecera.includes('<head>')&&!cabecera.includes('<title>'))
})
test('El paquete no conoce el núcleo, la red ni el almacenamiento',()=>{
 for(const nombre of ['mapa.js','numeros.js','reino.js','operaciones.js','mina.js','potencias.js','cubos.js','volcan.js',
  'divisibilidad.js','isla.js','geometria.js','cuerpos.js','ciudad.js','decimales.js','puerto.js','travesia.js','barco.js',
  'misiones.js','archipielago.js']){
  const fuente=leer(nombre)
  for(const prohibido of ['Materia','localStorage','fetch','http','XMLHttpRequest','sessionStorage'])
   assert.ok(!fuente.includes(prohibido),nombre+' contiene '+prohibido)
 }
 assert.ok(!leer('adaptador.js').includes('localStorage'))
 assert.ok(!leer('adaptador.js').includes('sessionStorage'))
})
test('La entrega no copia demo, prueba ni documentación del paquete',()=>{
 const archivos=readdirSync(entrega)
 for(const n of archivos)assert.ok(!/(^demo\.|^prueba\.|\.md$|\.test\.mjs$)/.test(n),n)
})
