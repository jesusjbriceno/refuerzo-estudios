import registro from '../comun/materias.js'
import {cargarCentro,planoCentro,incrustarPlano,incrustarCatalogo} from './esquemas.mjs'
import {dirCentro} from './centro.mjs'
import {plantilla,pagina,paginas as otras,pieSitio} from './plantilla.mjs'
import {createHash} from 'node:crypto'
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join, dirname, basename, normalize, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {generarErrores} from './errores.mjs'

const aPosix=ruta=>ruta.split('\\').join('/')
const sha256=dato=>createHash('sha256').update(dato).digest('hex')

// Inventario del service worker: entradas relativas a la raíz del sitio.
// La versión incluye la plantilla, las listas y una huella del contenido de
// cada archivo para cambiar incluso si un recurso sin hash se modifica.
export function construirInventario({plantilla,nucleo,materias,archivos}){
  if(typeof plantilla!=='string'||!Array.isArray(nucleo)||!materias||typeof materias!=='object')
    throw Error('Inventario inválido')
  const buscar=ruta=>{
    const contenido=archivos instanceof Map?archivos.get(ruta):archivos?.[ruta]
    if(contenido===undefined)throw Error('Falta el contenido de '+ruta)
    return contenido
  }
  const rutas=[...new Set([...nucleo,...Object.values(materias).flat()])].sort()
  const huellas=Object.fromEntries(rutas.map(ruta=>[ruta,sha256(buscar(ruta))]))
  const version=sha256(plantilla+'\0'+JSON.stringify({nucleo,materias})+'\0'+JSON.stringify(huellas)).slice(0,12)
  return {version,nucleo:[...nucleo],materias}
}

export function generarSw(plantilla,inventario){
  if(!plantilla.includes('/*__INVENTARIO__*/null'))
    throw Error('La plantilla sw.template.js no contiene el marcador del inventario')
  return plantilla.replace('/*__INVENTARIO__*/null',()=>JSON.stringify(inventario))
}

function main(){
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const argv=process.argv.slice(2)
let destino='dist'
for(let i=0;i<argv.length;i++){
  if(argv[i]==='--salida'){
    destino=argv[++i]
    if(!destino||destino.startsWith('--'))throw Error('Falta el directorio después de --salida')
  }else if(argv[i].startsWith('--salida=')){
    destino=argv[i].slice('--salida='.length)
    if(!destino)throw Error('Falta el directorio después de --salida')
  }
}
const version=readFileSync('VERSION','utf8').trim()
if(!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) throw Error('VERSION inválida')
if(process.env.GITHUB_REF_TYPE==='tag' && process.env.GITHUB_REF_NAME!=='v'+version) throw Error('Etiqueta distinta de VERSION')
if(process.env.GITHUB_REF_TYPE==='tag' && !readFileSync('CHANGELOG.md','utf8').includes('## ['+version+']')) throw Error('Falta la entrada de la versión')

// Política de privacidad: los datos personales se rellenan en la compilación
// desde .env.prod (excluido de Git) o desde variables del entorno, y nunca se
// guardan en el repositorio. Se valida antes de escribir nada en dist.
function leerEnv(ruta){
  const datos={}
  if(!existsSync(ruta)) return datos
  for(const linea of readFileSync(ruta,'utf8').split(/\r?\n/)){
    if(linea.trim().startsWith('#')) continue
    const m=linea.match(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/)
    if(m) datos[m[1]]=m[2].replace(/^(['"])([\s\S]*)\1$/,'$2')
  }
  return datos
}
const REQUERIDAS=['PRIVACIDAD_RESPONSABLE','PRIVACIDAD_NIF','PRIVACIDAD_DOMICILIO','PRIVACIDAD_EMAIL']
const datos=leerEnv('.env.prod')
for(const k of [...REQUERIDAS,'PRIVACIDAD_CONSERVACION']){
  const v=process.env[k]?.trim()
  if(v) datos[k]=v
}
if(!datos.PRIVACIDAD_CONSERVACION) datos.PRIVACIDAD_CONSERVACION='un máximo de 30 días, salvo que deban conservarse para acreditar una incidencia de seguridad'
const faltan=REQUERIDAS.filter(k=>!datos[k])
if(faltan.length) throw Error('Faltan datos de privacidad ('+faltan.join(', ')+'). Copia .env.example a .env.prod y rellénalo, o pásalos como variables de entorno')
const escapar=v=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
datos.FECHA_ACTUALIZACION=new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Madrid'})
const privacidad=readFileSync('privacidad/index.template.html','utf8').replace(/\{\{([A-Z_]+)\}\}/g,(_,k)=>{
  if(!datos[k]) throw Error('Falta el valor de '+k+' para la política de privacidad')
  return escapar(datos[k])
})
if(privacidad.includes('{{')) throw Error('Quedan marcadores sin sustituir en la política de privacidad')

mkdirSync(destino,{recursive:true})
if(readdirSync(destino).length) throw Error('Usa un directorio de salida vacío para evitar archivos residuales')
mkdirSync(join(destino,'vistas'),{recursive:true})
const datosCentro=cargarCentro(dirCentro)
const plano=planoCentro(datosCentro)
const rutaArchivo=url=>url.split('?')[0].replaceAll('\\','/')
const vistasPlano=[...new Set([
  ...Object.values(plano.motor.nodos).flatMap(nodo=>[
    ...Object.values(nodo.vistas??{}),
    ...Object.values(nodo.intermedias??{})
  ]),
  ...plano.salas.flatMap(sala=>Object.values(sala.fondos))
].map(rutaArchivo))]
const {materias,entregas}=registro
const paginas=new Map(entregas.map(m=>[normalize(m.href),m]))
const bases=new Map(otras.map(([ruta,base])=>[normalize(ruta),base]))
const files=[
  ...entregas.flatMap(m=>[normalize(m.href),...m.recursos.map(name=>join(dirname(m.href),name))]),
  ...bases.keys(),'comun/documento.css',
  'comun/controles.css','comun/compatibilidad.js','comun/materias.js','comun/progreso.js','comun/cuaderno.js','comun/sinconexion.js',
  ...vistasPlano,'recorrido.js','instituto.css','logo.webp','favicon.svg','movil.css','motor.js',
  'pasillo-anime.jpg',
  'LICENSE','LICENSE-CONTENT.md','NOTICE','VERSION'
]
for(const file of files)mkdirSync(join(destino,dirname(file)),{recursive:true})
// Cada cambio de CSS o JS recibe una URL nueva incluso si el proxy ignora la query.
const assets=new Map()
const salidas=new Map()
for(const file of files){
  if(file.endsWith('.html'))continue
  let output=file
  if(/\.(css|js)$/.test(file)){
    const hash=createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
    output=file.replace(/\.(css|js)$/,'.'+hash+'.$1')
    assets.set(normalize(file),basename(output))
  }
  salidas.set(aPosix(normalize(file)),aPosix(normalize(output)))
  copyFileSync(file,join(destino,output))
}
const versionar=(html,file)=>html.replace(/(href|src)="([^"]+\.(?:css|js))"/g,(_,attr,url)=>{
  const name=assets.get(join(dirname(file),url))
  if(!name)throw Error('Recurso sin empaquetar: '+url)
  return attr+'="'+url.slice(0,url.lastIndexOf('/')+1)+name+'"'
})
for(const file of files.filter(f=>f.endsWith('.html'))){
  const materia=paginas.get(file)
  const fuente=readFileSync(file,'utf8')
  const html=versionar(materia?plantilla(materia,fuente):pagina(fuente,bases.get(file)),file)
  let salida=html
  if(file==='index.html')salida=incrustarPlano(incrustarCatalogo(salida,datosCentro),plano)
  if(materia?.datos){
    // Al abrir el ZIP con file:// el navegador puede bloquear fetch de JSON.
    const bloques=materia.datos.map(id=>{
      const contenido=JSON.parse(readFileSync(join(dirname(file),id+'.json'),'utf8'))
      return '<script type="application/json" id="datos-'+id+'">'+JSON.stringify(contenido).replaceAll('<','\\u003c')+'</script>'
    })
    salida=html.replace('<!-- datos-'+materia.id+' -->',()=>bloques.join('\n'))
  }
  salidas.set(aPosix(normalize(file)),aPosix(normalize(file)))
  writeFileSync(join(destino,file),salida)
}
mkdirSync(join(destino,'privacidad'),{recursive:true})
const controles=assets.get(normalize('comun/controles.css'))
writeFileSync(join(destino,'privacidad','index.html'),versionar(privacidad,'privacidad/index.html')
  .replace('<!-- pie-sitio -->',pieSitio('../')))
salidas.set('privacidad/index.html','privacidad/index.html')

// sw.js conserva una URL estable (/sw.js) y lleva el inventario incrustado.
const salidaDe=ruta=>salidas.get(aPosix(normalize(ruta)))??aPosix(normalize(ruta))
const unicos=lista=>[...new Set(lista)]
const comunAssets=files.filter(f=>/^comun\/.*\.(css|js)$/.test(aPosix(normalize(f))))
const fuentesCss=[...readFileSync('comun/controles.css','utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)]
  .map(([,ruta])=>normalize(join('comun',ruta))).filter(ruta=>!/^[a-z]+:/i.test(ruta))
const nucleo=unicos([
  'index.html','recorrido.js','motor.js',
  ...comunAssets,
  'instituto.css','movil.css','logo.webp','favicon.svg',
  ...fuentesCss,
  ...vistasPlano,
  'pasillo-anime.jpg',
  'ayuda/index.html','privacidad/index.html'
].map(salidaDe))
const materiasInventario=Object.fromEntries(entregas.map(m=>[
  aPosix(m.href),
  unicos([salidaDe(m.href),...m.recursos.map(name=>salidaDe(join(dirname(m.href),name)))])
]))
const plantillaSw=readFileSync('scripts/sw.template.js','utf8')
const archivos=new Map()
for(const ruta of new Set([...nucleo,...Object.values(materiasInventario).flat()])){
  if(ruta==='ayuda/index.html'){
    // Astro compila la ayuda después de distribuir; su huella usa las fuentes.
    archivos.set(ruta,readFileSync('src/pages/ayuda/index.astro','utf8')+'\0'+readFileSync('src/layouts/Documento.astro','utf8'))
  }else{
    archivos.set(ruta,readFileSync(join(destino,ruta)))
  }
}
const inventario=construirInventario({plantilla:plantillaSw,nucleo,materias:materiasInventario,archivos})
writeFileSync(join(destino,'sw.js'),generarSw(plantillaSw,inventario))

console.log('Camino de Clase',version,files.length+2+generarErrores(destino,controles),'archivos'+(destino==='dist'?'':' en '+destino))
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main()
