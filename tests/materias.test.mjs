import test from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,existsSync,mkdtempSync,readFileSync,rmSync,statSync,symlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join,relative,sep} from 'node:path'
import {execFileSync} from 'node:child_process'
import registro from '../comun/materias.js'
import {baseMateria,cierreMateria,cuerpoMateria,pieSitio,volverMateria} from '../scripts/plantilla.mjs'
import {centro,dirCentro} from '../scripts/centro.mjs'
import {cargarCentro,planoCentro,cargarMateria} from '../scripts/esquemas.mjs'

const {materias,entregas}=registro
const escapar=texto=>texto.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const cuerpoDe=m=>join(dirname(m.href),'cuerpo.html')
// Las materias de la API arrancan con Materia.iniciar desde su JS; las históricas montan escena-materia.
const esApi=m=>m.recursos.some(r=>r.endsWith('.js')&&readFileSync(join(dirname(m.href),r),'utf8').includes('Materia.iniciar'))

test('Los destinos, acciones y accesos del registro son únicos',()=>{
  for(const campo of ['hash','accion','href']){
    const valores=materias.map(m=>m[campo])
    assert.ok(valores.every(Boolean))
    assert.equal(new Set(valores).size,materias.length,campo)
  }
  assert.equal(new Set(entregas.map(m=>m.href)).size,entregas.length)
  assert.equal(new Set(entregas.map(m=>m.hash)).size,entregas.length)
  for(const m of materias){
    assert.ok([0,90,270].includes(m.rumbo))
    assert.equal(m.pin.length,2)
    assert.ok(m.pin.every(n=>n>=0&&n<=100))
  }
})
test('Ninguna materia guarda un index.html de origen',()=>{
  for(const m of entregas){
    assert.equal(existsSync(m.href),false,m.href+' no debe existir como fuente')
    assert.ok(statSync(cuerpoDe(m)).isFile(),cuerpoDe(m))
  }
})

test('Las fuentes de cada materia son HTML sin cromo del centro',()=>{
  for(const m of entregas){
    const cuerpo=readFileSync(cuerpoDe(m),'utf8').replaceAll('\r\n','\n')
    for(const prohibido of ['<!doctype','<html','<body','<!-- meta -->','<!-- /meta -->','<!-- volver -->','<!-- creditos -->','<!-- /creditos -->','<!-- datos-','class="volver"','cierre-materia','pie-sitio','comun/controles.css','comun/compatibilidad.js','comun/materias.js','comun/progreso.js','comun/cuaderno.js','comun/sinconexion.js'])
      assert.ok(!cuerpo.includes(prohibido),m.href+' contiene '+prohibido)
    const api=esApi(m)
    if(api){
      assert.ok(/<template data-(escenario|actividad)/.test(cuerpo),m.href+' experiencia en plantillas')
      assert.ok(cuerpo.includes('<script src='),m.href+' script de la experiencia')
    }else assert.ok(cuerpo.includes('<div class="escena-materia">'),m.href)
    assert.ok(!cuerpo.includes('id="progress"')||m.id!=='fisica',m.href)
    const cabecera=readFileSync(join(dirname(m.href),'cabecera.html'),'utf8').replaceAll('\r\n','\n')
    assert.match(cabecera,/rel="stylesheet"/,m.href+' cabecera')
    assert.ok(!cabecera.includes('<body'),m.href+' cabecera sin body')
    assert.ok(!cabecera.includes('<title'),m.href+' cabecera sin title')
    for(const recurso of m.recursos){
      assert.match(recurso,/^[a-zA-Z0-9_-]+\.(?:css|js|webp|jpg|json|ttf|txt)$/)
      assert.ok(statSync(join(dirname(m.href),recurso)).isFile())
    }
    for(const id of m.datos??[])assert.ok(m.recursos.includes(id+'.json'))
  }
})

// R3-005: los JSON de datos declarados en el catálogo son archivos públicos:
// se listan en entregas[].recursos y existen en la carpeta de la entrega.
test('Los datos declarados en el catálogo se listan en los recursos y existen',()=>{
  const {catalogo}=cargarCentro(dirCentro)
  for(const materia of catalogo.materias)
    for(const entrega of materia.entregas)
      for(const nombre of entrega.datos??[]){
        const recurso=nombre+'.json'
        assert.ok(entrega.recursos.includes(recurso),materia.id+'/'+entrega.trimestre+' declara el dato «'+nombre+'» sin listar '+recurso+' en recursos')
        assert.ok(statSync(join(materia.curso,materia.id,entrega.trimestre,recurso)).isFile(),materia.id+'/'+entrega.trimestre+'/'+recurso)
      }
})

test('Los cuerpos no repiten identificadores entre sus plantillas',()=>{
  for(const m of entregas){
    const ids=[...readFileSync(cuerpoDe(m),'utf8').matchAll(/ id="([^"]+)"/g)].map(t=>t[1])
    assert.equal(new Set(ids).size,ids.length,m.href+' ids repetidos: '+ids.join(', '))
  }
})

test('El layout añade volver, cierre, pie y datos sin tocar el cuerpo',()=>{
  for(const m of entregas){
    const original=readFileSync(cuerpoDe(m),'utf8').replaceAll('\r\n','\n')
    const html=cuerpoMateria(m,original)
    assert.ok(html.includes(volverMateria(m)),m.href+' volver')
    assert.ok(html.includes(cierreMateria(m)),m.href+' cierre')
    assert.ok(html.includes(pieSitio(baseMateria(m))),m.href+' pie')
    assert.equal((html.match(/<div class="escena-materia">/g)??[]).length,esApi(m)?0:1,m.href)
    for(const id of m.datos??[])
      assert.ok(html.includes('<script type="application/json" id="datos-'+id+'">'),m.href+' datos '+id)
    assert.ok(html.includes('<header class="cabecera-materia">\n'+volverMateria(m)),m.href+' volver en la cabecera')
  }
})

test('cuerpoMateria rechaza cromo duplicado o estructura incompleta',()=>{
  const m=materias[0],html=readFileSync(cuerpoDe(m),'utf8')
  assert.throws(()=>cuerpoMateria(m,html.replace('<div class="escena-materia">','<a class="volver" href="#">x</a><div class="escena-materia">')),/volver/)
  assert.throws(()=>cuerpoMateria(m,html.replace('<div class="escena-materia">','<div class="cierre-materia"></div><div class="escena-materia">')),/créditos|cierre/)
  assert.throws(()=>cuerpoMateria(m,html.replace('<div class="escena-materia">','<div>')),/escena-materia/)
  assert.throws(()=>cuerpoMateria(m,html.replace('<div class="escena-materia">','<p>fuera</p><div class="escena-materia">')),/marcado fuera/)
})

import {Progreso,Retos} from '../comun/progreso.js'
test('El segundo trimestre y un curso distinto no heredan claves ni migraciones de Física T1',()=>{
  const {catalogo:base,interacciones}=cargarCentro(dirCentro)
  const conTrimestre=structuredClone(base)
  conTrimestre.materias.find(m=>m.id==='fisica').entregas.push({trimestre:'segundo-trimestre',recursos:[]})
  const a=registro.prepararMaterias(conTrimestre,interacciones.puestos).find(m=>m.id==='fisica')
  const otro=structuredClone(base)
  otro.cursos.push({id:'3-eso',nombre:'3.º de ESO'})
  const copia=structuredClone(base.materias.find(m=>m.id==='fisica'))
  copia.curso='3-eso'
  delete copia.compatibilidad
  delete copia.plan
  otro.materias.push(copia)
  const puestos=structuredClone(interacciones.puestos)
  puestos.push({...puestos.find(p=>p.materia==='4-eso/fisica'),materia:'3-eso/fisica'})
  const b=registro.prepararMaterias(otro,puestos).find(m=>m.id==='fisica'&&m.curso==='3-eso')
  const claves=[...a.entregas,b].map(m=>new Progreso(m,new Retos(['x'])).claves)
  assert.deepEqual(claves[1],['caminodeclase:4-eso:fisica:segundo-trimestre:v2'])
  assert.deepEqual(claves[2],['caminodeclase:3-eso:fisica:primer-trimestre:v2'])
  assert.equal(a.entregas[1].href,'4-eso/fisica/segundo-trimestre/index.html')
})

test('El instituto comparte el pie del sitio fuera del recorrido',()=>{
  const fuente=readFileSync('src/pages/index.astro','utf8').replaceAll('\r\n','\n')
  assert.match(fuente,/<\/nav><\/div>[\s\S]{0,200}pieSitio\(''\)/)
  assert.equal(existsSync('index.html'),false,'la portada ya no es una fuente HTML')
})

const original='https://github.com/jesusjbriceno/refuerzo-estudios'
test('El pie se construye con los datos del centro y enlaza la ayuda',()=>{
  const pie=pieSitio('../')
  assert.ok(pie.includes('© '+centro.anio+' <a href="'+centro.autoria.url+'"'))
  assert.ok(pie.includes('>'+centro.autoria.nombre+'</a>'))
  assert.ok(pie.includes('<a href="../ayuda/index.html" target="_blank" rel="noopener noreferrer">Ayuda</a>'))
  assert.ok(pie.includes('<a href="'+centro.repositorio+'"'))
  assert.equal(pie.match(/<a /g).length,6)
  assert.ok(!pie.includes('Basado en'),'El proyecto original no se cita a sí mismo')
})
test('Un fork muestra su centro y conserva la referencia a Camino de Clase',()=>{
  const fork={...centro,nombre:'Aula Abierta',anio:2027,autoria:{nombre:'IES Ejemplo',url:'https://ies.example.org'},repositorio:'https://github.com/ejemplo/aula'}
  const pie=pieSitio('',fork)
  assert.ok(pie.includes('© 2027 <a href="https://ies.example.org" target="_blank" rel="noopener noreferrer">IES Ejemplo</a>'))
  assert.ok(pie.includes('<a href="https://github.com/ejemplo/aula"'))
  assert.ok(pie.includes('<a href="'+original+'" target="_blank" rel="noopener noreferrer">Basado en Camino de Clase</a>'))
  assert.ok(!pie.includes('Jesús J. Briceño'))
  assert.equal(pie.match(/<a /g).length,7)
})
test('El cierre de cada materia solo la identifica, sin avisos curriculares',()=>{
  for(const m of entregas){
    assert.equal(m.aviso,undefined,m.nombre)
    const cierre=cierreMateria(m)
    assert.equal(cierre.match(/<div class="cierre-materia">\n<p>(.*?)<\/p>/)[1],[m.nombre,m.cursoNombre,m.periodo].join(' · '))
    assert.doesNotMatch(cierre,/Comunidad de Madrid/)
  }
})
test('La ayuda comparte el pie y recoge la información del proyecto',()=>{
  const html=readFileSync('src/pages/ayuda/index.astro','utf8').replaceAll('\r\n','\n')
  const layout=readFileSync('src/layouts/Documento.astro','utf8').replaceAll('\r\n','\n')
  assert.ok(html.includes("import Documento from '../../layouts/Documento.astro'"))
  assert.ok(layout.includes("import {pieSitio} from '../../scripts/plantilla.mjs'"))
  assert.ok(layout.includes("set:html={pieSitio('../')}"))
  assert.ok(existsSync('src/pages/index.astro'))
  assert.equal(existsSync('privacidad/index.template.html'),false)
  assert.match(html,/centro\.json/)
  // Los contenidos salen de los datos del centro.
  const {catalogo}=cargarCentro(dirCentro)
  const textos=Object.fromEntries(catalogo.materias.map(m=>[m.id,m.ayuda]))
  assert.match(centro.ayuda.referencia,/Comunidad de Madrid/)
  assert.match(textos.fisica,/Modelos ideales y tiempos de animación adaptados/)
  assert.match(textos.filosofia,/Diálogos ficticios con fines educativos/)
  for(const m of materias)assert.ok(textos[m.id],m.nombre)
  for(const id of ['proyecto','recorrido','estudiar','contenidos','progreso','sin-acceso','tu-centro','colaborar','licencias'])
    assert.ok(html.includes('id="'+id+'"')&&html.includes('href="#'+id+'"'),id)
})
test('La ayuda explica los bloqueos de los días de partido y cómo seguir estudiando',()=>{
  const html=readFileSync('src/pages/ayuda/index.astro','utf8')
  const apartado=html.slice(html.indexOf('id="sin-acceso"'),html.indexOf('id="tu-centro"'))
  assert.match(apartado,/LaLiga/)
  assert.match(apartado,/Cloudflare/)
  assert.match(apartado,/310\/2024/)
  assert.match(apartado,/href="https:\/\/hayahora\.futbol\/"/)
  // La descarga sale de centros/<id>/centro.json: un fork enlaza sus propias releases.
  assert.ok(apartado.includes('href={centro.repositorio+\'/releases/latest\'}'))
  assert.equal(centro.ayuda.bloqueosFutbol,true,'este centro se sirve con Cloudflare')
})

test('La fuente Kalam vive en el núcleo y no en una materia',()=>{
  const css=readFileSync('comun/controles.css','utf8')
  assert.match(css,/url\(["']?fuentes\/Kalam-Regular\.ttf["']?\)/)
  assert.ok(!css.includes('4-eso'))
  assert.ok(statSync('comun/fuentes/Kalam-Regular.ttf').isFile())
  assert.ok(statSync('comun/fuentes/OFL.txt').isFile())
  const {catalogo}=cargarCentro(dirCentro)
  const recursos=catalogo.materias.flatMap(m=>m.entregas.flatMap(e=>e.recursos))
  assert.ok(!recursos.includes('Kalam-Regular.ttf'))
  assert.ok(!recursos.includes('OFL.txt'))
  assert.match(readFileSync('NOTICE','utf8'),/comun\/fuentes\/OFL\.txt/)
})

test('Cada entrega del registro se compila en dist en su URL con el layout de materia',()=>{
  const tmp=mkdtempSync(join(tmpdir(),'materias-astro-'))
  try{
    const omitir=new Set(['.git','node_modules','dist','.compilado','.astro','odd','.local','tests','docs'])
    cpSync('.',tmp,{
      recursive:true,
      filter:origen=>{
        const rel=relative('.',origen).split(sep).join('/')
        if(!rel)return true
        const primero=rel.split('/')[0]
        return !omitir.has(primero)&&!primero.startsWith('.env')
      }
    })
    symlinkSync(join(process.cwd(),'node_modules'),join(tmp,'node_modules'),'dir')
    const env={
      ...process.env,
      PRIVACIDAD_RESPONSABLE:'Prueba',PRIVACIDAD_NIF:'00000000T',
      PRIVACIDAD_DOMICILIO:'Prueba',PRIVACIDAD_EMAIL:'prueba@example.org',
      ASTRO_TELEMETRY_DISABLED:'1'
    }
    execFileSync(process.execPath,['scripts/distribuir.mjs','--salida','.compilado'],{cwd:tmp,env,stdio:'pipe'})
    execFileSync(process.execPath,[join(tmp,'node_modules/astro/bin/astro.mjs'),'build'],{cwd:tmp,env,stdio:'pipe'})
    execFileSync(process.execPath,['scripts/relativizar.mjs','dist'],{cwd:tmp,env,stdio:'pipe'})
    const datos=cargarCentro(dirCentro)
    const {catalogo,interacciones}=datos
    const portada=readFileSync(join(tmp,'dist','index.html'),'utf8')
    const leerDato=(id)=>{
      const bloque=portada.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)<\\/script>'))
      assert.ok(bloque,id+' en la portada')
      assert.ok(!bloque[1].includes('<'),id+' escapa <')
      return JSON.parse(bloque[1])
    }
    // El texto de ayuda solo se muestra en su página: no viaja en el catálogo incrustado.
    const incrustado={...catalogo,materias:catalogo.materias.map(({ayuda,...m})=>m)}
    assert.deepEqual(leerDato('catalogo'),incrustado,'portada catálogo')
    assert.deepEqual(leerDato('puestos'),interacciones.puestos,'portada puestos')
    assert.deepEqual(leerDato('plano'),planoCentro(datos),'portada plano')
    assert.ok(portada.includes(pieSitio('')),'portada pie')
    assert.ok(portada.indexOf('</nav></div>')<portada.indexOf(pieSitio('')),'portada pie tras el recorrido')
    assert.match(portada,/logo\.webp\?v=[0-9a-f]{8}"/,'portada logo versionado')
    const ayuda=readFileSync(join(tmp,'dist','ayuda','index.html'),'utf8')
    for(const m of catalogo.materias)assert.ok(ayuda.includes('<h3>'+m.nombre+'</h3><p>'+m.ayuda+'</p>'),'ayuda de '+m.nombre)
    assert.ok(ayuda.includes(centro.ayuda.referencia),'ayuda referencia')
    assert.ok(ayuda.includes(centro.ayuda.alcance),'ayuda alcance')
    assert.match(ayuda,/Si la web no carga en días de partido/)
    assert.match(ayuda,/LaLiga/)
    const privada=readFileSync(join(tmp,'dist','privacidad','index.html'),'utf8')
    assert.match(privada,/Privacidad y protección de datos/)
    assert.ok(privada.includes('Prueba, con NIF 00000000T y domicilio en Prueba.'),'privacidad rellenada')
    assert.match(privada,/href="mailto:prueba@example\.org"/)
    assert.ok(!privada.includes('{{'),'privacidad sin marcadores')
    assert.ok(privada.includes(pieSitio('../')),'privacidad pie')
    for(const m of entregas){
      const ruta=join(tmp,'dist',m.href)
      assert.ok(existsSync(ruta),m.href)
      const html=readFileSync(ruta,'utf8')
      const titulo=[m.nombre,m.cursoNombre,m.periodo,centro.nombre].join(' · ')
      assert.ok(html.includes('<title>'+titulo+'</title>'),m.href+' título')
      const url=centro.url+m.href.replace('index.html','')
      assert.ok(html.includes('<link rel="canonical" href="'+url+'">'),m.href+' canonical')
      assert.match(html,new RegExp('src="[^"]*comun/materias\\.[0-9a-f]{12}\\.js" data-entrega="'+escapar(m.href)+'"'),m.href+' data-entrega')
      const leer=id=>{
        const bloque=html.match(new RegExp('<script type="application/json" id="'+id+'">([\\s\\S]*?)<\\/script>'))
        assert.ok(bloque,id+' en '+m.href)
        return JSON.parse(bloque[1])
      }
      assert.deepEqual(leer('catalogo'),incrustado,m.href+' catálogo')
      assert.deepEqual(leer('puestos'),interacciones.puestos,m.href+' puestos')
      assert.ok(html.includes('<footer class="pie-sitio">'),m.href+' pie')
      assert.ok(html.includes('<div class="cierre-materia">'),m.href+' cierre')
      assert.ok(!html.includes('/_astro/'),m.href+' sin recursos /_astro/')
      assert.doesNotMatch(html,/<!-- (?:meta|volver|creditos|datos-)/,m.href+' sin marcadores')
      const manifiesto=cargarMateria(dirname(m.href))
      assert.ok(html.includes('style="--acento:'+(manifiesto.acento??'#17dfdc')+'"'),m.href+' acento')
      assert.ok(html.includes('<header class="cabecera-materia">'),m.href+' cabecera')
      assert.ok(html.includes([m.cursoNombre,m.nombre,m.periodo].join(' / ')),m.href+' migas')
      const volver=(html.match(/<a class="volver" href="[^"]+"><span>← Volver a la estantería<\/span><\/a>/g)??[])
      assert.equal(volver.length,2,m.href+' volver')
      assert.equal(new Set(volver).size,1,m.href+' volver idéntico')
      assert.match(html,new RegExp('class="pestana-cuaderno"[^>]*>Cuaderno 0/'+manifiesto.actividades.length+'</button>'),m.href+' pestaña')
      assert.ok(html.includes('<dialog class="hoja-cuaderno"'),m.href+' hoja')
      for(const texto of ['En este dispositivo','Guardar mi progreso','Recuperar','Borrar','Sin conexión','Llevarme la materia para estudiar sin conexión'])
        assert.ok(html.includes(texto),m.href+' hoja '+texto)
      assert.ok(html.includes('<script type="application/json" id="materia">'),m.href+' materia')
      assert.deepEqual(leer('materia'),manifiesto,m.href+' manifiesto incrustado')
      assert.equal(html.includes('class="giro"'),m.id==='fisica'||manifiesto.actividades.some(a=>a.apaisado),m.href+' AvisoGiro')
      assert.equal((html.match(/data-cuaderno/g)??[]).length,1,m.href+' un solo cuaderno')
      assert.equal((html.match(/class="cabecera-materia"/g)??[]).length,1,m.href+' una cabecera')
      if(m.id==='fisica'){
        assert.ok(!html.includes('id="progress"'),'Física sin panel propio')
        assert.ok(!html.includes('id="meter"'),'Física sin medidor propio')
        assert.ok(!html.includes('id="score"'),'Física sin marcador propio')
      }
      assert.ok(!html.includes('<strong id="score">'),m.href+' sin marcador de cabecera')
    }
  }finally{
    rmSync(tmp,{recursive:true,force:true})
  }
})
