import mapa from '../comun/aula.js'
import registro from '../comun/materias.js'
import {plantilla,pagina,paginas as otras,pieSitio} from './plantilla.mjs'
import {createHash} from 'node:crypto'
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join, dirname, basename, normalize} from 'node:path'
import {fileURLToPath} from 'node:url'
import {generarErrores} from './errores.mjs'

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
const views=['0','uno','dos','1','salida','patio'].flatMap(id=>[0,90,180,270].map(h=>'vistas/Vista-'+id+'-'+h+'.webp'))
const {aula,validarPines}=mapa
const {materias,entregas}=registro
validarPines(materias)
const paginas=new Map(entregas.map(m=>[normalize(m.href),m]))
const bases=new Map(otras.map(([ruta,base])=>[normalize(ruta),base]))
const files=[
  ...entregas.flatMap(m=>[normalize(m.href),...m.recursos.map(name=>join(dirname(m.href),name))]),
  ...bases.keys(),'comun/documento.css',
  'comun/controles.css','comun/aula.js','comun/compatibilidad.js','comun/materias.js','comun/progreso.js','comun/cuaderno.js',
  ...views,'recorrido.js','instituto.css','logo.webp','favicon.svg','movil.css','motor.js',
  'pasillo-anime.jpg',...new Set(Object.values(aula.paredes)),
  'LICENSE','LICENSE-CONTENT.md','NOTICE','VERSION'
]
for(const file of files)mkdirSync(join(destino,dirname(file)),{recursive:true})
// Cada cambio de CSS o JS recibe una URL nueva incluso si el proxy ignora la query.
const assets=new Map()
for(const file of files){
  if(file.endsWith('.html'))continue
  let output=file
  if(/\.(css|js)$/.test(file)){
    const hash=createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12)
    output=file.replace(/\.(css|js)$/,'.'+hash+'.$1')
    assets.set(normalize(file),basename(output))
  }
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
  if(materia?.datos){
    // Al abrir el ZIP con file:// el navegador puede bloquear fetch de JSON.
    const bloques=materia.datos.map(id=>{
      const contenido=JSON.parse(readFileSync(join(dirname(file),id+'.json'),'utf8'))
      return '<script type="application/json" id="datos-'+id+'">'+JSON.stringify(contenido).replaceAll('<','\\u003c')+'</script>'
    })
    salida=html.replace('<!-- datos-'+materia.id+' -->',()=>bloques.join('\n'))
  }
  writeFileSync(join(destino,file),salida)
}
mkdirSync(join(destino,'privacidad'),{recursive:true})
const controles=assets.get(normalize('comun/controles.css'))
writeFileSync(join(destino,'privacidad','index.html'),versionar(privacidad,'privacidad/index.html')
  .replace('<!-- pie-sitio -->',pieSitio('../')))
console.log('Camino de Clase',version,files.length+1+generarErrores(destino,controles),'archivos'+(destino==='dist'?'':' en '+destino))
