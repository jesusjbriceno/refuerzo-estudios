import test from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,readFileSync,readdirSync,rmSync,statSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {escribirEjemplo} from './ejemplo-centro.mjs'
import {copiarProyecto,construir,entorno,ENV_PRIVACIDAD} from './compilacion.mjs'

// Un fork solo toca centros/<id>/ y las materias: ni los nombres ni los textos
// del centro original deben quedar escritos en el núcleo.
const ID='aula-ejemplo'
const MATERIA='4-eso/biologia'

function editarCentro(tmp,nombre,cambio){
  const ruta=join(tmp,'centros',ID,nombre),datos=JSON.parse(readFileSync(ruta,'utf8'))
  cambio(datos)
  writeFileSync(ruta,JSON.stringify(datos,null,2))
}
// Plano e imágenes propios, tomados del ejemplo de la guía: si una prueba del núcleo
// depende de una vista de Camino de Clase, aquí falla. Llevan «?v=» como en un centro publicado.
function crearCentro(tmp){
  escribirEjemplo(tmp,ID)
  const editar=(nombre,cambio)=>editarCentro(tmp,nombre,cambio)
  editar('centro.json',c=>Object.assign(c,{
    nombre:'Aula Ejemplo',url:'https://aula.example.org/',
    autoria:{nombre:'IES Ejemplo',url:'https://ies.example.org'},
    repositorio:'https://github.com/ejemplo/aula',
    descripcion:'Un centro de prueba con una materia.'
  }))
  editar('navegacion.json',n=>{
    n.titulo='Aula Ejemplo'
    n.nodos[0].vistas[90]+='?v=2'
    n.nodos[0].intermedias={45:n.nodos[0].vistas[0]}
    n.salas[0].fondos[0]+='?v=3'
  })
}
// Una materia de Camino de Clase colocada en el plano propio.
function usarMateriaExistente(tmp){
  const original=JSON.parse(readFileSync(join(tmp,'centros/camino-de-clase/catalogo.json'),'utf8'))
  const materia=original.materias.find(m=>m.curso+'/'+m.id===MATERIA)
  delete materia.ayuda
  editarCentro(tmp,'catalogo.json',c=>{c.cursos=original.cursos;c.periodos=original.periodos;c.materias=[materia]})
  editarCentro(tmp,'interacciones.json',i=>{i.puestos[0].materia=MATERIA;i.puestos[0].accion='bio'})
}

test('Un centro propio se compila sin textos del centro original en el núcleo',async t=>{
  const tmp=copiarProyecto()
  t.after(()=>rmSync(tmp,{recursive:true,force:true}))
  crearCentro(tmp)
  usarMateriaExistente(tmp)
  construir(tmp,{...ENV_PRIVACIDAD,CENTRO:ID})
  const dist=join(tmp,'dist'),leer=ruta=>readFileSync(join(dist,ruta),'utf8')
  const recorrer=(dir='')=>readdirSync(join(dist,dir)).flatMap(n=>{
    const ruta=dir?dir+'/'+n:n
    return statSync(join(dist,ruta)).isDirectory()?recorrer(ruta):[ruta]
  })
  const ayuda=leer('ayuda/index.html'),privacidad=leer('privacidad/index.html')
  const portada=leer('index.html'),materia=leer(MATERIA+'/primer-trimestre/index.html'),sw=leer('sw.js')

  await t.test('solo la atribución nombra el proyecto original',()=>{
    const paginas=recorrer().filter(r=>r.endsWith('.html'))
    assert.ok(paginas.length>=7,paginas.join(', '))
    for(const ruta of [...paginas,'sw.js']){
      const texto=leer(ruta)
        .replaceAll(/<a [^>]*>Basado en Camino de Clase<\/a>/g,'')
        .replace(/<h2 id="tu-centro">[\s\S]*?(?=<h2 )/,'')
      assert.doesNotMatch(texto,/Camino de Clase|jesusjbriceno|centros\/camino-de-clase/,ruta)
    }
  })
  await t.test('la portada y las materias usan la descripción y las imágenes del centro',()=>{
    assert.ok(portada.includes('<meta name="description" content="Un centro de prueba con una materia.">'))
    assert.ok(portada.includes('content="Un centro de prueba con una materia."'))
    assert.ok(portada.includes('content="https://aula.example.org/vistas/valle-verde-vestibulo-0.webp"'))
    assert.ok(materia.includes('content="https://aula.example.org/aulas/valle-verde-aula1-90.webp"'))
    assert.ok(leer('404.html').includes('url(/vistas/valle-verde-vestibulo-0.webp)'))
    for(const imagen of ['vistas/valle-verde-vestibulo-0.webp','aulas/valle-verde-aula1-90.webp'])assert.ok(sw.includes('"'+imagen+'"'),imagen)
    const publicadas=recorrer().filter(r=>/^(vistas|aulas)\//.test(r))
    assert.equal(publicadas.length,8)
    assert.deepEqual(publicadas.filter(r=>!r.includes('/valle-verde-')),[],'no se publican imágenes de otro centro')
  })
  await t.test('la ayuda lista solo sus materias y omite lo que el centro no declara',()=>{
    const contenidos=ayuda.slice(ayuda.indexOf('id="contenidos"'),ayuda.indexOf('id="progreso"'))
    assert.deepEqual([...contenidos.matchAll(/<h3>(.*?)<\/h3>/g)].map(m=>m[1]),['Biología y Geología'])
    assert.ok(contenidos.includes('Investiga la célula, el ADN y la herencia'),'sin texto de ayuda usa la descripción')
    assert.doesNotMatch(ayuda,/Comunidad de Madrid|LaLiga|undefined/)
    assert.ok(ayuda.includes('id="sin-acceso"'),'el aviso sin conexión enlaza este apartado')
    assert.ok(ayuda.includes('https://github.com/ejemplo/aula/releases/latest'))
    assert.ok(ayuda.includes('centros/'+ID+'/centro.json'))
  })
  await t.test('la privacidad no describe materias de otro centro',()=>{
    assert.ok(privacidad.includes('Aula Ejemplo es un sitio educativo'))
    assert.doesNotMatch(privacidad,/Física|Matemáticas|Filosofía|undefined/)
    assert.match(privacidad,/localStorage/)
  })
  await t.test('la página sin conexión se presenta con el nombre del centro',()=>{
    assert.ok(sw.includes('"nombre":"Aula Ejemplo"'))
  })
})

test('Las pruebas del núcleo sirven para otro centro',t=>{
  const tmp=copiarProyecto()
  t.after(()=>rmSync(tmp,{recursive:true,force:true}))
  crearCentro(tmp)
  // Sus materias son nuevas, escritas con la API: ninguna prueba puede depender de las de este centro.
  cpSync('tests/fixtures/materia-api',join(tmp,'1-eso/musica/primer-trimestre'),{recursive:true})
  editarCentro(tmp,'catalogo.json',c=>{c.materias.push({curso:'1-eso',id:'musica',nombre:'Arte & Música',marca:'Mús.',
    descripcion:'Ritmo & «compás».',hash:'musica',
    entregas:[{trimestre:'primer-trimestre',datos:['banco'],recursos:['api.css','experiencia.js','banco.json']}]})})
  editarCentro(tmp,'interacciones.json',i=>{i.puestos.push({materia:'1-eso/musica',nodo:'estante1',rumbo:0,pin:[10,90],accion:'musica',orden:90})})
  for(const ruta of ['tests','docs','modelo','.env.example'])cpSync(ruta,join(tmp,ruta),{recursive:true,filter:origen=>!origen.includes('node_modules')})
  const nucleo=readdirSync('tests').filter(n=>n.endsWith('.test.mjs')&&n!=='centro-propio.test.mjs').map(n=>'tests/'+n)
  const env=entorno({CENTRO:ID})
  delete env.NODE_TEST_CONTEXT // Si se hereda, el proceso hijo no informa de sus fallos.
  const {status,stdout}=spawnSync(process.execPath,['--test','--test-reporter=tap',...nucleo],{cwd:tmp,env,encoding:'utf8'})
  assert.equal(status,0,stdout.split('\n').filter(l=>/^\s*(?:not ok|error:|Error:)/.test(l)).join('\n'))
  assert.match(stdout,/^# pass [1-9]\d+$/m)
})

test('El ejemplo de la guía se compila tal cual y nombra los archivos que falten',t=>{
  const tmp=copiarProyecto(),id='valle-verde',env={...ENV_PRIVACIDAD,CENTRO:id}
  t.after(()=>rmSync(tmp,{recursive:true,force:true}))
  escribirEjemplo(tmp,id)
  const dir='1-eso/ciencias/primer-trimestre/'
  const faltan=['aulas/valle-verde-aula1-270.webp',...['cabecera.html','ciencias.css','cuerpo.html','materia.json'].map(n=>dir+n)]
  const contenidos=faltan.map(ruta=>readFileSync(join(tmp,ruta)))
  for(const ruta of faltan)rmSync(join(tmp,ruta))
  assert.throws(()=>construir(tmp,env),error=>{
    assert.match(error.message,/Faltan archivos del centro «valle-verde»/)
    for(const ruta of faltan)assert.ok(error.message.includes('- '+ruta+' ('),ruta)
    assert.doesNotMatch(error.message,/ENOENT|ciencias\.js/)
    return true
  })
  faltan.forEach((ruta,i)=>writeFileSync(join(tmp,ruta),contenidos[i]))
  rmSync(join(tmp,'.compilado'),{recursive:true,force:true})
  construir(tmp,env)
  const pagina=readFileSync(join(tmp,'dist',dir,'index.html'),'utf8')
  assert.match(pagina,/El hielo que se funde/)
  assert.match(pagina,/ciencias\.[0-9a-f]{12}\.js/)
})
