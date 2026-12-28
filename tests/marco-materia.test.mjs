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

// Las materias de la API arrancan con Materia.iniciar desde su JS; las históricas montan sus scripts.
const esApi=m=>m.recursos.some(r=>r.endsWith('.js')&&readFileSync(join(carpeta(m),r),'utf8').includes('Materia.iniciar'))

test('materia.json existe en todas las entregas y valida con el esquema del núcleo',()=>{
  for(const m of entregas){
    const ruta=join(carpeta(m),'materia.json')
    assert.ok(existsSync(ruta),ruta)
    const datos=leerJson(ruta)
    assert.equal(esquemaMateria.safeParse(datos).success,true,m.href)
    assert.deepEqual(cargarMateria(carpeta(m)),datos,m.href)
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

test('Ninguna materia trae su propio aviso de girar el móvil',()=>{
  for(const m of entregas){
    assert.ok(!readFileSync(join(carpeta(m),'cuerpo.html'),'utf8').includes('class="giro"'),m.href+' trae su propio aviso')
    assert.ok(!readFileSync(join(carpeta(m),'cabecera.html'),'utf8').includes('movil.css'),m.href+' enlaza movil.css')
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
    assert.equal(html.includes('<div class="escena-materia">'),!esApi(m),m.href+' experiencia')
    assert.match(html,new RegExp('<button[^>]*class="pestana-cuaderno"[^>]*>Cuaderno 0/'+datos.actividades.length+'</button>'),m.href+' pestaña')
    assert.ok(html.includes('<dialog class="hoja-cuaderno"'),m.href+' hoja')
    for(const texto of ['En este dispositivo','Guardar mi progreso','Recuperar','Borrar','Sin conexión','Llevarme la materia para estudiar sin conexión'])
      assert.ok(html.includes(texto),m.href+' falta '+texto)
    assert.ok(html.includes('<script type="application/json" id="materia">'),m.href+' materia incrustada')
    assert.equal(html.includes('class="giro"'),datos.actividades.some(a=>a.apaisado),m.href+' AvisoGiro')
    assert.equal((html.match(/<footer class="pie-sitio">/g)??[]).length,1,m.href+' pie')
  }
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
  const m=entregas[0]
  const materia=cargarMateria(carpeta(m))
  materia.actividades[0].apaisado=true
  const html=cuerpoMateria(m,readFileSync(join(carpeta(m),'cuerpo.html'),'utf8'),{materia})
  const aviso=html.match(/<aside class="giro"[^>]*>/)?.[0]
  assert.ok(aviso,'el núcleo conserva el aviso para las materias que declaran apaisado')
  assert.ok(!aviso.includes('aria-hidden'),aviso)
})
