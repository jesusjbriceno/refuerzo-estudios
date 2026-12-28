import {z} from 'astro/zod'
import {existsSync,readFileSync} from 'node:fs'
import {join,posix} from 'node:path'

// Galería de arte del centro: centros/<id>/arte.json. Es opcional; sin el archivo
// no hay página, enlace en el pie ni entrada en el inventario sin conexión.
export const rutaArte='arte/index.html'
const texto=z.string().trim().min(1)

export const esquemaArte=z.strictObject({
  introduccion:z.array(texto).min(1),
  grupos:z.array(z.strictObject({
    id:z.string().regex(/^[a-z0-9][a-z0-9-]*$/,'usa minúsculas, números y guiones'),
    titulo:texto.optional(),
    materia:texto.optional(),
    componente:texto.optional(),
    creditos:texto,
    obras:z.array(z.strictObject({archivo:texto,titulo:texto,alt:texto})).min(1)
  }).refine(g=>(g.titulo===undefined)!==(g.materia===undefined),'indica «titulo» o «materia», solo uno de los dos')).min(1)
})

// Devuelve los grupos con su título, su enlace y las rutas desde la raíz del sitio.
// Las obras de una materia se escriben relativas a la carpeta de su primera entrega.
export function prepararArte(datos,entregas){
  const resultado=esquemaArte.safeParse(datos)
  if(!resultado.success)
    throw Error('Galería inválida (arte.json):\n'+resultado.error.issues.map(i=>(i.path.join('.')||'(raíz)')+': '+i.message).join('\n'))
  const ids=new Set(),archivos=new Set()
  const grupos=resultado.data.grupos.map(({materia,obras,...grupo})=>{
    if(ids.has(grupo.id))throw Error('Galería inválida (arte.json): grupo repetido «'+grupo.id+'»')
    ids.add(grupo.id)
    const entrega=materia&&entregas.find(m=>m.curso+'/'+m.id===materia)
    if(materia&&!entrega)throw Error('Galería inválida (arte.json): no existe la materia «'+materia+'»')
    return {
      ...grupo,
      titulo:entrega?entrega.nombre+' · '+entrega.cursoNombre:grupo.titulo,
      ...entrega&&{href:entrega.href},
      obras:obras.map(obra=>{
        const archivo=entrega?posix.join(posix.dirname(entrega.href),obra.archivo):obra.archivo
        if(archivos.has(archivo))throw Error('Galería inválida (arte.json): imagen repetida «'+archivo+'»')
        archivos.add(archivo)
        return {...obra,archivo}
      })
    }
  })
  return {introduccion:resultado.data.introduccion,grupos}
}

export function cargarArte(dir,entregas){
  const ruta=join(dir,'arte.json')
  if(!existsSync(ruta))return null
  let datos
  try{datos=JSON.parse(readFileSync(ruta,'utf8'))}
  catch(error){throw Error('JSON inválido en la galería ('+ruta+'): '+error.message)}
  return prepararArte(datos,entregas)
}

export const archivosArte=arte=>arte?arte.grupos.flatMap(g=>g.obras.map(o=>o.archivo)):[]
