import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {runInNewContext} from 'node:vm'
import {catalogo} from '../scripts/catalogo.mjs'
import registro from '../comun/materias.js'
import {cuerpoMateria,versionLogo} from '../scripts/plantilla.mjs'

const read = file => readFileSync(file, 'utf8')
const {resolver, seleccionar, preparar} = runInNewContext(read('recorrido/motor.js')+'\n;({resolver, seleccionar, preparar})',{URL})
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
  for(const file of ['README.md','README.en.md','CONTRIBUTING.md','ROADMAP.md','SECURITY.md','CODE_OF_CONDUCT.md','docs/arquitectura.md','docs/demo.md','docs/prompts/README.md','docs/despliegue.md','docs/privacidad.md','docs/releases.md']){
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
test('la política de privacidad se rellena en la compilación desde .env.prod',()=>{
  const pagina=read('src/pages/privacidad/index.astro')
  const claves=new Set([...read('.env.example').matchAll(/^([A-Z][A-Z0-9_]*)=/gm)].map(m=>m[1]))
  const usadas=new Set([...pagina.matchAll(/PRIVACIDAD_[A-Z0-9_]+/g)].map(m=>m[0]))
  for(const k of usadas) assert.ok(claves.has(k),'clave sin documentar en .env.example: '+k)
  for(const k of ['PRIVACIDAD_RESPONSABLE','PRIVACIDAD_NIF','PRIVACIDAD_DOMICILIO','PRIVACIDAD_EMAIL']) assert.ok(usadas.has(k),k)
  assert.ok(pagina.includes('FECHA_ACTUALIZACION'),'fecha de actualización')
  assert.equal(existsSync('privacidad/index.template.html'),false,'plantilla de privacidad retirada')
  assert.match(read('.gitignore'),/^\.env\.\*$/m)
  assert.match(read('.gitignore'),/^!\.env\.example$/m)
  assert.match(read('.dockerignore'),/\*\*\/\.env\.\*/)
  assert.match(read('src/pages/index.astro'),/pieSitio\(''\)/)
  const fisica=registro.entregas.find(m=>m.id==='fisica')
  assert.match(cuerpoMateria(fisica,read('4-eso/fisica/primer-trimestre/cuerpo.html')),/href="\.\.\/\.\.\/\.\.\/privacidad\/index\.html"/)
})

test('la portada versiona el logo y las materias usan el volver del núcleo',async()=>{
  const {createHash}=await import('node:crypto')
  const bytes=readFileSync('logo.webp')
  const id=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex').slice(0,8)
  assert.match(read('src/pages/index.astro'),/versionLogo/)
  assert.equal(versionLogo,id)
  assert.equal(existsSync('index.html'),false,'la portada ya no es una fuente HTML')
})
