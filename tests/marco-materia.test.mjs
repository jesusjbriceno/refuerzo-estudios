import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import registro from '../comun/materias.js'
import {cargarMateria,esquemaMateria} from '../scripts/esquemas.mjs'
import {cuerpoMateria,volverMateria,cierreMateria,baseMateria} from '../scripts/plantilla.mjs'

const {entregas}=registro
const carpeta=m=>dirname(m.href)
const leerJson=ruta=>JSON.parse(readFileSync(ruta,'utf8'))

const acentos={
  fisica: '#17dfdc',
  'matematicas-b': '#ffa7be',
  biologia: '#83dfca',
  filosofia: '#ffda00'
}

function idsDeRetos(m){
  const dir=carpeta(m)
  if(m.id==='fisica'){
    const fuente=readFileSync(join(dir,'cuerpo.html'),'utf8')
    return [...fuente.matchAll(/\n\['([a-z]+)',\d,'/g)].map(c=>c[1])
  }
  if(m.id==='matematicas-b'){
    const fuente=readFileSync(join(dir,'retos.js'),'utf8')
    return [...fuente.matchAll(/\bid:'([^']+)'/g)].map(c=>c[1])
  }
  if(m.id==='biologia'){
    const fuente=readFileSync(join(dir,'laboratorio.js'),'utf8')
    return [...fuente.matchAll(/\n \['([a-z]+)',/g)].map(c=>c[1])
  }
  const epocas=[...readFileSync(join(dir,'epocas.js'),'utf8').matchAll(/inicio:'([^']+)'/g)]
    .map(c=>c[1]).filter(id=>id!=='cafe')
  const mesas=leerJson(join(dir,'cafe.json')).mesas.map(m=>m.inicio)
  return [...epocas,...mesas]
}

test('materia.json existe en las cuatro entregas y valida con el esquema del núcleo',()=>{
  for(const m of entregas){
    const ruta=join(carpeta(m),'materia.json')
    assert.ok(existsSync(ruta),ruta)
    const datos=leerJson(ruta)
    assert.equal(esquemaMateria.safeParse(datos).success,true,m.href)
    assert.deepEqual(cargarMateria(carpeta(m)),datos,m.href)
    assert.equal(datos.acento,acentos[m.id],m.href+' acento')
    assert.ok(datos.actividades.length>0,m.href)
    assert.equal(new Set(datos.actividades.map(a=>a.id)).size,datos.actividades.length,m.href+' ids únicos')
    assert.ok(!m.recursos.includes('materia.json'),m.href+' materia.json no va en recursos')
  }
})

test('El esquema de materia rechaza ids repetidos, campos vacíos y acentos inválidos',()=>{
  assert.equal(esquemaMateria.safeParse({actividades:[{id:'a',titulo:'A',tipo:'Sala'},{id:'a',titulo:'B',tipo:'Sala'}]}).success,false)
  assert.equal(esquemaMateria.safeParse({actividades:[]}).success,false)
  assert.equal(esquemaMateria.safeParse({actividades:[{id:'a',titulo:'',tipo:'Sala'}]}).success,false)
  assert.equal(esquemaMateria.safeParse({actividades:[{id:'a',titulo:'A',tipo:'Sala'}],acento:'azul'}).success,false)
  assert.equal(esquemaMateria.safeParse({actividades:[{id:'a',titulo:'A',tipo:'Sala',apaisado:true}],acento:'#8a4b08'}).success,true)
})

test('Los ids de materia.json coinciden con los Retos de cada materia',()=>{
  for(const m of entregas){
    const datos=cargarMateria(carpeta(m))
    assert.deepEqual(datos.actividades.map(a=>a.id),idsDeRetos(m),m.href)
  }
})

test('Solo las actividades de Física piden pantalla horizontal',()=>{
  for(const m of entregas){
    const datos=cargarMateria(carpeta(m))
    const apaisadas=datos.actividades.filter(a=>a.apaisado)
    if(m.id==='fisica'){
      assert.equal(apaisadas.length,datos.actividades.length,m.href)
      assert.ok(!readFileSync(join(carpeta(m),'cuerpo.html'),'utf8').includes('class="giro"'),'Física no trae su propio aviso')
      assert.ok(!readFileSync(join(carpeta(m),'cabecera.html'),'utf8').includes('movil.css'),'Física no enlaza movil.css')
    }else assert.equal(apaisadas.length,0,m.href)
  }
})

test('El envoltorio común envuelve la experiencia con cabecera, marco, pestaña y hoja',()=>{
  for(const m of entregas){
    const datos=cargarMateria(carpeta(m))
    const original=readFileSync(join(carpeta(m),'cuerpo.html'),'utf8').replaceAll('\r\n','\n')
    const html=cuerpoMateria(m,original,{materia:datos})
    assert.match(html,/<header class="cabecera-materia">/,m.href)
    assert.ok(html.includes([m.cursoNombre,m.nombre,m.periodo].join(' / ')),m.href+' migas')
    assert.ok(html.includes('<h1 class="nombre-materia">'),m.href+' título')
    const volver=html.match(/<a class="volver" href="[^"]+">[^<]*<span>← Volver a la estantería<\/span><\/a>/g)??[]
    assert.equal(volver.length,2,m.href+' volver en cabecera y cierre')
    assert.ok(volver.every(a=>a===volver[0]),m.href+' volver idéntico')
    assert.ok(html.includes(`<a class="volver" href="${baseMateria(m)}index.html#${m.hash}"><span>← Volver a la estantería</span></a>`),m.href)
    assert.ok(html.includes('<div class="marco-materia">'),m.href+' marco')
    assert.ok(html.includes('<div class="escenario">'),m.href+' escenario')
    assert.ok(html.includes('<div class="escena-materia">'),m.href+' experiencia')
    assert.match(html,new RegExp('<button[^>]*class="pestana-cuaderno"[^>]*>Cuaderno 0/'+datos.actividades.length+'</button>'),m.href+' pestaña')
    assert.ok(html.includes('<dialog class="hoja-cuaderno"'),m.href+' hoja')
    for(const texto of ['En este dispositivo','Guardar mi progreso','Recuperar','Borrar','Sin conexión','Llevarme la materia para estudiar sin conexión'])
      assert.ok(html.includes(texto),m.href+' falta '+texto)
    assert.ok(html.includes('<script type="application/json" id="materia">'),m.href+' materia incrustada')
    assert.equal(html.includes('class="giro"'),m.id==='fisica',m.href+' AvisoGiro')
    assert.equal((html.match(/<footer class="pie-sitio">/g)??[]).length,1,m.href+' pie')
  }
})

test('La cabecera no se duplica dentro de las experiencias ni quedan paneles de progreso propios',()=>{
  const fisica=readFileSync('4-eso/fisica/primer-trimestre/cuerpo.html','utf8')
  assert.ok(!fisica.includes('id="progress"'))
  assert.ok(!fisica.includes('id="meter"'))
  assert.ok(!fisica.includes('id="score"'))
  assert.ok(!fisica.includes('class="giro"'))
  for(const ruta of ['4-eso/matematicas-b/primer-trimestre/cuerpo.html','4-eso/biologia/primer-trimestre/cuerpo.html']){
    const fuente=readFileSync(ruta,'utf8')
    assert.ok(!fuente.includes('id="score"'),ruta)
    assert.ok(!fuente.includes('data-cuaderno'),ruta)
    assert.ok(!/<header>/.test(fuente),ruta)
  }
  const filosofia=readFileSync('4-eso/filosofia/primer-trimestre/cuerpo.html','utf8')
  assert.ok(!/Guardar progreso en este dispositivo/.test(filosofia))
  const cafe=readFileSync('4-eso/filosofia/primer-trimestre/cafe.js','utf8')
  assert.ok(!cafe.includes('Guardar progreso en este dispositivo'),'Filosofía no guarda desde el diálogo')
  const ruta=readFileSync('4-eso/filosofia/primer-trimestre/ruta.js','utf8')
  assert.ok(!ruta.includes('header a'),'Filosofía no reescribe el volver del núcleo')
})

test('Los tokens comunes y el acento viven en el CSS del núcleo',()=>{
  const css=readFileSync('comun/controles.css','utf8')
  for(const token of ['--ink:#091435','--papel:#fff8e4','--sol:#ffda00','--mint:#17dfdc','--foco:#075662','--radio:4px','--acento'])
    assert.ok(css.includes(token),'falta '+token)
  assert.match(css,/system-ui/)
  assert.match(css,/outline:3px solid var\(--foco\)/)
  assert.match(css,/#075662/)
  assert.match(css,/prefers-reduced-motion/)
})

test('El aviso de girar no se oculta a los lectores de pantalla',()=>{
  const m=entregas.find(e=>e.id==='fisica')
  const html=cuerpoMateria(m,readFileSync(join(carpeta(m),'cuerpo.html'),'utf8'))
  const aviso=html.match(/<aside class="giro"[^>]*>/)?.[0]
  assert.ok(aviso,'Física declara actividades apaisadas')
  assert.ok(!aviso.includes('aria-hidden'),aviso)
})
