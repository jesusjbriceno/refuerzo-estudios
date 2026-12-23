// Prueba de Node de Matemáticas de 1.º ESO · La fábrica de números.
// Cubre el motor del ascensor (pruebas portadas del paquete) y la regla de dominio
// del adaptador (D5) cargándolo con node:vm contra un escenario y un contexto falsos.
//   node --test tests/matematicas-1eso.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import motor from '../1-eso/matematicas/primer-trimestre/motor.js'

const raiz=dirname(dirname(fileURLToPath(import.meta.url)))
const entrega=join(raiz,'1-eso','matematicas','primer-trimestre')
const leer=nombre=>readFileSync(join(entrega,nombre),'utf8')

// ─── Motor del ascensor: pruebas portadas de motor.test.mjs ──────────────────
for(const nivel of [1,2,3]) test('Viajes del nivel '+nivel,()=>{
  const filas=motor.retos(nivel)
  assert.ok(filas.length>50)
  for(const r of filas){
    assert.ok(Math.abs(r.fin)<=6)
    assert.equal(r.fin,r.op==='+'?r.a+r.b:r.a-r.b)
    if(nivel<3)assert.equal(r.op,'+')
    if(nivel===1)assert.ok(r.b>0)
    for(let n=-6;n<=6;n++)
      assert.equal(motor.explicar(r,n).startsWith('¡Exacto!'),n===r.fin)
  }
})
test('Errores de signo y resta de negativo',()=>{
  const buscar=op=>motor.retos(3).find(r=>r.a===-2&&r.b===-3&&r.op===op)
  assert.match(motor.explicar(buscar('+'),5),/deudas/)
  assert.match(motor.explicar(buscar('-'),-5),/opuesto/)
})

// ─── Doble de navegador: escenario y contexto falsos ─────────────────────────
function crearDom(){
  const botonesSala=Array.from({length:3},(_,i)=>({
    presionada:i===0,
    getAttribute:nombre=>nombre==='aria-pressed'?String(botonesSala[i].presionada):null,
    clics:0,
    click(){this.clics++;botonesSala.forEach((b,j)=>b.presionada=j===i)}
  }))
  const nav={querySelectorAll:selector=>selector==='button'?botonesSala:[]}
  const componente={
    oyentes:{},
    addEventListener(tipo,fn){(componente.oyentes[tipo]??=[]).push(fn)},
    querySelector(selector){return selector==='nav'?nav:null},
    querySelectorAll(){return []},
    enviar(tipo,detail){for(const fn of componente.oyentes[tipo]??[])fn({detail})}
  }
  const marcador={textContent:''}
  const escenario={
    querySelector(selector){
      if(selector==='cdc-sala-enteros')return componente
      if(selector==='.fabrica-marcador')return marcador
      return null
    }
  }
  return {botonesSala,componente,marcador,escenario}
}

const IDS=['ascensor','fichas','signos','orden','detector','criba','arbol','paquetes','ciclos']
const TITULOS=Object.fromEntries(JSON.parse(leer('materia.json')).actividades.map(a=>[a.id,a.titulo]))

function arrancar(leerEstado){
  const dom=crearDom()
  const llamadas={aprobadas:[],anuncios:[],guardados:[]}
  const contexto={
    actividades:IDS.map(id=>({id,titulo:TITULOS[id],tipo:'Taller'})),
    marcarAprobada(id){llamadas.aprobadas.push(id)},
    anunciar(texto){llamadas.anuncios.push(texto)},
    guardarEstado(dato){llamadas.guardados.push(dato)},
    leerEstado(){return typeof leerEstado==='function'?leerEstado():leerEstado},
    alCambiarProgreso(fn){llamadas.cambiarProgreso=fn}
  }
  const Materia={iniciar:null}
  runInNewContext(leer('adaptador.js'),{Materia,console})
  Materia.iniciar(dom.escenario,contexto)
  return {
    ...dom,llamadas,
    evento:detalle=>dom.componente.enviar('cdc-intento',detalle),
    clic:()=>dom.componente.enviar('click',{}),
    cambiar:()=>llamadas.cambiarProgreso()
  }
}

const acierto=(actividad,indice,extra={})=>({actividad,nivel:1,indice,respuesta:1,acierto:true,ayuda:false,intentos:1,...extra})

// ─── Regla de dominio (D5) a través de la superficie pública ─────────────────
test('Tres retos distintos sin ayuda superan la máquina y la marcan una vez',()=>{
  const prueba=arrancar(null)
  for(const indice of [0,1,2])prueba.evento(acierto('ascensor',indice))
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'])
  // Más aciertos no marcan de nuevo (un acierto nunca se pierde, nunca se repite).
  prueba.evento(acierto('ascensor',3))
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'])
})

test('Repetir el mismo índice no cuenta como reto distinto',()=>{
  const prueba=arrancar(null)
  for(let n=0;n<3;n++)prueba.evento(acierto('ascensor',0))
  assert.deepEqual(prueba.llamadas.aprobadas,[],'tres veces el mismo índice no basta')
  prueba.evento(acierto('ascensor',1))
  prueba.evento(acierto('ascensor',2))
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'])
})

test('Un acierto con ayuda no cuenta y el marcador lo explica',()=>{
  const prueba=arrancar(null)
  prueba.evento(acierto('ascensor',0))
  prueba.evento(acierto('ascensor',1))
  prueba.evento(acierto('ascensor',2,{ayuda:true}))
  assert.deepEqual(prueba.llamadas.aprobadas,[],'el acierto con pista no puntúa')
  assert.match(prueba.marcador.textContent,/pista/)
  prueba.evento(acierto('ascensor',2))
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'],'reintentar está permitido')
})

test('Los fallos no marcan ni se recuerdan',()=>{
  const prueba=arrancar(null)
  for(let n=0;n<9;n++)prueba.evento({actividad:'ascensor',nivel:1,indice:n%3,respuesta:0,acierto:false,ayuda:false,intentos:n+1})
  assert.deepEqual(prueba.llamadas.aprobadas,[])
  prueba.evento(acierto('ascensor',0))
  prueba.evento(acierto('ascensor',1))
  prueba.evento(acierto('ascensor',2))
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'],'los fallos previos no estorban el dominio')
})

test('La máquina de signos puntúa solo con el evento magnitud',()=>{
  const prueba=arrancar(null)
  for(const indice of [0,1,2])prueba.evento(acierto('signos',indice))
  assert.deepEqual(prueba.llamadas.aprobadas,[],'el evento signos por sí solo no puntúa')
  for(const indice of [0,1,2])prueba.evento(acierto('magnitud',indice))
  assert.deepEqual(prueba.llamadas.aprobadas,['signos'],'la fase de magnitud completa la máquina')
})

test('Fichas y Criba se superan con su único reto',()=>{
  const prueba=arrancar(null)
  prueba.evento(acierto('fichas',0))
  prueba.evento(acierto('criba',0))
  assert.deepEqual(prueba.llamadas.aprobadas,['fichas','criba'])
})

test('El mismo índice en otro nivel del ascensor es un reto distinto',()=>{
  const prueba=arrancar(null)
  for(const nivel of [1,2,3])prueba.evento({...acierto('ascensor',0),nivel})
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'])
})

test('Las máquinas desconocidas se ignoran sin fallar',()=>{
  const prueba=arrancar(null)
  prueba.evento(acierto('desconocida',0))
  assert.deepEqual(prueba.llamadas.aprobadas,[])
  assert.deepEqual(prueba.llamadas.anuncios,[])
})

test('alCambiarProgreso pone los recuentos parciales a cero',()=>{
  const prueba=arrancar(null)
  prueba.evento(acierto('ascensor',0))
  prueba.evento(acierto('ascensor',1))
  prueba.cambiar()
  assert.match(prueba.marcador.textContent,/Ascensor: 0 de 3 retos/)
  prueba.evento(acierto('ascensor',2))
  assert.deepEqual(prueba.llamadas.aprobadas,[],'tras recuperar o borrar el recuento vuelve a empezar')
  prueba.evento(acierto('ascensor',0))
  prueba.evento(acierto('ascensor',1))
  assert.deepEqual(prueba.llamadas.aprobadas,['ascensor'])
})

// ─── Sala y estado propio (D6 y D7) ──────────────────────────────────────────
test('La sala se recupera de leerEstado',()=>{
  const prueba=arrancar({sala:2})
  assert.equal(prueba.botonesSala[2].clics,1,'se muestra la sala guardada')
  assert.equal(prueba.botonesSala[0].clics,0)
})

test('Un estado guardado inválido se ignora y arranca en la primera sala',()=>{
  for(const estado of [{sala:'2'},{sala:9},{sala:-1},'basura',null,undefined,42]){
    const prueba=arrancar(estado)
    assert.deepEqual(prueba.botonesSala.map(b=>b.clics),[0,0,0],'estado '+JSON.stringify(estado))
  }
})

test('Cambiar de sala guarda {sala}',()=>{
  const prueba=arrancar(null)
  prueba.botonesSala[1].click()
  prueba.clic()
  assert.deepEqual(prueba.llamadas.guardados.map(g=>({...g})),[{sala:1}])
  prueba.clic()
  assert.deepEqual(prueba.llamadas.guardados.map(g=>({...g})),[{sala:1}],'no reescribe lo mismo')
})

test('Al superar una máquina el núcleo anuncia y el marcador recuenta',()=>{
  const prueba=arrancar(null)
  prueba.evento(acierto('fichas',0))
  assert.deepEqual(prueba.llamadas.anuncios.length,1)
  assert.match(prueba.llamadas.anuncios[0],/Fichas|fichas/)
  assert.match(prueba.marcador.textContent,/1 de 1 reto/)
})

// ─── Contrato del paquete: independencia (S6) ────────────────────────────────
test('Los scripts del paquete no conocen el núcleo ni la red',()=>{
  for(const nombre of ['motor.js','ascensor.js','talleres.js','produccion.js','teoria.js','sala.js']){
    const fuente=leer(nombre)
    for(const prohibido of ['Materia','localStorage','fetch','http','XMLHttpRequest','sessionStorage'])
      assert.ok(!fuente.includes(prohibido),nombre+' contiene '+prohibido)
  }
})

// ─── Estructura de la entrega ────────────────────────────────────────────────
test('cuerpo.html declara el escenario, el marcador y los scripts en orden',()=>{
  const cuerpo=leer('cuerpo.html')
  assert.match(cuerpo,/<template data-escenario>/)
  assert.match(cuerpo,/<div class="fabrica-numeros">/)
  assert.match(cuerpo,/<p class="fabrica-marcador"><\/p>/)
  assert.match(cuerpo,/<cdc-sala-enteros><\/cdc-sala-enteros>/)
  const fuentes=[...cuerpo.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1])
  assert.deepEqual(fuentes,['motor.js','ascensor.js','talleres.js','produccion.js','teoria.js','sala.js','adaptador.js'],
    'los scripts deben cargar en ese orden')
  assert.ok(cuerpo.trim().endsWith('<script src="adaptador.js"></script>'),'los scripts van al final')
  assert.ok(!cuerpo.includes('data-actividad'),'sin plantillas de actividad: la experiencia es libre')
})

test('cabecera.html solo enlaza las hojas del paquete',()=>{
  const cabecera=leer('cabecera.html')
  assert.deepEqual([...cabecera.matchAll(/href="([^"]+\.css)"/g)].map(m=>m[1]),['ascensor.css','sala.css','adaptador.css'])
  assert.ok(!cabecera.includes('<head>')&&!cabecera.includes('<title>'))
})

test('materia.json declara las nueve máquinas en el orden del diseño',()=>{
  const manifiesto=JSON.parse(leer('materia.json'))
  assert.deepEqual(manifiesto.actividades.map(a=>a.id),
    ['ascensor','fichas','signos','orden','detector','criba','arbol','paquetes','ciclos'])
  assert.deepEqual(manifiesto.actividades.map(a=>a.tipo),
    ['Enteros','Enteros','Enteros','Clasificación','Clasificación','Clasificación','Producción','Producción','Producción'])
  assert.deepEqual(manifiesto.actividades.filter(a=>a.apaisado),[],'ninguna máquina es apaisada')
  assert.equal(manifiesto.acento,'#ffca59')
})

test('La tabla de máquinas del adaptador coincide con materia.json',()=>{
  const bloque=leer('adaptador.js').match(/const MAQUINAS = \{([^}]*)\}/)
  assert.ok(bloque,'adaptador.js declara MAQUINAS')
  const ids=[...bloque[1].matchAll(/^\s*([a-z]+):/gm)].map(m=>m[1])
  const manifiesto=JSON.parse(leer('materia.json'))
  assert.deepEqual(ids,manifiesto.actividades.map(a=>a.id))
  assert.equal(bloque[1].includes('fichas: 1'),true,'Fichas necesita un único reto')
  assert.equal(bloque[1].includes('criba: 1'),true,'Criba necesita un único reto')
})

// ─── Apuntes de teoría ───────────────────────────────────────────────────────
test('Cada máquina tiene su página de teoría completa y sus igualdades son ciertas',()=>{
  const window={}
  runInNewContext(leer('teoria.js'),{window})
  const {paginas}=window.CdcTeoria
  assert.equal(paginas.length,JSON.parse(leer('materia.json')).actividades.length)
  let igualdades=0
  for(const p of paginas){
    for(const campo of ['titulo','idea','dibujo','regla','ejemplo','ojo','ahora'])
      assert.ok(p[campo]?.trim(),p.titulo+' sin '+campo)
    assert.ok(p.pasos.length>=3,p.titulo+' necesita tres pasos')
    // Cálculos escritos solo con números: se comprueban con aritmética independiente.
    const texto=[p.idea,p.dibujo,p.regla,...p.pasos,p.ojo].join(' | ').replace(/<[^>]+>/g,' ')
    for(const [igualdad] of texto.matchAll(/[−(]*\d+\)?(?:\s[+−×÷]\s\(?−?\d+\)?)+(?:\s=\s−?\d+(?:\s[+−×÷]\s\(?−?\d+\)?)*)+/g)){
      const lados=igualdad.split('=').map(l=>runInNewContext(l.replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/')))
      assert.ok(lados.every(v=>v===lados[0]),p.titulo+': '+igualdad)
      igualdades++
    }
  }
  assert.ok(igualdades>=18,'igualdades comprobadas: '+igualdades)
})
