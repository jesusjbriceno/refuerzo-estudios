import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {catalogo} from '../../catalogo.mjs'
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

test('El aviso de girar no se oculta a los lectores de pantalla',()=>{
  const m=entregas.find(e=>e.id==='fisica')
  const html=cuerpoMateria(m,readFileSync(join(carpeta(m),'cuerpo.html'),'utf8'))
  const aviso=html.match(/<aside class="giro"[^>]*>/)?.[0]
  assert.ok(aviso,'Física declara actividades apaisadas')
  assert.ok(!aviso.includes('aria-hidden'),aviso)
})

test('La ayuda conserva los textos de este centro',()=>{
  const textos=Object.fromEntries(cargarCentro(dirCentro).catalogo.materias.map(m=>[m.id,m.ayuda]))
  assert.match(centro.ayuda.referencia,/Comunidad de Madrid/)
  assert.match(textos.fisica,/Modelos ideales y tiempos de animación adaptados/)
  assert.match(textos.filosofia,/Diálogos ficticios con fines educativos/)
  for(const m of materias)assert.ok(textos[m.id],m.nombre)
  assert.equal(centro.ayuda.bloqueosFutbol,true,'este centro se sirve con Cloudflare')
})

test('El proyecto original no se cita a sí mismo en el pie',()=>{
  const pie=pieSitio('../')
  assert.equal(pie.match(/<a /g).length,6)
  assert.ok(!pie.includes('Basado en'))
})

test('Física no conserva el panel propio que sustituyó el cuaderno',()=>{
  const cuerpo=read('4-eso/fisica/primer-trimestre/cuerpo.html')
  for(const id of ['progress','meter','score'])assert.ok(!cuerpo.includes('id="'+id+'"'),id)
})
