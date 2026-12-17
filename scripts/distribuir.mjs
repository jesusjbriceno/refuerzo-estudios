import {copyFileSync, mkdirSync, readdirSync, readFileSync} from 'node:fs'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const version=readFileSync('VERSION','utf8').trim()
if(!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) throw Error('VERSION inválida')
if(process.env.GITHUB_REF_TYPE==='tag' && process.env.GITHUB_REF_NAME!=='v'+version) throw Error('Etiqueta distinta de VERSION')
if(process.env.GITHUB_REF_TYPE==='tag' && !readFileSync('CHANGELOG.md','utf8').includes('## ['+version+']')) throw Error('Falta la entrada de la versión')
mkdirSync('dist',{recursive:true})
if(readdirSync('dist').length) throw Error('Usa un directorio dist vacío para evitar archivos residuales')
const labs='4-eso/fisica/primer-trimestre'
mkdirSync(join('dist',labs),{recursive:true})
const files=['index.html','instituto.css','logo.webp','motor.js','pasillo-anime.jpg','aula-anime.jpg','LICENSE','LICENSE-CONTENT.md','NOTICE','VERSION',
  ...['index.html','manga.css','arte.js','lecciones.js','coche.webp','tierra.webp','satelite.webp',
    ...Array.from({length:7},(_,i)=>'escena-'+i+'.webp')].map(name=>join(labs,name))]
for(const f of files) copyFileSync(f,join('dist',f))
console.log('Cambio de Clase',version,files.length,'archivos')
