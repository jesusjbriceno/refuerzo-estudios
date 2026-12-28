import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {catalogo} from '../../scripts/catalogo.mjs'
import registro from '../../comun/materias.js'
import {centro,dirCentro} from '../../scripts/centro.mjs'
import {cargarCentro} from '../../scripts/esquemas.mjs'
import {cuerpoMateria,pieSitio} from '../../scripts/plantilla.mjs'
import esperado from './registro-esperado.cjs'

const {materias,entregas}=registro
const read=archivo=>readFileSync(archivo,'utf8')
const carpeta=m=>dirname(m.href)

function renombrarOrden(valor){
  if(Array.isArray(valor))return valor.map(renombrarOrden)
  if(valor&&typeof valor==='object'){
    const salida={}
    for(const [clave,contenido] of Object.entries(valor))
      salida[clave==='centro'?'orden':clave]=renombrarOrden(contenido)
    return salida
  }
  return valor
}

test('El registro derivado del catálogo equivale a la instantánea actualizada en T8',()=>{
  assert.deepEqual(Object.keys(registro).sort(),['entregas','materias','prepararMaterias'])
  const actual=JSON.parse(JSON.stringify({materias:registro.materias,entregas:registro.entregas}))
  assert.deepEqual(actual,renombrarOrden(esperado))
})

test('el plan publicado de Física apunta a recursos reales',()=>{
  const path='4-eso/fisica/'
  const plan=JSON.parse(read(path+'plan.json'))
  const {temas}=catalogo(plan,new Set(Object.keys(plan.recursos)))
  assert.ok(temas.includes('fisica-t1'))
  for(const id of temas) assert.ok(existsSync(path+plan.recursos[id]),id)
})

test('La ayuda conserva los textos de este centro',()=>{
  const textos=Object.fromEntries(cargarCentro(dirCentro).catalogo.materias.map(m=>[m.id,m.ayuda]))
  assert.match(centro.ayuda.referencia,/Comunidad de Madrid/)
  assert.match(textos.fisica,/Modelos ideales y tiempos de animación adaptados/)
  assert.match(textos.filosofia,/Diálogos ficticios con fines educativos/)
  for(const m of materias)assert.ok(textos[m.id],m.nombre)
  assert.equal(centro.ayuda.bloqueosFutbol,true,'este centro se sirve con Cloudflare')
})

test('El pie enlaza la galería y no cita el proyecto original',()=>{
  const pie=pieSitio('../')
  assert.ok(pie.includes('>Arte de Camino de Clase</a>'))
  assert.equal(pie.match(/<a /g).length,7)
  assert.ok(!pie.includes('Basado en'))
})

test('La ayuda conserva los títulos y el orden de las materias',()=>{
  const materias=cargarCentro(dirCentro).catalogo.materias.sort((a,b)=>a.ayudaOrden-b.ayudaOrden)
  assert.deepEqual(materias.map(m=>m.ayudaTitulo),['Lengua de 5.º de Primaria','Matemáticas de 5.º de Primaria',
    'Ciencias Sociales de 5.º de Primaria','Matemáticas de 2.º ESO','Física','Matemáticas B','Biología y Geología','Filosofía','Lengua'])
})

test('El modo sin conexión versiona las vistas y usa todas las ilustraciones de vistas/',()=>{
  const urls=cargarCentro(dirCentro).navegacion.nodos.flatMap(n=>[...Object.values(n.vistas??{}),...Object.values(n.intermedias??{})])
  assert.ok(urls.some(url=>url.includes('?v=')),'hay vistas con versión')
  const usadas=new Set(urls.map(url=>url.split('?')[0]))
  for(const vista of readdirSync('vistas').filter(n=>n.endsWith('.webp')))assert.ok(usadas.has('vistas/'+vista),vista)
})

test('Física no conserva el panel propio que sustituyó el cuaderno',()=>{
  const m=entregas.find(e=>e.id==='fisica')
  const cuerpo=cuerpoMateria(m,read('4-eso/fisica/primer-trimestre/cuerpo.html'))
  for(const id of ['progress','meter','score'])assert.ok(!cuerpo.includes('id="'+id+'"'),id)
})
