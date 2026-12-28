import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync} from 'node:fs'
import {resolve} from 'node:path'
import {planoCentro,validarCentro} from '../scripts/esquemas.mjs'

const carpeta='docs/prompts'
const leer=nombre=>readFileSync(carpeta+'/'+nombre,'utf8')
const guias=readdirSync(carpeta).filter(n=>n.endsWith('.md'))

test('El ejemplo del prompt de centro cumple los esquemas y se puede recorrer',()=>{
  const datos=Object.fromEntries([...leer('centro.md').matchAll(/\*\*(\w+)\.json\*\*\n\n```json\n([\s\S]*?)\n```/g)].map(([,id,json])=>[id,JSON.parse(json)]))
  assert.deepEqual(Object.keys(datos),['centro','navegacion','interacciones','catalogo'])
  const {motor}=planoCentro(validarCentro({...datos,planes:{}}))
  assert.deepEqual(Object.keys(motor.nodos),['vestibulo','aula1','estante1'])
})
test('El índice enlaza todos los prompts y los enlaces locales existen',()=>{
  for(const guia of guias.filter(n=>n!=='README.md'))assert.ok(leer('README.md').includes(']('+guia+')'),guia)
  for(const guia of guias)for(const [,ruta,ancla] of leer(guia).matchAll(/\]\(([^)#]+)(?:#([^)]*))?\)/g)){
    if(ruta.includes('://'))continue
    const destino=resolve(carpeta,ruta)
    assert.ok(existsSync(destino),guia+' → '+ruta)
    if(ancla){
      const anclas=[...readFileSync(destino,'utf8').matchAll(/^#+ (.+)$/gm)].map(m=>m[1].toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,'').replaceAll(' ','-'))
      assert.ok(anclas.includes(ancla),guia+' → '+ruta+'#'+ancla)
    }
  }
})
