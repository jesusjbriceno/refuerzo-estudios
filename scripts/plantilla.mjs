import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'
import registro from '../comun/materias.js'
import {centro,dirCentro} from './centro.mjs'
import {cargarCentro,planoCentro,incrustarPlano,incrustarCatalogo,bloquesCatalogo} from './esquemas.mjs'

const {entregas}=registro
const datosCentro=cargarCentro(dirCentro)
// Núcleo: el proyecto del que parte cualquier centro. Cada fork cambia centros/<id>/centro.json, no esto.
const ORIGEN={nombre:'Camino de Clase',repositorio:'https://github.com/jesusjbriceno/refuerzo-estudios'}
export {centro}
const logo=readFileSync('logo.webp')
const version=createHash('sha1').update('blob '+logo.length+'\0').update(logo).digest('hex').slice(0,8)
const base='../../../'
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

// Los marcadores mantienen las fuentes navegables sin compilar ni servir HTML.
export function plantilla(m,html){
  const titulo=m.nombre+' · '+m.cursoNombre+' · '+m.periodo+' · '+centro.nombre
  const url=centro.url+m.href.replace('index.html','')
  const partes={
    meta:`<title>${titulo}</title>
<link rel="icon" href="${base}favicon.svg">
<link rel="canonical" href="${url}">
<meta name="description" content="${m.descripcion}">
<meta property="og:site_name" content="${centro.nombre}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${m.descripcion}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${centro.url}aula-anime.jpg">
<link rel="stylesheet" href="${base}comun/controles.css">
${bloquesCatalogo(datosCentro)}
<script src="${base}comun/compatibilidad.js"></script>
<script src="${base}comun/materias.js" data-entrega="${m.href}"></script>
<script src="${base}comun/progreso.js"></script>
<script src="${base}comun/cuaderno.js"></script>
<script src="${base}comun/sinconexion.js" data-base="${base}"></script>`,
    volver:`<a class="volver" href="${base}index.html#${m.hash}">${m.logo
      ? '<span><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M21 12H3m8-8-8 8 8 8"/></svg>Volver a la estantería</span><img src="'+base+'logo.webp?v='+version+'" alt="Camino de Clase" width="960" height="320">'
      : '← Estantería'}</a>`,
    creditos:`<div class="cierre-materia">
<p>${[m.nombre,m.cursoNombre,m.periodo].join(' · ')}</p>
<a class="regreso" href="${base}index.html#${m.hash}">Volver a la estantería</a>
<button type="button" class="guardar-materia" hidden>Guardar para estudiar sin conexión</button>
<span class="estado-guardado" role="status" aria-live="polite"></span>
</div>
</div>
${pieSitio(base)}`
  }
  const marcas=[...html.matchAll(/<!-- (\/?(?:meta|volver|creditos)) -->/g)].map(m=>m[1])
  const esperadas=Object.keys(partes).flatMap(id=>[id,'/'+id])
  if(marcas.join()!==esperadas.join())throw Error(m.href+': marcadores ausentes, repetidos o desordenados')
  for(const [id,contenido] of Object.entries(partes)){
    const inicio='<!-- '+id+' -->',fin='<!-- /'+id+' -->'
    const a=html.indexOf(inicio),b=html.indexOf(fin)
    if(a<0||b<a)throw Error(m.href+' necesita el bloque '+id)
    html=html.slice(0,a+inicio.length)+contenido+html.slice(b)
  }
  return html
}
if(process.argv.includes('--actualizar')){
  const cambios=entregas.map(m=>[m.href,plantilla(m,readFileSync(m.href,'utf8'))])
  for(const [ruta,base] of paginas){
    let html=pagina(readFileSync(ruta,'utf8'),base)
    if(ruta==='index.html')html=incrustarPlano(incrustarCatalogo(html,datosCentro),planoCentro(datosCentro))
    cambios.push([ruta,html])
  }
  for(const [ruta,html] of cambios)writeFileSync(ruta,html)
}
