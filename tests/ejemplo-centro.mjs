import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'

// Archivos del ejemplo de docs/prompts/centro.md: «**ruta**» seguido de su bloque de código.
export const ejemploCentro=()=>Object.fromEntries(
  [...readFileSync(new URL('../docs/prompts/centro.md',import.meta.url),'utf8').matchAll(/^\*\*([\w./-]+)\*\*\n\n```\w+\n([\s\S]*?\n)```$/gm)]
    .map(([,ruta,contenido])=>[ruta,contenido]))

// Escribe el ejemplo en una copia del proyecto, con una imagen distinta por cada vista.
export function escribirEjemplo(tmp,id){
  const escribir=(ruta,contenido)=>{
    mkdirSync(dirname(join(tmp,ruta)),{recursive:true})
    writeFileSync(join(tmp,ruta),contenido)
  }
  const archivos=ejemploCentro()
  for(const [ruta,contenido] of Object.entries(archivos))
    escribir(ruta.includes('/')?ruta:'centros/'+id+'/'+ruta,contenido)
  const {salas,nodos}=JSON.parse(archivos['navegacion.json'])
  for(const vistas of [...salas.map(s=>s.fondos),...nodos.map(n=>n.vistas??{})])
    for(const ruta of Object.values(vistas))escribir(ruta,'imagen de prueba: '+ruta)
}
