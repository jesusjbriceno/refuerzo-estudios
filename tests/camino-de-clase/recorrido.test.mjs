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
  const fuente=readFileSync('recorrido.js','utf8')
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
