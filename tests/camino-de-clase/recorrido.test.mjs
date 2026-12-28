import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('La portada de Astro incrusta el plano del centro',()=>{
  const fuente=readFileSync('src/pages/index.astro','utf8')
  assert.match(fuente,/bloquePlano\(plano\)/)
})

test('bloquePlano escapa < para incrustarlo como JSON',async()=>{
  const {bloquePlano}=await import('../../scripts/esquemas.mjs')
  const salida=bloquePlano({texto:'</script><x>'})
  assert.match(salida,/^<script type="application\/json" id="plano">/)
  const contenido=salida.match(/<script type="application\/json" id="plano">([\s\S]*?)<\/script>/)[1]
  assert.ok(contenido.includes('\\u003c/script>'))
  assert.ok(!contenido.includes('<'))
  assert.deepEqual(JSON.parse(contenido),{texto:'</script><x>'})
})

test('El núcleo del recorrido no guarda datos del centro',()=>{
  const fuente=readFileSync('recorrido/recorrido.js','utf8')
  for(const texto of ["'salida'","'patio'","'uno'","'Puerta del patio'","'Entrar en'",'#pasillo','#aula','aula.entrada','cursoAula','cursoCorto','validarPines'])
    assert.ok(!fuente.includes(texto),'recorrido.js contiene '+texto)
})

test('La estantería con rumbo distinto de 0 se muestra sin fallar',()=>{
  const esperado=JSON.parse(readFileSync('tests/camino-de-clase/recorrido.esperado.json','utf8'))
  for(const pose of ['3-90','3-180','3-270']){
    assert.ok(esperado.poses[pose],pose+' existe')
    assert.equal(esperado.poses[pose].fallo,undefined,pose+' no falla')
    assert.ok(esperado.poses[pose].zona,pose+' tiene zona')
  }
})

test('La puerta de cada aula invita a entrar y no anuncia materias',()=>{
  const esperado=JSON.parse(readFileSync('tests/camino-de-clase/recorrido.esperado.json','utf8'))
  const asignaturas=/Matemáticas|Física|Biología|Filosofía|Lengua/
  for(const [pose,esperadoTexto] of [['dos-90','Entrar en 2.º ESO'],['1-0','Entrar en 4.º de ESO']]){
    assert.equal(esperado.poses[pose].botones.go.texto,esperadoTexto,pose+' etiqueta de avance')
    for(const pin of esperado.poses[pose].pines)
      assert.doesNotMatch(pin.texto,asignaturas,pose+' pin de materia en la puerta: '+pin.texto)
  }
  // «Matemáticas» solo aparece dentro del aula, en su entrada y en su estantería.
  for(const pin of esperado.poses['aula2-90'].pines)
    if(pin.accion==='mates2')assert.equal(pin.texto,'Matemáticas')
  assert.equal(esperado.poses['estante2-90'].botones.go.texto,'Repaso de Matemáticas')
})

test('La estantería de 5.º incluye Ciencias Sociales',()=>{
  const esperado=JSON.parse(readFileSync('tests/camino-de-clase/recorrido.esperado.json','utf8'))
  const pin=esperado.poses['aula5p-90'].pines.find(p=>p.accion==='sociales5p')
  assert.deepEqual(pin,{texto:'Ciencias Sociales',accion:'sociales5p',x:'44%',y:'11%'})
  assert.equal(esperado.poses['estante5p-90'].botones.left.titulo,'Ir a Ciencias Sociales')
  assert.equal(esperado.enlaces['#sociales-5primaria'],'estante5p-90')
})

test('La puerta de 1.º ESO sigue cerrada en el patio',()=>{
  const esperado=JSON.parse(readFileSync('tests/camino-de-clase/recorrido.esperado.json','utf8'))
  assert.equal(esperado.poses['uno-90'].botones.go.texto,'1.º ESO · Aula cerrada')
  assert.equal(esperado.poses['uno-90'].botones.go.activo,false)
})
