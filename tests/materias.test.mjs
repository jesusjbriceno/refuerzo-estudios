import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {dirname,join} from 'node:path'
import registro from '../comun/materias.js'
import {plantilla,portada,pagina,paginas,pieSitio} from '../scripts/plantilla.mjs'
import {centro,dirCentro} from '../scripts/centro.mjs'
import {cargarCentro} from '../scripts/esquemas.mjs'

const {materias,entregas}=registro
test('Los destinos, acciones y accesos del registro son únicos',()=>{
  for(const campo of ['hash','accion','href']){
    const valores=materias.map(m=>m[campo])
    assert.ok(valores.every(Boolean))
    assert.equal(new Set(valores).size,materias.length,campo)
  }
  assert.equal(new Set(entregas.map(m=>m.href)).size,entregas.length)
  assert.equal(new Set(entregas.map(m=>m.hash)).size,entregas.length)
  for(const m of materias){
    assert.ok([0,90,270].includes(m.rumbo))
    assert.equal(m.pin.length,2)
    assert.ok(m.pin.every(n=>n>=0&&n<=100))
  }
})
for(const m of entregas)test(m.nombre+' comparte plantilla y declara sus recursos',()=>{
  const html=readFileSync(m.href,'utf8').replaceAll('\r\n','\n')
  assert.equal(plantilla(m,html),html,'Ejecuta node scripts/plantilla.mjs --actualizar')
  assert.ok(html.includes('index.html#'+m.hash))
  for(const recurso of m.recursos){
    assert.match(recurso,/^[a-zA-Z0-9_-]+\.(?:css|js|webp|jpg|json|ttf|txt)$/)
    assert.ok(statSync(join(dirname(m.href),recurso)).isFile())
  }
  for(const id of m.datos??[]){
    assert.ok(m.recursos.includes(id+'.json'))
    assert.ok(html.includes('<!-- datos-'+m.id+' -->'))
  }
})

import {Progreso,Retos} from '../comun/progreso.js'
test('La plantilla rechaza marcadores duplicados, ausentes o cruzados',()=>{
  const m=materias[0],html=readFileSync(m.href,'utf8')
  for(const cambio of [
    html.replace('<main>','<main><!-- creditos -->'),
    html.replace('<!-- /meta -->',''),
    html.replace('<!-- /meta -->','<!-- volver -->').replace('<header><!-- volver -->','<header><!-- /meta -->')
  ])assert.throws(()=>plantilla(m,cambio),/marcadores/)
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

test('El instituto comparte el pie del sitio fuera del recorrido',()=>{
  const html=readFileSync('index.html','utf8').replaceAll('\r\n','\n')
  assert.equal(portada(html),html)
  assert.ok(html.includes('</nav></div>\n'+pieSitio('')))
})

const original='https://github.com/jesusjbriceno/refuerzo-estudios'
test('El pie se construye con los datos del centro y enlaza la ayuda',()=>{
  const pie=pieSitio('../')
  assert.ok(pie.includes('© '+centro.anio+' <a href="'+centro.autoria.url+'"'))
  assert.ok(pie.includes('>'+centro.autoria.nombre+'</a>'))
  assert.ok(pie.includes('<a href="../ayuda/index.html" target="_blank" rel="noopener noreferrer">Ayuda</a>'))
  assert.ok(pie.includes('<a href="'+centro.repositorio+'"'))
  assert.equal(pie.match(/<a /g).length,6)
  assert.ok(!pie.includes('Basado en'),'El proyecto original no se cita a sí mismo')
})
test('Un fork muestra su centro y conserva la referencia a Camino de Clase',()=>{
  const fork={...centro,nombre:'Aula Abierta',anio:2027,autoria:{nombre:'IES Ejemplo',url:'https://ies.example.org'},repositorio:'https://github.com/ejemplo/aula'}
  const pie=pieSitio('',fork)
  assert.ok(pie.includes('© 2027 <a href="https://ies.example.org" target="_blank" rel="noopener noreferrer">IES Ejemplo</a>'))
  assert.ok(pie.includes('<a href="https://github.com/ejemplo/aula"'))
  assert.ok(pie.includes('<a href="'+original+'" target="_blank" rel="noopener noreferrer">Basado en Camino de Clase</a>'))
  assert.ok(!pie.includes('Jesús J. Briceño'))
  assert.equal(pie.match(/<a /g).length,7)
})
test('El cierre de cada materia solo la identifica, sin avisos curriculares',()=>{
  for(const m of entregas){
    assert.equal(m.aviso,undefined,m.nombre)
    const html=readFileSync(m.href,'utf8').replaceAll('\r\n','\n')
    assert.equal(html.match(/<div class="cierre-materia">\n<p>(.*?)<\/p>/)[1],[m.nombre,m.cursoNombre,m.periodo].join(' · '))
    assert.doesNotMatch(html,/Comunidad de Madrid/)
  }
})
test('La ayuda comparte el pie y recoge la información del proyecto',()=>{
  const html=readFileSync('src/pages/ayuda/index.astro','utf8').replaceAll('\r\n','\n')
  const layout=readFileSync('src/layouts/Documento.astro','utf8').replaceAll('\r\n','\n')
  assert.ok(html.includes("import Documento from '../../layouts/Documento.astro'"))
  assert.ok(layout.includes("import {pieSitio} from '../../scripts/plantilla.mjs'"))
  assert.ok(layout.includes("set:html={pieSitio('../')}"))
  assert.equal(paginas.some(([ruta])=>ruta==='ayuda/index.html'),false)
  assert.match(html,/Comunidad de Madrid/)
  assert.match(html,/Modelos ideales y tiempos de animación adaptados/)
  assert.match(html,/Diálogos ficticios con fines educativos/)
  assert.match(html,/centro\.json/)
  for(const m of materias)assert.ok(html.includes(m.nombre),m.nombre)
  for(const id of ['proyecto','recorrido','estudiar','contenidos','progreso','sin-acceso','tu-centro','colaborar','licencias'])
    assert.ok(html.includes('id="'+id+'"')&&html.includes('href="#'+id+'"'),id)
})
test('La ayuda explica los bloqueos de los días de partido y cómo seguir estudiando',()=>{
  const html=readFileSync('src/pages/ayuda/index.astro','utf8')
  const apartado=html.slice(html.indexOf('id="sin-acceso"'),html.indexOf('id="tu-centro"'))
  assert.match(apartado,/LaLiga/)
  assert.match(apartado,/Cloudflare/)
  assert.match(apartado,/310\/2024/)
  assert.match(apartado,/href="https:\/\/hayahora\.futbol\/"/)
  // La descarga sale de centros/<id>/centro.json: un fork enlaza sus propias releases.
  assert.ok(apartado.includes('href={centro.repositorio+\'/releases/latest\'}'))
  assert.ok(html.includes("import {centro} from '../../../scripts/plantilla.mjs'"))
})
