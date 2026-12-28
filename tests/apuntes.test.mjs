// Pruebas de Node del componente común de apuntes y de los apuntes de Matemáticas B.
//   node --test tests/apuntes.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {runInNewContext} from 'node:vm'
import Apuntes from '../comun/apuntes.js'

const raiz=dirname(dirname(fileURLToPath(import.meta.url)))
const leer=ruta=>readFileSync(join(raiz,ruta),'utf8')
const entrega='4-eso/matematicas-b/primer-trimestre'

const pagina={
  id:'ejemplo',
  titulo:'¿Qué es una fracción?',
  idea:'Una fracción representa partes de un todo.',
  dibujo:'<svg role="img" aria-label="Barra dividida en cuatro partes"><rect width="80" height="20"/></svg>',
  regla:'a/b → b partes iguales',
  ejemplo:'Reparte 3 pizzas entre 4 personas',
  pasos:['Corta cada pizza en cuatro partes.','Cada persona recibe 3/4.'],
  ojo:'El denominador no puede ser cero.',
  ahora:'Toca las partes que se indican.',
  nota:'El denominador dice en cuántas partes se divide.'
}

test('Apuntes.hoja devuelve la hoja de cuaderno completa con las piezas de la norma',()=>{
  const html=Apuntes.hoja(pagina)
  assert.match(html,/class="apuntes-hoja"/)
  for(const texto of [pagina.titulo,pagina.idea,pagina.regla,pagina.ejemplo,pagina.ojo,pagina.ahora,pagina.dibujo]){
    assert.ok(html.includes(texto),'falta en la hoja: '+texto)
  }
  assert.ok(html.includes('Ejemplo resuelto'),'rótulo por defecto')
  assert.match(html,/<ol class="apuntes-pasos">[\s\S]*<li>Corta cada pizza en cuatro partes\.<\/li>[\s\S]*<li>Cada persona recibe 3\/4\.<\/li>[\s\S]*<\/ol>/)
  assert.match(html,/class="apuntes-regla"/)
  assert.match(html,/class="apuntes-ojo"/)
  assert.match(html,/class="apuntes-ahora"/)
  assert.match(html,/¡Ojo!/)
  assert.match(html,/Ahora tú\./)
  assert.ok(!html.includes('class="apuntes-nota"'),'la hoja no incluye el post-it')
})

test('Apuntes.hoja respeta rotuloEjemplo y los campos con marcado propio',()=>{
  const html=Apuntes.hoja({...pagina,regla:'a<sup>2</sup> + b<sup>2</sup>',rotuloEjemplo:'Argumento analizado'})
  assert.ok(html.includes('Argumento analizado'))
  assert.ok(!html.includes('Ejemplo resuelto'))
  assert.ok(html.includes('a<sup>2</sup> + b<sup>2</sup>'))
})

test('Apuntes.nota devuelve el post-it con el botón «Ver apuntes»',()=>{
  const html=Apuntes.nota(pagina)
  assert.match(html,/class="apuntes-nota"/)
  assert.ok(html.includes(pagina.nota))
  assert.match(html,/class="apuntes-ver"[^>]*>Ver apuntes<\/button>/)
  assert.ok(!html.includes(pagina.idea),'el post-it no repite la hoja')
})

test('Apuntes exige los campos y nombra el campo y la actividad que falta',()=>{
  for(const campo of ['titulo','idea','dibujo','regla','ejemplo','pasos','ojo','ahora','nota']){
    const incompleta={...pagina,id:'actividad-'+campo}
    delete incompleta[campo]
    const patron=new RegExp(campo)
    const actividad=new RegExp('actividad-'+campo)
    assert.throws(()=>Apuntes.hoja(incompleta),error=>{
      assert.match(error.message,patron)
      assert.match(error.message,actividad)
      return true
    },'hoja sin '+campo)
    assert.throws(()=>Apuntes.nota(incompleta),error=>{
      assert.match(error.message,patron)
      assert.match(error.message,actividad)
      return true
    },'nota sin '+campo)
  }
  assert.throws(()=>Apuntes.hoja({...pagina,pasos:[]}),/pasos.*ejemplo/)
  assert.throws(()=>Apuntes.hoja({...pagina,pasos:['']}),/pasos.*ejemplo/)
  assert.throws(()=>Apuntes.hoja({...pagina,idea:'   '}),/idea.*ejemplo/)
})

test('El componente común entra en el layout, en el inventario y usa el anillo de foco del núcleo',()=>{
  const layout=leer('src/layouts/Materia.astro')
  assert.ok(layout.includes("recurso('comun/apuntes.css')"),'layout: hoja de apuntes')
  assert.ok(layout.includes("recurso('comun/apuntes.js')"),'layout: script de apuntes')
  const distribuir=leer('scripts/distribuir.mjs')
  assert.ok(distribuir.includes("'comun/apuntes.css'"))
  assert.ok(distribuir.includes("'comun/apuntes.js'"))
  const css=leer('comun/apuntes.css')
  assert.match(css,/outline:3px solid var\(--foco\)/)
  for(const regla of css.matchAll(/([^{}]+)\{/g)){
    const selector=regla[1].replace(/\/\*[\s\S]*?\*\//g,'').trim()
    if(!selector||selector.startsWith('@')||selector==='from'||selector==='to')continue
    for(const parte of selector.split(',')){
      assert.match(parte.trim(),/\.apuntes-|^:root$/, 'selector sin ámbito: '+parte.trim())
    }
  }
  assert.doesNotMatch(css,/:focus(?!-visible)/,'solo :focus-visible')
})

function paginasMatematicasB(){
  const contexto={window:{}}
  runInNewContext(leer(entrega+'/teoria.js'),contexto)
  assert.ok(contexto.window.CdcApuntesMatesB?.paginas,'teoria.js expone las páginas de apuntes')
  return contexto.window.CdcApuntesMatesB.paginas
}

test('Matemáticas B tiene apuntes completos para sus 6 actividades de materia.json',()=>{
  const ids=JSON.parse(leer(entrega+'/materia.json')).actividades.map(a=>a.id)
  const paginas=paginasMatematicasB()
  assert.deepEqual(Object.keys(paginas),ids)
  for(const id of ids){
    const pagina=paginas[id]
    assert.equal(pagina.id,id,'id de la página')
    assert.ok(pagina.nota.trim(),id+' post-it')
    const hoja=Apuntes.hoja(pagina)
    const nota=Apuntes.nota(pagina)
    assert.ok(hoja.includes(pagina.titulo)&&hoja.includes(pagina.idea)&&hoja.includes(pagina.regla),id+' hoja')
    assert.ok(hoja.includes(pagina.ejemplo)&&hoja.includes(pagina.ojo)&&hoja.includes(pagina.ahora),id+' hoja completa')
    assert.match(hoja,/<ol class="apuntes-pasos">[\s\S]*<li>/,id+' pasos')
    assert.ok(nota.includes(pagina.nota)&&nota.includes('Ver apuntes'),id+' post-it')
    assert.match(pagina.dibujo,/role="img"|aria-label=|<caption/i,id+' dibujo con texto alternativo')
  }
})

test('Los dibujos de Matemáticas B enseñan y los cálculos están comprobados',()=>{
  const paginas=paginasMatematicasB()
  const ruffini=paginas.ruffini
  assert.match(ruffini.dibujo,/<table|aria-label/)
  assert.ok(ruffini.dibujo.includes('−5')&&ruffini.dibujo.includes('−3')&&ruffini.dibujo.includes('2'))
  assert.match(ruffini.ejemplo,/x² − 5x \+ 6/)
  assert.match(ruffini.pasos.join(' '),/\(x − 2\)\(x − 3\)/)

  const potencias=paginas.potencias
  assert.match(potencias.dibujo,/raíz/i)
  assert.match(potencias.dibujo,/elevar|potencia/i)
  assert.match(potencias.ejemplo,/16<sup>−3\/4<\/sup>/)
  assert.match(potencias.pasos.join(' '),/1\/8/)

  const fracciones=paginas.fracciones
  assert.match(fracciones.dibujo,/tachado|line-through/i)
  assert.ok(fracciones.dibujo.includes('x ≠ −5')||fracciones.dibujo.includes('x ≠ -5'))
  assert.match(fracciones.pasos.join(' '),/x − 5/)

  const ecuaciones=paginas.ecuaciones
  assert.match(ecuaciones.dibujo,/<table|role="img"/)
  assert.match(ecuaciones.dibujo,/√4|√1/)
  assert.match(ecuaciones.pasos.join(' '),/√1 = −1|falso/)

  const logaritmos=paginas.logaritmos
  assert.match(logaritmos.dibujo,/log/i)
  assert.match(logaritmos.dibujo,/3<sup>2<\/sup>|3²/)
  assert.match(logaritmos.pasos.join(' '),/x = 7/)

  const interes=paginas.interes
  assert.match(interes.dibujo,/<table/)
  for(const cifra of ['500','505','510,05','515,15'])assert.ok(interes.dibujo.includes(cifra),'interés: '+cifra)
  assert.match(interes.pasos.join(' '),/2,97|tercer/)
})

test('Los apuntes de Matemáticas B no repiten los ejercicios de práctica ni de retos',()=>{
  const paginas=paginasMatematicasB()
  const retos=leer(entrega+'/retos.js')
  const practica=leer(entrega+'/practica.js')
  const ejercicios=retos+practica
  // Ecuación radical de retos.js: √(x + 1) = x − 1; la de apuntes es √(x + 2) = x.
  assert.ok(paginas.ecuaciones.ejemplo.includes('√(x + 2) = x'))
  assert.ok(!paginas.ecuaciones.ejemplo.includes('x + 1')&&!paginas.ecuaciones.ejemplo.includes('x + 6'))
  // Interés de retos.js: 1.000 € al 6 % hasta 1.100 €; práctica: 1.000 € al 5-8 %.
  assert.ok(paginas.interes.ejemplo.includes('500'))
  assert.ok(!paginas.interes.ejemplo.includes('1.000'))
  // Fracción de retos.js: (x² − 9)/(x + 3); la de apuntes: (x² − 25)/(x + 5).
  assert.ok(paginas.fracciones.ejemplo.includes('x² − 25'))
  assert.ok(ejercicios.includes('(x² − 9)'))
  // Logaritmos de retos.js: log₂(x − 1) = 4; la de apuntes: log₃(x + 2) = 2.
  assert.ok(paginas.logaritmos.ejemplo.includes('log₃(x + 2) = 2'))
  // Ruffini de retos.js: x³ − 2x² − 5x + 6; la de apuntes: x² − 5x + 6.
  assert.ok(paginas.ruffini.ejemplo.includes('x² − 5x + 6'))
  assert.ok(!paginas.ruffini.ejemplo.includes('x³'))
})

// tests/camino-de-clase/apuntes.cjs abre los apuntes de cada actividad de estas listas. Aquí se comprueba
// que las listas incluyen todas las actividades publicadas de 4.º ESO.
test('todas las actividades de 4.º ESO están en la prueba de apuntes',async()=>{
  const {readdirSync,readFileSync,existsSync}=await import('node:fs')
  const {createRequire}=await import('node:module')
  const cargar=createRequire(import.meta.url)
  const raiz=new URL('../',import.meta.url)
  const probadas=new Map(readdirSync(new URL('tests/camino-de-clase/apuntes-materias/',raiz)).map(f=>{
    const m=cargar('./camino-de-clase/apuntes-materias/'+f)
    return [m.ruta,m.actividades]
  }))
  let total=0
  for(const materia of readdirSync(new URL('4-eso/',raiz))){
    const carpeta='4-eso/'+materia+'/primer-trimestre/'
    if(!existsSync(new URL(carpeta+'materia.json',raiz)))continue
    const ids=JSON.parse(readFileSync(new URL(carpeta+'materia.json',raiz),'utf8')).actividades.map(a=>a.id)
    assert.deepEqual([...(probadas.get(carpeta+'index.html')??[])].sort(),[...ids].sort(),carpeta)
    total+=ids.length
  }
  assert.ok(total>=33,'actividades encontradas: '+total)
})
