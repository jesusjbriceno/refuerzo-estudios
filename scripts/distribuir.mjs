import {createHash} from 'node:crypto'
import {copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join, dirname, basename, normalize} from 'node:path'
import {fileURLToPath} from 'node:url'
import {generarErrores} from './errores.mjs'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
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

mkdirSync('dist',{recursive:true})
if(readdirSync('dist').length) throw Error('Usa un directorio dist vacío para evitar archivos residuales')
const labs='4-eso/fisica/primer-trimestre'
mkdirSync(join('dist',labs),{recursive:true})
mkdirSync('dist/vistas',{recursive:true})
const views=['0','uno','dos','1','salida','patio'].flatMap(id=>[0,90,180,270].map(h=>'vistas/Vista-'+id+'-'+h+'.webp'))
const mates='4-eso/matematicas-b/primer-trimestre'
mkdirSync(join('dist',mates),{recursive:true})
const bio='4-eso/biologia/primer-trimestre'
mkdirSync(join('dist',bio),{recursive:true})
const filo='4-eso/filosofia/primer-trimestre'
mkdirSync(join('dist',filo),{recursive:true})
const files=[...['index.html','cafe.js','cafe.css','cafe.json','epocas.jpg','epocas.js','examen.js','banco.json','ruta.js','Kalam-Regular.ttf','OFL.txt','dibujos.jpg','0.jpg','1.jpg'].map(name=>join(filo,name)),...['index.html','laboratorio.js','bio.css'].map(name=>join(bio,name)),...['index.html','teoria.js','retos.js','practica.js','taller.css'].map(name=>join(mates,name)),...views,'recorrido.js','index.html','instituto.css','logo.webp','favicon.svg','movil.css','motor.js','pasillo-anime.jpg','aula-anime.jpg','aula-ciencias.webp','aula-filosofia.jpg','LICENSE','LICENSE-CONTENT.md','NOTICE','VERSION',
  ...['index.html','manga.css','arte.js','lecciones.js','coche.webp','tierra.webp','satelite.webp',
    ...Array.from({length:7},(_,i)=>'escena-'+i+'.webp')].map(name=>join(labs,name))]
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
  copyFileSync(file,join('dist',output))
}
for(const file of files.filter(f=>f.endsWith('.html'))){
  const html=readFileSync(file,'utf8').replace(/(href|src)="([^"]+\.(?:css|js))"/g,(_,attr,url)=>{
    const name=assets.get(join(dirname(file),url))
    if(!name)throw Error('Recurso sin empaquetar: '+url)
    return attr+'="'+url.slice(0,url.lastIndexOf('/')+1)+name+'"'
  })
  let salida=html
  if(file===join(filo,'index.html')){
    // Al abrir el ZIP con file:// el navegador puede bloquear fetch de JSON.
    const bloques=['cafe','banco'].map(id=>{
      const contenido=JSON.parse(readFileSync(join(filo,id+'.json'),'utf8'))
      return '<script type="application/json" id="datos-'+id+'">'+JSON.stringify(contenido).replaceAll('<','\\u003c')+'</script>'
    })
    salida=html.replace('<!-- datos-filosofia -->',()=>bloques.join('\n'))
  }
  writeFileSync(join('dist',file),salida)
}
mkdirSync(join('dist','privacidad'),{recursive:true})
writeFileSync(join('dist','privacidad','index.html'),privacidad)
console.log('Camino de Clase',version,files.length+1+generarErrores('dist'),'archivos')
