import {readFileSync,readdirSync,writeFileSync} from 'node:fs'
import {join,relative,resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'

const ERRORES=/^(?:400|403|404|405|410|429|500|502|503|504)\.html$/
const esPaginaError=ruta=>ERRORES.test(ruta.replaceAll('\\','/').split('/').pop())

// Astro emite los recursos con URL absoluta (/_astro/...). Para que el ZIP
// funcione abierto desde file:// se reescriben como rutas relativas. Las
// páginas de error se sirven desde cualquier ruta y conservan sus enlaces
// absolutos a propósito.
export function relativizar(contenido,rutaRelativa){
  const ruta=rutaRelativa.replaceAll('\\','/').replace(/^\.?\//,'')
  if(esPaginaError(ruta))return contenido
  const dir=ruta.includes('/')?ruta.slice(0,ruta.lastIndexOf('/')):''
  const profundidad=dir?dir.split('/').filter(Boolean).length:0
  const prefijo=profundidad?'../'.repeat(profundidad):'./'
  const css=/\.css$/i.test(ruta)
  const salida=css
    ? contenido.replace(/(url\(\s*)(["']?)\/_astro\//g,(_,inicio,comilla)=>inicio+comilla+prefijo+'_astro/')
    : contenido
      // srcset lista varias URL separadas por comas: se reescriben todas.
      .replace(/(srcset=)(["'])([^"']*)\2/gi,(_,attr,comilla,valor)=>
        attr+comilla+valor.replace(/(^|,\s*)\/_astro\//g,'$1'+prefijo+'_astro/')+comilla)
      .replace(/(["'])\/_astro\//g,(_,comilla)=>comilla+prefijo+'_astro/')
  // Cualquier /_astro/ que no venga de ./ o ../ ni de una URL externa sigue siendo absoluto.
  if(css?/url\(\s*["']?\/_astro\//i.test(salida):/(^|[^.\w])\/_astro\//.test(salida))
    throw Error('Queda una URL /_astro/ absoluta en '+rutaRelativa)
  return salida
}

function recorrer(directorio,lista=[]){
  for(const entrada of readdirSync(directorio,{withFileTypes:true})){
    const ruta=join(directorio,entrada.name)
    if(entrada.isDirectory())recorrer(ruta,lista)
    else lista.push(ruta)
  }
  return lista
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const raiz=resolve(process.argv[2]??'dist')
  let paginas=0,hojas=0
  for(const archivo of recorrer(raiz)){
    const rutaRelativa=relative(raiz,archivo).split(sep).join('/')
    if(/\.html$/i.test(rutaRelativa)){
      if(esPaginaError(rutaRelativa))continue
      const html=readFileSync(archivo,'utf8')
      const salida=relativizar(html,rutaRelativa)
      if(salida!==html)writeFileSync(archivo,salida)
      if(/(?:href|src|srcset|poster)=["']?\/_astro\//i.test(salida))
        throw Error('Queda una URL /_astro/ absoluta en '+rutaRelativa)
      paginas++
    }else if(/\.css$/i.test(rutaRelativa)){
      const css=readFileSync(archivo,'utf8')
      const salida=relativizar(css,rutaRelativa)
      if(salida!==css)writeFileSync(archivo,salida)
      hojas++
    }
  }
  console.log('Relativizadas',paginas,'páginas y',hojas,'hojas CSS en',relative(process.cwd(),raiz)||'.')
}
