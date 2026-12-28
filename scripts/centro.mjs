import {existsSync,readFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'

// Astro empaqueta este módulo en dist/.prerender/chunks, así que la raíz se
// busca hacia arriba desde el propio archivo y no desde el directorio actual.
const raiz=(()=>{
  let dir=dirname(fileURLToPath(import.meta.url))
  for(;;){
    if(existsSync(join(dir,'centros'))&&existsSync(join(dir,'package.json')))return dir
    const padre=dirname(dir)
    if(padre===dir)throw Error('No se encuentra la raíz del repositorio con la carpeta centros')
    dir=padre
  }
})()
const id=process.env.CENTRO??'camino-de-clase'
if(!/^[a-z0-9][a-z0-9-]*$/.test(id))
  throw Error('Identificador de centro inválido: «'+id+'». Usa minúsculas, números y guiones, por ejemplo camino-de-clase.')
const relativa='centros/'+id+'/centro.json'
const ruta=join(raiz,'centros',id,'centro.json')
if(!existsSync(ruta))throw Error('No existe el centro «'+id+'»: falta '+relativa)
export const idCentro=id
export const dirCentro=join(raiz,'centros',id)
// La galería de arte es opcional: solo existe si el centro la describe en arte.json.
export const hayArte=existsSync(join(dirCentro,'arte.json'))
export const centro=JSON.parse(readFileSync(ruta,'utf8'))
