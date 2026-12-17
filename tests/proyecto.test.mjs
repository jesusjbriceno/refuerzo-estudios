import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {runInNewContext} from 'node:vm'
import {catalogo} from '../catalogo.mjs'

const read = file => readFileSync(file, 'utf8')
const {resolver, seleccionar, preparar} = runInNewContext(read('motor.js')+'\n;({resolver, seleccionar, preparar})',{URL})
const node = (y,salidas) => ({nombre:'Aula',xy:[0,y],salidas,vistas:{0:'n.jpg',90:'e.jpg',180:'s.jpg',270:'o.jpg'}})
const escenario = () => ({version:1,titulo:'Prueba',inicio:{nodo:'a',rumbo:0},nodos:{a:node(0,{0:'b'}),b:node(1,{180:'a'})}})
const base='https://example.org/aula/'

test('avanzar, volver, girar y bloquear sin cambiar la pose',()=>{
  const e=preparar(escenario(),base)
  const paso=resolver(e,e.inicio,'avanzar').destino
  assert.equal(paso.nodo,'b')
  assert.equal(resolver(e,paso,'retroceder').destino.nodo,'a')
  const giro=resolver(e,paso,'girarDer').destino
  assert.equal(seleccionar(e,paso,giro).destino,base+'e.jpg')
  assert.equal(resolver(e,Object.freeze(giro),'avanzar').tipo,'bloqueado')
  assert.equal(giro.rumbo,90)
  assert.equal(giro.nodo,'b')
})
test('un escenario incompleto o incoherente falla antes de la visita',()=>{
  const e=escenario()
  delete e.nodos.a.vistas[90]
  assert.throws(()=>preparar(e,base),/Falta la vista/)
  const otro=escenario()
  otro.nodos.a.salidas={90:'b'}
  assert.throws(()=>preparar(otro,base),/Direcci/)
})
test('el plan publicado de Física apunta a recursos reales',()=>{
  const path='4-eso/fisica/'
  const plan=JSON.parse(read(path+'plan.json'))
  const {temas}=catalogo(plan,new Set(Object.keys(plan.recursos)))
  assert.ok(temas.includes('fisica-t1'))
  for(const id of temas) assert.ok(existsSync(path+plan.recursos[id]),id)
})
test('los enlaces locales de las guías y las imágenes existen',()=>{
  for(const file of ['README.md','README.en.md','CONTRIBUTING.md','ROADMAP.md','SECURITY.md','CODE_OF_CONDUCT.md','docs/arquitectura.md','docs/demo.md','docs/releases.md']){
    for(const [,link] of read(file).matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)){
      if(!link.includes('://')) assert.ok(existsSync(resolve(dirname(file),link)),file+' → '+link)
    }
  }
})
test('créditos y licencia de la distribución',()=>{
  assert.match(read('NOTICE'),/github.com\/jesusjbriceno\/refuerzo-estudios/)
  assert.match(read('LICENSE'),/Apache License/)
  assert.match(read('LICENSE-CONTENT.md'),/CC BY 4.0/)
})
