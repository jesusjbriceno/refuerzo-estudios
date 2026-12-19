import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {dirname,join} from 'node:path'
import materias from '../comun/materias.js'
import {plantilla} from '../scripts/plantilla.mjs'

test('Los destinos, acciones y accesos del registro son únicos',()=>{
  for(const campo of ['id','hash','accion','href']){
    const valores=materias.map(m=>m[campo])
    assert.ok(valores.every(Boolean))
    assert.equal(new Set(valores).size,materias.length,campo)
  }
  for(const m of materias){
    assert.ok([0,90,270].includes(m.rumbo))
    assert.equal(m.pin.length,2)
    assert.ok(m.pin.every(n=>n>=0&&n<=100))
  }
})
for(const m of materias)test(m.nombre+' comparte plantilla y declara sus recursos',()=>{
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
