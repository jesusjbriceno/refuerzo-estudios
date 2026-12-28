import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {basename,dirname,join,normalize} from 'node:path'
import {centro,hayArte} from './centro.mjs'
import {rutaArte} from './arte.mjs'
import {cargarMateria,validarPlantillas} from './esquemas.mjs'

// Núcleo: el proyecto del que parte cualquier centro. Cada fork cambia centros/<id>/centro.json, no esto.
export const ORIGEN={nombre:'Camino de Clase',repositorio:'https://github.com/jesusjbriceno/refuerzo-estudios'}
export {centro}
const logo=readFileSync('logo.webp')
// Versión publicada: la misma que comprueba distribuir.mjs contra la etiqueta.
const version=readFileSync('VERSION','utf8').trim()
export const versionLogo=createHash('sha1').update('blob '+logo.length+'\0').update(logo).digest('hex').slice(0,8)
const enlace=(url,texto)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+texto+'</a>'
export function pieSitio(base,datos=centro,arte=hayArte){
  const creditos=[
    enlace(datos.autoria.url,datos.autoria.nombre),
    enlace(base+'ayuda/index.html','Ayuda'),
    ...arte?[enlace(base+rutaArte,'Arte de '+datos.nombre)]:[],
    enlace(base+'privacidad/index.html','Privacidad'),
    enlace(datos.repositorio,'GitHub'),
    enlace(base+'LICENSE','Apache 2.0'),
    enlace(base+'LICENSE-CONTENT.md','CC BY 4.0'),
    ...datos.repositorio===ORIGEN.repositorio?[]:[enlace(ORIGEN.repositorio,'Basado en '+ORIGEN.nombre)]
  ].join(' · ')
  return `<footer class="pie-sitio">
<small class="credits">© ${datos.anio} ${creditos} <span class="version-sitio">v${version}</span></small>
</footer>`
}

export function baseMateria(m){
  return '../'.repeat(m.href.split('/').length-1)
}

export function volverMateria(m,base=baseMateria(m)){
  return `<a class="volver" href="${base}index.html#${m.hash}"><span>← Volver a la estantería</span></a>`
}

export function cierreMateria(m,base=baseMateria(m)){
  return `<div class="cierre-materia">
<p>${[m.nombre,m.cursoNombre,m.periodo].join(' · ')}</p>
${volverMateria(m,base)}
</div>`
}

function pluralTipo(texto){
  const t=String(texto).trim().toLocaleLowerCase('es')
  if(/[aeiouáéíóú]$/.test(t))return t+'s'
  if(/z$/.test(t))return t.slice(0,-1)+'ces'
  return t+'es'
}

function unidadMateria(materia){
  const tipos=materia.actividades.map(a=>a.tipo)
  return tipos.every(t=>t===tipos[0])?pluralTipo(tipos[0]):'actividades'
}

function pestanaCuaderno(materia){
  const total=materia.actividades.length
  return `<button type="button" class="pestana-cuaderno" aria-label="Cuaderno 0/${total}: abrir la hoja con el progreso y las acciones de guardado">Cuaderno 0/${total}</button>`
}

const avisoGiroSitio=`<aside class="giro"><div><strong>Gira el móvil</strong><p>Para explorar ${centro.nombre}, coloca la pantalla en horizontal.</p></div></aside>`

function avisoGiro(materia){
  return materia.actividades.some(a=>a.apaisado)?avisoGiroSitio+'\n':''
}

function hojaCuaderno(m,materia,base){
  const total=materia.actividades.length
  const unidad=unidadMateria(materia)
  const acento=materia.acento??'#17dfdc'
  return `<dialog class="hoja-cuaderno" id="hoja-cuaderno" aria-labelledby="hoja-cuaderno-titulo">
<header class="hoja-cabecera">
<h2 id="hoja-cuaderno-titulo">Cuaderno</h2>
<p class="hoja-contador" id="cuaderno-contador" role="status">0 de ${total} ${unidad}</p>
<div class="barra-cuaderno" id="cuaderno-progreso" role="progressbar" aria-label="Progreso de ${m.nombre}" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="0" style="--acento:${acento}"><i></i></div>
<button type="button" class="cerrar-hoja" data-cerrar-cuaderno aria-label="Cerrar el cuaderno">×</button>
</header>
<div class="hoja-grupos">
<section class="hoja-grupo" aria-labelledby="grupo-dispositivo">
<h3 id="grupo-dispositivo">En este dispositivo</h3>
<div data-cuaderno aria-label="Progreso" role="group">
<button type="button" id="review" class="btn-cuaderno btn-texto" hidden></button>
<button type="button" id="save" class="btn-cuaderno btn-primario"><span>Guardar mi progreso</span></button>
<button type="button" id="resume" class="btn-cuaderno btn-texto">Recuperar</button>
<button type="button" id="erase" class="btn-cuaderno btn-texto">Borrar</button>
<p id="storage" class="estado-cuaderno" role="status">Sin guardar. El progreso es local y lo comparte quien use este perfil.</p>
<a class="privacidad-cuaderno" href="${base}privacidad/index.html" target="_blank" rel="noopener noreferrer" aria-label="Privacidad (se abre en otra pestaña)">Privacidad ↗</a>
</div>
</section>
<section class="hoja-grupo hoja-grupo--fuera" aria-labelledby="grupo-sinconexion">
<h3 id="grupo-sinconexion">Sin conexión</h3>
<button type="button" class="btn-cuaderno btn-secundario guardar-materia" hidden><span>Llevarme la materia para estudiar sin conexión</span></button>
<span class="estado-guardado" role="status" aria-live="polite"></span>
</section>
</div>
</dialog>`
}

function bloqueMateria(materia){
  return '<script type="application/json" id="materia">'+
    JSON.stringify(materia).replaceAll('<','\\u003c')+'</script>'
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
      return {inicio,fin:encontrado.index+encontrado[0].length}
  }
  throw Error('Falta el cierre de <div class="escena-materia">')
}

function cuerpoPlantillas(html,m){
  const resto=html
    .replace(/<!--[\s\S]*?-->/g,'')
    .replace(/<template\b[^>]*>[\s\S]*?<\/template\s*>/gi,'')
    .replace(/<script\b[^>]*\bsrc\s*=\s*(?:"[^"]*"|'[^']*')[^>]*>\s*<\/script\s*>/gi,'')
  if(resto.trim())
    throw Error(m.href+': el cuerpo necesita un único <div class="escena-materia"> o solo plantillas <template> y scripts con src')
}

// El cuerpo de la materia llega sin cromo del centro: el núcleo envuelve la
// experiencia con la cabecera, el marco, la hoja del cuaderno, el cierre y el pie.
export function cuerpoMateria(m,cuerpo,{datos=bloquesDatosMateria(m),materia=cargarMateria(dirname(m.href))}={}){
  if(/class="volver"/.test(cuerpo))throw Error(m.href+': el cuerpo ya incluye el enlace de volver')
  if(/class="cierre-materia"/.test(cuerpo)||/class="pie-sitio"/.test(cuerpo))
    throw Error(m.href+': el cuerpo ya incluye créditos o pie de sitio')
  validarPlantillas(cuerpo,materia,m.href)
  let etiqueta='',despues
  if(cuerpo.includes('<div class="escena-materia">')){
    const pos=cierreEscena(cuerpo)
    const antes=cuerpo.slice(0,pos.inicio)
    etiqueta=cuerpo.slice(pos.inicio,pos.fin)
    despues=cuerpo.slice(pos.fin)
    if(antes.replace(/<!--[\s\S]*?-->/g,'').trim())
      throw Error(m.href+': el cuerpo tiene marcado fuera de <div class="escena-materia">')
  }else{
    cuerpoPlantillas(cuerpo,m)
    despues=cuerpo
  }
  const extras=[bloqueMateria(materia),datos].filter(Boolean).join('\n')
  if(extras){
    const script=despues.search(/<script\b/i)
    despues=script<0
      ? despues+'\n'+extras+'\n'
      : despues.slice(0,script)+extras+'\n'+despues.slice(script)
  }
  const base=baseMateria(m)
  const migas=[m.cursoNombre,m.nombre,m.periodo].join(' / ')
  return avisoGiro(materia)+`<header class="cabecera-materia">
${volverMateria(m,base)}
<div class="titulo-materia">
<p class="migas">${migas}</p>
<h1 class="nombre-materia">${m.nombre}<i class="punto-acento" aria-hidden="true"></i></h1>
</div>
</header>
<div class="marco-materia">
<div class="escenario">
${etiqueta}
</div>
${pestanaCuaderno(materia)}
${hojaCuaderno(m,materia,base)}
</div>
<p class="anuncios-materia" id="anuncios-materia" role="status" aria-live="polite" aria-atomic="true"></p>
${cierreMateria(m,base)}
${pieSitio(base)}
${despues}`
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

