import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {dirname,join} from 'node:path'
import registro from '../comun/materias.js'
import {plantilla,portada,pieSitio} from '../scripts/plantilla.mjs'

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

import mapa from '../comun/aula.js'
import {Progreso,Retos} from '../comun/progreso.js'
test('La plantilla rechaza marcadores duplicados, ausentes o cruzados',()=>{
  const m=materias[0],html=readFileSync(m.href,'utf8')
  for(const cambio of [
    html.replace('<main>','<main><!-- creditos -->'),
    html.replace('<!-- /meta -->',''),
    html.replace('<!-- /meta -->','<!-- volver -->').replace('<header><!-- volver -->','<header><!-- /meta -->')
  ])assert.throws(()=>plantilla(m,cambio),/marcadores/)
})
test('Una quinta materia ocupa su plaza y se detectan pines en conflicto',()=>{
  const lengua={id:'lengua',nombre:'Lengua',nodo:'3',rumbo:0,pin:[24,44],atajo:[24,51]}
  assert.equal(mapa.validarPines([...materias,lengua]).length,0)
  assert.throws(()=>mapa.validarPines([...materias,{...lengua,atajo:[45,44]}]),/Pines/)
})
test('El segundo trimestre y un curso distinto no heredan claves ni migraciones de Física T1',()=>{
  const fisica=materias.find(m=>m.id==='fisica')
  const [a,b]=registro.prepararMaterias([{...fisica,otrosTrimestres:[{trimestre:'segundo-trimestre',recursos:[]}]},
    {...fisica,curso:'3-eso',adaptador:undefined}])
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
