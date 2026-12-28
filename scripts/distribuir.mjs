import registro from '../comun/materias.js'
import {cargarCentro,planoCentro} from './esquemas.mjs'
import {centro,dirCentro,idCentro} from './centro.mjs'
import {archivosArte,cargarArte,rutaArte} from './arte.mjs'
import {datosPrivacidad} from './privacidad.mjs'
import {createHash} from 'node:crypto'
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join, dirname, normalize, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const aPosix=ruta=>ruta.split('\\').join('/')
const sha256=dato=>createHash('sha256').update(dato).digest('hex')

// Inventario del service worker: entradas relativas a la raíz del sitio.
// La versión incluye la plantilla, las listas y una huella del contenido de
// cada archivo para cambiar incluso si un recurso sin hash se modifica.
export function construirInventario({plantilla,nucleo,materias,archivos,versiones={}}){
  if(typeof plantilla!=='string'||!Array.isArray(nucleo)||!materias||typeof materias!=='object')
    throw Error('Inventario inválido')
  const buscar=ruta=>{
    const contenido=archivos instanceof Map?archivos.get(ruta):archivos?.[ruta]
    if(contenido===undefined)throw Error('Falta el contenido de '+ruta)
    return contenido
  }
  const rutas=[...new Set([...nucleo,...Object.values(materias).flat()])].sort()
  const huellas=Object.fromEntries(rutas.map(ruta=>[ruta,sha256(buscar(ruta))]))
  const version=sha256(plantilla+'\0'+JSON.stringify({nucleo,materias,versiones})+'\0'+JSON.stringify(huellas)).slice(0,12)
  return {version,nucleo:[...nucleo],materias,versiones}
}

export function generarSw(plantilla,inventario){
  if(!plantilla.includes('/*__INVENTARIO__*/null'))
    throw Error('La plantilla sw.template.js no contiene el marcador del inventario')
  return plantilla.replace('/*__INVENTARIO__*/null',()=>JSON.stringify(inventario))
}

function main(){
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
// Se valida antes de copiar nada ni de lanzar Astro: sin datos no queda una distribución a medias.
const privacidad=datosPrivacidad()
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

mkdirSync(destino,{recursive:true})
if(readdirSync(destino).length) throw Error('Usa un directorio de salida vacío para evitar archivos residuales')
mkdirSync(join(destino,'vistas'),{recursive:true})
const datosCentro=cargarCentro(dirCentro)
const plano=planoCentro(datosCentro)
const rutaArchivo=url=>url.split('?')[0].replaceAll('\\','/')
const urlsPlano=[
  ...Object.values(plano.motor.nodos).flatMap(nodo=>[
    ...Object.values(nodo.vistas??{}),
    ...Object.values(nodo.intermedias??{})
  ]),
  ...plano.salas.flatMap(sala=>Object.values(sala.fondos))
]
const vistasPlano=[...new Set(urlsPlano.map(rutaArchivo))]
// «?v=» de cada imagen: sw.js lo compara con el que pide la página.
const versiones=Object.fromEntries(urlsPlano.filter(url=>url.includes('?v=')).map(url=>[rutaArchivo(url),url.split('?v=')[1]]))
for(const [campo,ruta] of Object.entries(centro.imagenes))
  if(!existsSync(ruta))throw Error('centro.imagenes.'+campo+': no existe el archivo '+ruta)
const imagenes=[...new Set([...vistasPlano,centro.imagenes.portada,centro.imagenes.materia])]
const {entregas}=registro
// Todo lo que nombran los datos del centro se comprueba junto, antes de leer o copiar nada.
const necesarios=[
  ...vistasPlano.map(ruta=>[ruta,'navegacion.json']),
  ...entregas.flatMap(m=>[
    ...['materia.json','cuerpo.html','cabecera.html'].map(nombre=>[nombre,'obligatorio en cada entrega']),
    ...m.recursos.map(nombre=>[nombre,'catalogo.json, recursos']),
    ...(m.datos??[]).map(id=>[id+'.json','catalogo.json, datos'])
  ].map(([nombre,origen])=>[aPosix(join(dirname(m.href),nombre)),origen]))
]
const faltan=[...new Map(necesarios.filter(([ruta])=>!existsSync(ruta)))]
if(faltan.length)throw Error('Faltan archivos del centro «'+idCentro+'»:\n'+faltan.map(([ruta,origen])=>'- '+ruta+' ('+origen+')').join('\n'))
const files=[
  ...entregas.flatMap(m=>m.recursos.map(name=>join(dirname(m.href),name))),
  'comun/documento.css','comun/arte.css','comun/arte.js',
  'comun/controles.css','comun/movil.css','comun/apuntes.css','comun/compatibilidad.js','comun/materias.js','comun/progreso.js','comun/cuaderno.js','comun/materia.js','comun/apuntes.js','comun/sinconexion.js',
  'comun/fuentes/Kalam-Regular.ttf','comun/fuentes/OFL.txt',
  ...imagenes,'recorrido/recorrido.js','recorrido/instituto.css','recorrido/motor.js','logo.webp','favicon.svg',
  'LICENSE','LICENSE-CONTENT.md','NOTICE','VERSION'
]
const arte=cargarArte(dirCentro,entregas)
const publicados=new Set(files.map(file=>aPosix(normalize(file))))
const sinPublicar=archivosArte(arte).filter(archivo=>!publicados.has(archivo))
if(sinPublicar.length)throw Error('La galería usa imágenes que no se publican: '+sinPublicar.join(', '))
for(const file of files)mkdirSync(join(destino,dirname(file)),{recursive:true})
// Cada cambio de CSS o JS recibe una URL nueva incluso si el proxy ignora la query.
const salidas=new Map()
for(const file of files){
  let output=file
  if(/\.(css|js)$/.test(file)){
    const hash=createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
    output=file.replace(/\.(css|js)$/,'.'+hash+'.$1')
  }
  salidas.set(aPosix(normalize(file)),aPosix(normalize(output)))
  copyFileSync(file,join(destino,output))
}

// sw.js conserva una URL estable (/sw.js) y lleva el inventario incrustado.
const salidaDe=ruta=>salidas.get(aPosix(normalize(ruta)))??aPosix(normalize(ruta))
const unicos=lista=>[...new Set(lista)]
const comunAssets=files.filter(f=>/^comun\/.*\.(css|js)$/.test(aPosix(normalize(f))))
const fuentesCss=[...readFileSync('comun/controles.css','utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)]
  .map(([,ruta])=>normalize(join('comun',ruta))).filter(ruta=>!/^[a-z]+:/i.test(ruta))
const nucleo=unicos([
  'index.html','recorrido/recorrido.js','recorrido/motor.js',
  ...comunAssets,
  'recorrido/instituto.css','logo.webp','favicon.svg',
  ...fuentesCss,
  ...imagenes,
  'ayuda/index.html','privacidad/index.html',
  ...arte?[rutaArte]:[]
].map(salidaDe))
const materiasInventario=Object.fromEntries(entregas.map(m=>[
  aPosix(m.href),
  unicos([salidaDe(m.href),...m.recursos.map(name=>salidaDe(join(dirname(m.href),name)))])
]))
// La galería se guarda con su botón, como las materias. Las obras que también son vistas del plano ya van en el núcleo.
if(arte)materiasInventario[rutaArte]=[rutaArte,...archivosArte(arte)]
const plantillaSw=readFileSync('scripts/sw.template.js','utf8')
const datosCentroFuentes=['centro.json','navegacion.json','interacciones.json','catalogo.json'].map(nombre=>join(dirCentro,nombre))
const leerFuentes=rutas=>rutas.map(ruta=>readFileSync(ruta,'utf8')).join('\0')
const fuentesMateria=new Map(entregas.map(m=>[aPosix(m.href),leerFuentes([
  join(dirname(m.href),'cuerpo.html'),join(dirname(m.href),'cabecera.html'),join(dirname(m.href),'materia.json'),
  ...(m.datos??[]).map(id=>join(dirname(m.href),id+'.json')),
  'src/layouts/Materia.astro','src/pages/[...materia]/index.astro',
  'scripts/plantilla.mjs','scripts/esquemas.mjs',
  ...datosCentroFuentes
])]))
const fuentesPortada=leerFuentes(['src/pages/index.astro','scripts/plantilla.mjs','scripts/esquemas.mjs',...datosCentroFuentes])
const fuentesAyuda=leerFuentes(['src/pages/ayuda/index.astro','src/layouts/Documento.astro','scripts/plantilla.mjs','scripts/esquemas.mjs',...datosCentroFuentes])
// La política publicada depende también de sus datos y su fecha: si cambian, cambia la versión de sw.js.
const fuentesPrivacidad=leerFuentes(['src/pages/privacidad/index.astro','scripts/privacidad.mjs','scripts/plantilla.mjs',...datosCentroFuentes])+'\0'+JSON.stringify(privacidad)
const fuentesArte=arte&&leerFuentes(['src/pages/[arte]/index.astro','src/layouts/Documento.astro','scripts/arte.mjs','scripts/plantilla.mjs',join(dirCentro,'arte.json'),...datosCentroFuentes])
const archivos=new Map()
for(const ruta of new Set([...nucleo,...Object.values(materiasInventario).flat()])){
  if(ruta==='index.html') archivos.set(ruta,fuentesPortada)
  else if(ruta==='ayuda/index.html') archivos.set(ruta,fuentesAyuda)
  else if(ruta==='privacidad/index.html') archivos.set(ruta,fuentesPrivacidad)
  else if(ruta===rutaArte) archivos.set(ruta,fuentesArte)
  else if(fuentesMateria.has(ruta)) archivos.set(ruta,fuentesMateria.get(ruta))
  else archivos.set(ruta,readFileSync(join(destino,ruta)))
}
const inventario=construirInventario({plantilla:plantillaSw,nucleo,materias:materiasInventario,archivos,versiones})
writeFileSync(join(destino,'sw.js'),generarSw(plantillaSw,{...inventario,nombre:centro.nombre}))

console.log(centro.nombre,version,files.length+1,'archivos'+(destino==='dist'?'':' en '+destino))
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url))main()
