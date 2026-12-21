import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import {basename,dirname,join,normalize} from 'node:path'
import {centro,dirCentro} from './centro.mjs'
import {cargarCentro,planoCentro,incrustarPlano,incrustarCatalogo} from './esquemas.mjs'

const datosCentro=cargarCentro(dirCentro)
// Núcleo: el proyecto del que parte cualquier centro. Cada fork cambia centros/<id>/centro.json, no esto.
const ORIGEN={nombre:'Camino de Clase',repositorio:'https://github.com/jesusjbriceno/refuerzo-estudios'}
export {centro}
const logo=readFileSync('logo.webp')
const version=createHash('sha1').update('blob '+logo.length+'\0').update(logo).digest('hex').slice(0,8)
const enlace=(url,texto)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+texto+'</a>'
export function pieSitio(base,datos=centro){
  const creditos=[
    enlace(datos.autoria.url,datos.autoria.nombre),
    enlace(base+'ayuda/index.html','Ayuda'),
    enlace(base+'privacidad/index.html','Privacidad'),
    enlace(datos.repositorio,'GitHub'),
    enlace(base+'LICENSE','Apache 2.0'),
    enlace(base+'LICENSE-CONTENT.md','CC BY 4.0'),
    ...datos.repositorio===ORIGEN.repositorio?[]:[enlace(ORIGEN.repositorio,'Basado en '+ORIGEN.nombre)]
  ].join(' · ')
  return `<footer class="pie-sitio">
<small class="credits">© ${datos.anio} ${creditos}</small>
</footer>`
}

// Páginas fuera de las materias (instituto): solo comparten el pie.
export function pagina(html,base){
  const patron=/<footer class="pie-sitio">[\s\S]*?<\/footer>/g
  if(html.match(patron)?.length!==1)throw Error('La página necesita un único pie de sitio')
  return html.replace(patron,pieSitio(base))
}
export const portada=html=>pagina(html,'')
export const paginas=[['index.html','']]

export function baseMateria(m){
  return '../'.repeat(m.href.split('/').length-1)
}

export function volverMateria(m,base=baseMateria(m)){
  return `<a class="volver" href="${base}index.html#${m.hash}">${m.logo
    ? '<span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12H3m8-8-8 8 8 8"/></svg>Volver a la estantería</span><img src="'+base+'logo.webp?v='+version+'" alt="Camino de Clase" width="960" height="320">'
    : '← Estantería'}</a>`
}

export function cierreMateria(m,base=baseMateria(m)){
  return `<div class="cierre-materia">
<p>${[m.nombre,m.cursoNombre,m.periodo].join(' · ')}</p>
<a class="regreso" href="${base}index.html#${m.hash}">Volver a la estantería</a>
<button type="button" class="guardar-materia" hidden>Guardar para estudiar sin conexión</button>
<span class="estado-guardado" role="status" aria-live="polite"></span>
</div>`
}

export function bloquesDatosMateria(m){
  if(!m.datos?.length)return ''
  return m.datos.map(id=>{
    const contenido=JSON.parse(readFileSync(join(dirname(m.href),id+'.json'),'utf8'))
    return '<script type="application/json" id="datos-'+id+'">'+
      JSON.stringify(contenido).replaceAll('<','\\u003c')+'</script>'
  }).join('\n')
}

function cierreEscena(html){
  const apertura='<div class="escena-materia">'
  const inicio=html.indexOf(apertura)
  if(inicio<0||html.indexOf(apertura,inicio+1)>=0)
    throw Error('El cuerpo necesita un único <div class="escena-materia">')
  const patron=/<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script\s*>|<style\b[\s\S]*?<\/style\s*>|<div\b[^>]*>|<\/div\s*>/gi
  patron.lastIndex=inicio+apertura.length
  let profundidad=1,encontrado
  while((encontrado=patron.exec(html))){
    if(/^<div\b/i.test(encontrado[0]))profundidad++
    else if(/^<\/div/i.test(encontrado[0])&&--profundidad===0)
      return {inicio:encontrado.index,fin:encontrado.index+encontrado[0].length}
  }
  throw Error('Falta el cierre de <div class="escena-materia">')
}

// El cuerpo de la materia llega sin cromo del centro: el layout añade el enlace
// de volver, los créditos y el pie en sus posiciones de siempre.
export function cuerpoMateria(m,cuerpo,{datos=bloquesDatosMateria(m)}={}){
  if(/class="volver"/.test(cuerpo))throw Error(m.href+': el cuerpo ya incluye el enlace de volver')
  if(/class="cierre-materia"/.test(cuerpo)||/class="pie-sitio"/.test(cuerpo))
    throw Error(m.href+': el cuerpo ya incluye créditos o pie de sitio')
  const cabecera=/<header\b[^>]*>/i
  if(!cabecera.test(cuerpo))throw Error(m.href+': el cuerpo necesita un <header>')
  let html=cuerpo.replace(cabecera,coincidencia=>coincidencia+volverMateria(m))
  const pos=cierreEscena(html)
  const antes=html.slice(0,pos.inicio)
  const etiqueta=html.slice(pos.inicio,pos.fin)
  let despues=html.slice(pos.fin)
  if(datos){
    const script=despues.search(/<script\b/i)
    despues=script<0
      ? despues+'\n'+datos+'\n'
      : despues.slice(0,script)+datos+'\n'+despues.slice(script)
  }
  return antes+cierreMateria(m)+'\n'+etiqueta+'\n'+pieSitio(baseMateria(m))+'\n'+despues
}

export function nombreRecurso(ruta){
  const hash=createHash('sha256').update(readFileSync(ruta)).digest('hex').slice(0,12)
  return basename(ruta).replace(/\.(css|js)$/,'.'+hash+'.$1')
}

export function versionarReferencias(html,archivo){
  return html.replace(/(href|src)="([^"]+\.(?:css|js))"/g,(coincidencia,attr,url)=>{
    if(/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(url))return coincidencia
    const ruta=normalize(join(dirname(archivo),url))
    const nombre=nombreRecurso(ruta)
    return attr+'="'+url.slice(0,url.lastIndexOf('/')+1)+nombre+'"'
  })
}

if(process.argv.includes('--actualizar')){
  const cambios=paginas.map(([ruta,base])=>{
    let html=pagina(readFileSync(ruta,'utf8'),base)
    if(ruta==='index.html')html=incrustarPlano(incrustarCatalogo(html,datosCentro),planoCentro(datosCentro))
    return [ruta,html]
  })
  for(const [ruta,html] of cambios)writeFileSync(ruta,html)
}
