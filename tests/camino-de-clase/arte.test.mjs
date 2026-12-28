import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import registro from '../../comun/materias.js'
import {archivosArte,cargarArte,prepararArte} from '../../scripts/arte.mjs'
import {dirCentro} from '../../scripts/centro.mjs'
import {ENV_PRIVACIDAD,construir,copiarProyecto,ejecutar,entorno} from '../compilacion.mjs'
import {spawnSync} from 'node:child_process'

const {entregas}=registro
const obra={archivo:'escena-0.webp',titulo:'El espacio',alt:'Nebulosa azul'}
const galeria=(grupo={})=>({introduccion:['Hola'],grupos:[{id:'fisica',materia:'4-eso/fisica',creditos:'Autoría',obras:[obra],...grupo}]})
const inventario=dir=>JSON.parse(readFileSync(join(dir,'.compilado','sw.js'),'utf8').match(/const INVENTARIO = (\{[\s\S]*?\});/)[1])

test('La galería completa cada grupo con su materia, su enlace y la ruta de sus imágenes',()=>{
  const {grupos:[g]}=prepararArte(galeria(),entregas)
  assert.equal(g.titulo,'Física · 4.º de ESO')
  assert.equal(g.href,'4-eso/fisica/primer-trimestre/index.html')
  assert.equal(g.obras[0].archivo,'4-eso/fisica/primer-trimestre/escena-0.webp')
})
test('La galería rechaza datos incompletos, materias desconocidas y repeticiones',()=>{
  const falla=(datos,patron)=>assert.throws(()=>prepararArte(datos,entregas),patron)
  falla(galeria({materia:'4-eso/nada'}),/no existe la materia «4-eso\/nada»/)
  falla(galeria({titulo:'Otro'}),/solo uno de los dos/)
  falla(galeria({creditos:''}),/grupos\.0\.creditos/)
  falla(galeria({obras:[{...obra,alt:''}]}),/grupos\.0\.obras\.0\.alt/)
  falla(galeria({obras:[obra,obra]}),/imagen repetida/)
  const dos=galeria();dos.grupos.push({id:'fisica',titulo:'Otro',creditos:'x',obras:[obra]})
  falla(dos,/grupo repetido «fisica»/)
})
test('La galería del centro recoge todos los cursos con ilustraciones y la introducción acordada',()=>{
  const arte=cargarArte(dirCentro,entregas)
  assert.match(arte.introduccion.join(' '),/nació.*ChatGPT.*galería/s)
  const conImagenes=entregas.filter(m=>m.recursos.some(r=>/\.(webp|jpg)$/.test(r))).map(m=>m.href).sort()
  assert.deepEqual(arte.grupos.flatMap(g=>g.href??[]).sort(),conImagenes)
  for(const archivo of archivosArte(arte))assert.ok(existsSync(archivo),archivo)
})
test('La página compilada muestra las obras y se guarda aparte del núcleo',()=>{
  const tmp=copiarProyecto()
  try{
    construir(tmp)
    const html=readFileSync(join(tmp,'dist/arte/index.html'),'utf8')
    const arte=cargarArte(dirCentro,entregas),archivos=archivosArte(arte)
    assert.match(html,/<h1[^>]*>Arte de Camino de Clase<\/h1>/)
    for(const archivo of archivos)assert.ok(html.includes('src="../'+archivo+'"'),archivo)
    for(const [img] of html.matchAll(/<img\b[^>]*src="\.\.\/(?!logo)[^>]*>/g)){
      assert.match(img,/alt="[^"]+"/);assert.match(img,/width="\d+"/);assert.match(img,/height="\d+"/);assert.match(img,/loading="lazy"/)
    }
    for(const g of arte.grupos)assert.ok(html.includes(g.creditos),g.id)
    for(const pagina of ['index.html','ayuda/index.html','404.html','4-eso/fisica/primer-trimestre/index.html'])
      assert.match(readFileSync(join(tmp,'dist',pagina),'utf8'),/href="[./]*arte\/index\.html"[^>]*>Arte de Camino de Clase<\/a>/,pagina)
    const {nucleo,materias}=inventario(tmp)
    assert.ok(nucleo.includes('arte/index.html'))
    assert.deepEqual(materias['arte/index.html'],['arte/index.html',...archivos])
    assert.ok(!nucleo.some(r=>/^\d-/.test(r)),'las ilustraciones de las materias no aumentan la primera descarga')
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
test('Un centro sin arte.json no tiene galería ni la enlaza',()=>{
  const tmp=copiarProyecto()
  try{
    rmSync(join(tmp,'centros/camino-de-clase/arte.json'))
    construir(tmp)
    assert.equal(existsSync(join(tmp,'dist/arte')),false)
    assert.doesNotMatch(readFileSync(join(tmp,'dist/index.html'),'utf8'),/arte\/index\.html/)
    const {nucleo,materias}=inventario(tmp)
    assert.ok(!nucleo.includes('arte/index.html')&&!('arte/index.html' in materias))
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
test('La compilación falla si la galería usa una imagen que no se publica',()=>{
  const tmp=copiarProyecto()
  try{
    const ruta=join(tmp,'centros/camino-de-clase/arte.json')
    const texto=readFileSync(ruta,'utf8')
    ejecutar(tmp,['-e','require("fs").writeFileSync(process.argv[1],require("fs").readFileSync(process.argv[1],"utf8").replace("vistas/pasillo-anime.jpg","vistas/no-existe.jpg"))',ruta])
    assert.notEqual(readFileSync(ruta,'utf8'),texto)
    const r=spawnSync(process.execPath,['scripts/distribuir.mjs','--salida','.compilado'],{cwd:tmp,env:entorno(ENV_PRIVACIDAD),encoding:'utf8'})
    assert.notEqual(r.status,0)
    assert.match(r.stderr,/La galería usa imágenes que no se publican: vistas\/no-existe\.jpg/)
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
