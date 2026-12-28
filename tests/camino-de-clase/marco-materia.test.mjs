// Acentos, identificadores y paneles de las materias de este centro.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import registro from '../../comun/materias.js'
import {cargarMateria} from '../../scripts/esquemas.mjs'

const {entregas}=registro
const carpeta=m=>dirname(m.href)
const leerJson=ruta=>JSON.parse(readFileSync(ruta,'utf8'))

const acentos={
  fisica: '#17dfdc',
  'matematicas-b': '#ffa7be',
  biologia: '#83dfca',
  filosofia: '#ffda00',
  lengua: undefined,
  '5-primaria/lengua': '#8fd9b6',
  '5-primaria/sociales': '#9fd8ff',
  matematicas: '#ffca59'
}

test('Cada materia conserva su acento',()=>{
  for(const m of entregas){
    const propio=m.curso+'/'+m.id
    assert.equal(cargarMateria(carpeta(m)).acento,acentos[propio in acentos?propio:m.id],m.href+' acento')
  }
})

function idsDeRetos(m){
  const dir=carpeta(m)
  if(m.id==='fisica'){
    const fuente=readFileSync(join(dir,'cuerpo.html'),'utf8')
    return [...fuente.matchAll(/\n\['([a-z]+)',\d,'/g)].map(c=>c[1])
  }
  if(m.id==='matematicas-b'){
    const fuente=readFileSync(join(dir,'retos.js'),'utf8')
    return [...fuente.matchAll(/\bid:'([^']+)'/g)].map(c=>c[1])
  }
  if(m.id==='biologia'){
    const fuente=readFileSync(join(dir,'laboratorio.js'),'utf8')
    return [...fuente.matchAll(/\n \['([a-z]+)',/g)].map(c=>c[1])
  }
  if(m.id==='filosofia'){
    const epocas=[...readFileSync(join(dir,'epocas.js'),'utf8').matchAll(/inicio:'([^']+)'/g)]
      .map(c=>c[1]).filter(id=>id!=='cafe')
    const mesas=leerJson(join(dir,'cafe.json')).mesas.map(m=>m.inicio)
    return [...epocas,...mesas]
  }
  if(m.curso==='5-primaria'&&m.id==='lengua'){
    // Tres lecturas y tres unidades de talleres: los apuntes declaran una hoja por actividad.
    const fuente=readFileSync(join(dir,'teoria.js'),'utf8')
    return [...fuente.matchAll(/^ '?([a-z-]+)'?:\{$/gm)].map(c=>c[1])
  }
  if(m.curso==='5-primaria'&&m.id==='sociales'){
    // Los apuntes declaran una página por cada uno de los ocho identificadores.
    const fuente=readFileSync(join(dir,'teoria.js'),'utf8')
    return [...fuente.matchAll(/^\s{2}([a-z-]+):\{$/gm)].map(c=>c[1])
  }
  if(m.curso==='5-primaria'){
    // El mapa del archipiélago declara los destinos que abre y aprueba la experiencia.
    const fuente=readFileSync(join(dir,'mapa.js'),'utf8')
    return [...fuente.matchAll(/^\s*\['([a-z]+)','/gm)].map(c=>c[1])
  }
  // API: el id declarado es la plantilla data-actividad; la experiencia aprueba con el contexto.
  const plantillas=[...readFileSync(join(dir,'cuerpo.html'),'utf8').matchAll(/<template data-actividad="([^"]+)">/g)].map(c=>c[1])
  if(plantillas.length)return plantillas
  // Escenario libre sin plantillas (Matemáticas de 2.º ESO): la tabla de máquinas
  // del adaptador es la contrapartida del manifiesto en el código que aprueba.
  const bloque=readFileSync(join(dir,'adaptador.js'),'utf8').match(/const MAQUINAS = \{([^}]*)\}/)
  return [...bloque[1].matchAll(/^\s*'?([a-z-]+)'?:/gm)].map(c=>c[1])
}

test('Ninguna materia publicada obliga a girar el móvil',()=>{
  for(const m of entregas)
    assert.deepEqual(cargarMateria(carpeta(m)).actividades.filter(a=>a.apaisado),[],m.href)
})

test('Los ids de materia.json coinciden con los Retos de cada materia',()=>{
  for(const m of entregas){
    const datos=cargarMateria(carpeta(m))
    assert.deepEqual(datos.actividades.map(a=>a.id),idsDeRetos(m),m.href)
    if(!['fisica','matematicas-b','biologia','filosofia'].includes(m.id)){
      const aprueban=m.recursos.filter(r=>r.endsWith('.js')&&readFileSync(join(carpeta(m),r),'utf8').includes('marcarAprobada'))
      assert.ok(aprueban.length>=1,m.href+' ningún js aprueba con el contexto')
    }
  }
})

test('La cabecera no se duplica dentro de las experiencias ni quedan paneles de progreso propios',()=>{
  const fisica=readFileSync('4-eso/fisica/primer-trimestre/cuerpo.html','utf8')
  assert.ok(!fisica.includes('id="progress"'))
  assert.ok(!fisica.includes('id="meter"'))
  assert.ok(!fisica.includes('id="score"'))
  assert.ok(!fisica.includes('class="giro"'))
  for(const ruta of ['4-eso/matematicas-b/primer-trimestre/cuerpo.html','4-eso/biologia/primer-trimestre/cuerpo.html']){
    const fuente=readFileSync(ruta,'utf8')
    assert.ok(!fuente.includes('id="score"'),ruta)
    assert.ok(!fuente.includes('data-cuaderno'),ruta)
    assert.ok(!/<header>/.test(fuente),ruta)
  }
  const filosofia=readFileSync('4-eso/filosofia/primer-trimestre/cuerpo.html','utf8')
  assert.ok(!/Guardar progreso en este dispositivo/.test(filosofia))
  const cafe=readFileSync('4-eso/filosofia/primer-trimestre/cafe.js','utf8')
  assert.ok(!cafe.includes('Guardar progreso en este dispositivo'),'Filosofía no guarda desde el diálogo')
  const ruta=readFileSync('4-eso/filosofia/primer-trimestre/ruta.js','utf8')
  assert.ok(!ruta.includes('header a'),'Filosofía no reescribe el volver del núcleo')
})
