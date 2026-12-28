import test from 'node:test'
import assert from 'node:assert/strict'
import {cpSync,readFileSync,readdirSync,rmSync,statSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import {copiarProyecto,construir,ENV_PRIVACIDAD} from './compilacion.mjs'

// Un fork solo toca centros/<id>/ y las materias: ni los nombres ni los textos
// del centro original deben quedar escritos en el núcleo.
const ID='aula-ejemplo'
const MATERIA='4-eso/biologia'

function crearCentro(tmp){
  const base=join(tmp,'centros',ID)
  cpSync(join(tmp,'centros/camino-de-clase'),base,{recursive:true})
  rmSync(join(base,'arte.json'),{force:true})
  const editar=(nombre,cambio)=>{
    const ruta=join(base,nombre),datos=JSON.parse(readFileSync(ruta,'utf8'))
    cambio(datos)
    writeFileSync(ruta,JSON.stringify(datos,null,2))
  }
  writeFileSync(join(base,'centro.json'),JSON.stringify({
    nombre:'Aula Ejemplo',url:'https://aula.example.org/',anio:2027,
    autoria:{nombre:'IES Ejemplo',url:'https://ies.example.org'},
    repositorio:'https://github.com/ejemplo/aula',
    descripcion:'Un centro de prueba con una materia.',
    imagenes:{portada:'aulas/aula-anime.jpg',materia:'vistas/pasillo-anime.jpg'}
  }))
  editar('navegacion.json',n=>{n.titulo='Aula Ejemplo'})
  editar('catalogo.json',c=>{
    c.materias=c.materias.filter(m=>m.curso+'/'+m.id===MATERIA)
    delete c.materias[0].ayuda
  })
  editar('interacciones.json',i=>{i.puestos=i.puestos.filter(p=>p.materia===MATERIA)})
}

test('Un centro propio se compila sin textos del centro original en el núcleo',async t=>{
  const tmp=copiarProyecto()
  t.after(()=>rmSync(tmp,{recursive:true,force:true}))
  crearCentro(tmp)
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
    assert.ok(portada.includes('content="https://aula.example.org/aulas/aula-anime.jpg"'))
    assert.ok(materia.includes('content="https://aula.example.org/vistas/pasillo-anime.jpg"'))
    assert.ok(leer('404.html').includes('url(/aulas/aula-anime.jpg)'))
    for(const imagen of ['aulas/aula-anime.jpg','vistas/pasillo-anime.jpg'])assert.ok(sw.includes('"'+imagen+'"'),imagen)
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
