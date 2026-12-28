// Ciencias Sociales de 5.º de Primaria: manifiesto, apuntes, imágenes y ausencia
// de red, almacenamiento propio, modo de prueba o archivos de trabajo publicados.
import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync,statSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import vm from 'node:vm'
import Apuntes from '../../comun/apuntes.js'

const raiz=dirname(dirname(dirname(fileURLToPath(import.meta.url))))
const entrega=join(raiz,'5-primaria/sociales/primer-trimestre')
const leer=f=>readFileSync(join(entrega,f),'utf8')
const manifiesto=JSON.parse(leer('materia.json'))
const ids=manifiesto.actividades.map(a=>a.id)
const cuerpo=leer('cuerpo.html')
const cabecera=leer('cabecera.html')
const scripts=[...cuerpo.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
const hojas=[...cabecera.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(m=>m[1])
const catalogo=JSON.parse(readFileSync(join(raiz,'centros/camino-de-clase/catalogo.json'),'utf8'))
const materia=catalogo.materias.find(m=>m.curso==='5-primaria'&&m.id==='sociales')
const recursos=materia?.entregas[0]?.recursos??[]

test('El manifiesto declara las ocho actividades en el orden del paquete',()=>{
  assert.deepEqual(ids,['toledo','fronteras','cordoba','reinos','villa','camino','mayrit','paradoja'])
  assert.equal(new Set(ids).size,8)
  assert.equal(manifiesto.acento,'#9fd8ff')
  assert.ok(ids.every(id=>manifiesto.actividades.find(a=>a.id===id).titulo.trim()))
})

test('Cada actividad tiene su hoja de apuntes completa con el componente común',()=>{
  const contexto=vm.createContext({})
  vm.runInContext(leer('teoria.js')+'\n;globalThis.__paginas=ApuntesSociales5',contexto)
  const paginas=contexto.__paginas
  assert.deepEqual(Object.keys(paginas),ids)
  for(const id of ids){
    const pagina=paginas[id]
    assert.equal(pagina.id,id,id+' id')
    for(const campo of ['titulo','idea','dibujo','regla','ejemplo','ojo','ahora','nota'])
      assert.ok(typeof pagina[campo]==='string'&&pagina[campo].trim(),id+' '+campo)
    assert.ok(Array.isArray(pagina.pasos)&&pagina.pasos.length&&pagina.pasos.every(p=>typeof p==='string'&&p.trim()),id+' pasos')
    assert.match(pagina.dibujo,/role="img"|aria-label=|<caption/i,id+' dibujo con texto alternativo')
    const hoja=Apuntes.hoja(pagina)
    const nota=Apuntes.nota(pagina)
    assert.ok(hoja.includes(pagina.titulo)&&hoja.includes(pagina.idea)&&hoja.includes(pagina.regla),id+' hoja')
    assert.ok(hoja.includes(pagina.ejemplo)&&hoja.includes(pagina.ojo)&&hoja.includes(pagina.ahora),id+' hoja completa')
    assert.doesNotMatch(hoja,/undefined/,id+' hoja sin huecos')
    assert.ok(nota.includes(pagina.nota)&&nota.includes('Ver apuntes'),id+' post-it')
  }
})

test('Los recursos publicados existen, respetan el nombre y no incluyen archivos de trabajo',()=>{
  assert.ok(materia,'entrada de 5-primaria/sociales en el catálogo')
  assert.equal(materia.hash,'sociales-5primaria')
  assert.deepEqual(materia.entregas.map(e=>e.trimestre),['primer-trimestre'])
  const archivos=readdirSync(entrega).sort()
  const publicados=recursos.slice().sort()
  const esperados=archivos.filter(n=>!['cuerpo.html','cabecera.html','materia.json'].includes(n))
  assert.deepEqual(publicados,esperados,'todos los archivos de la carpeta están en recursos')
  for(const recurso of recursos){
    assert.match(recurso,/^[a-zA-Z0-9_-]+\.(?:css|js|webp|jpg|json|ttf|txt)$/,recurso)
    assert.ok(statSync(join(entrega,recurso)).isFile(),recurso)
    assert.ok(!/(^demo\.|^prueba|^construir\.|^logica\.|^recorrido\.|^pruebas-web\.|^Guardianes-|\.md$)/i.test(recurso),'sobra '+recurso)
  }
  assert.ok(recursos.includes('teoria.js'),'teoria.js se publica')
  assert.ok(!recursos.some(r=>/^arte\//.test(r)),'sin subcarpetas en recursos')
  for(const hoja of hojas)assert.ok(recursos.includes(hoja),'hoja listada: '+hoja)
  for(const script of scripts)assert.ok(recursos.includes(script),'script listado: '+script)
  assert.ok(scripts.includes('teoria.js')&&scripts.indexOf('teoria.js')<scripts.indexOf('montaje.js'),'teoria antes del montaje')
  assert.ok(!scripts.includes('demo.js'))
  assert.ok(!existsSync(join(entrega,'index.html')),'sin index.html de origen')
})

test('Las imágenes son WebP con prefijo común y tamaño razonable',async()=>{
  const {default:sharp}=await import('sharp')
  const imagenes=readdirSync(entrega).filter(n=>/\.(webp|jpg|jpeg|png|gif)$/i.test(n))
  assert.ok(imagenes.length>=60,'imágenes de la entrega: '+imagenes.length)
  for(const nombre of imagenes){
    assert.match(nombre,/^soc5-[a-zA-Z0-9-]+\.webp$/,nombre)
    const ruta=join(entrega,nombre)
    assert.equal(readFileSync(ruta).toString('ascii',8,12),'WEBP',nombre)
    const meta=await sharp(ruta).metadata()
    assert.ok(meta.width>0&&meta.width<=1600,nombre+' ancho '+meta.width)
    assert.ok(statSync(ruta).size<=230*1024,nombre+' pesa '+statSync(ruta).size)
  }
  assert.ok(!/\.(?:jpe?g|png)\b/i.test(cuerpo+cabecera+hojas.map(leer).join('\n')+scripts.map(leer).join('\n')),'sin referencias a JPG/PNG')
  assert.doesNotMatch(leer('torre.css'),/url\(arte\//,'la torre no apunta a la carpeta arte')
})

test('La experiencia no usa red, almacenamiento propio, módulos ni modo de prueba',()=>{
  assert.ok(scripts.length&&hojas.length)
  assert.ok(!/type\s*=\s*["']module/i.test(cuerpo+cabecera))
  const fuentes=scripts.map(leer).join('\n')
  assert.doesNotMatch(fuentes,/localStorage|sessionStorage|\bfetch\s*\(|XMLHttpRequest|https?:\/\/|sendBeacon|\bimport\s+\{|\bexport\s+(?:function|const|let|default)/)
  const textos=cuerpo+fuentes
  for(const prohibido of ['OBSERVATORIO · DEMO','Probar el final sin guardar','El progreso de la demo dura hasta recargar','VISTA DE PRUEBA','op.prueba','prueba:true'])
    assert.ok(!textos.includes(prohibido),'no debe aparecer: '+prohibido)
  assert.ok(!/document\.body\.append\s*\(\s*host/.test(fuentes),'los diálogos se montan dentro del escenario')
  for(const hoja of hojas){
    const css=leer(hoja)
    assert.doesNotMatch(css,/:focus/,'foco del núcleo en '+hoja)
    for(const [,selector,cuerpoRegla] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
      if(!/outline:(?:none|0)(?![a-z-])/.test(cuerpoRegla))continue
      assert.doesNotMatch(selector,/(button|input|select|summary|textarea|a|\[tabindex)/,hoja+': reinicio de outline en '+selector.trim())
    }
  }
})

test('El libreto del desafío final tiene 14 preguntas con índice correcto válido',()=>{
  const contexto=vm.createContext({Materia:{},console,structuredClone})
  for(const script of scripts)vm.runInContext(leer(script),contexto,{filename:script})
  assert.equal(typeof contexto.Toledo,'undefined','los scripts no dejan globales sueltos')
  assert.equal(typeof contexto.Soc5?.Toledo,'function','Toledo vive en el espacio Soc5')
  assert.equal(typeof contexto.Soc5?.Paradoja17,'function')
  const banco=contexto.Soc5?.bancoParadoja
  assert.ok(Array.isArray(banco),'el banco del desafío final se declara en paradoja.js')
  assert.equal(banco.length,14)
  for(const [q,a,b,c,ok,explicacion] of banco){
    for(const texto of [q,a,b,c,explicacion])assert.ok(typeof texto==='string'&&texto.trim())
    assert.equal(new Set([a,b,c]).size,3)
    assert.ok(Number.isInteger(ok)&&ok>=0&&ok<3,'índice correcto: '+ok)
  }
  assert.deepEqual([...new Set(banco.map(p=>p[4]))].sort(),[0,1,2])
})
