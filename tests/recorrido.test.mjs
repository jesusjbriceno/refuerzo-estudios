import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {dirCentro} from '../scripts/centro.mjs'
import {cargarCentro,planoCentro,aMotor,incrustarPlano} from '../scripts/esquemas.mjs'

const datos=cargarCentro(dirCentro)

test('distribuir incrusta el plano del centro en index.html',()=>{
  const destino=mkdtempSync(join(tmpdir(),'plano-'))
  try{
    execFileSync(process.execPath,['scripts/distribuir.mjs','--salida',destino],{
      cwd:process.cwd(),
      env:{...process.env,PRIVACIDAD_RESPONSABLE:'Demo',PRIVACIDAD_NIF:'X',PRIVACIDAD_DOMICILIO:'X',PRIVACIDAD_EMAIL:'a@example.org'},
      stdio:'pipe'
    })
    const html=readFileSync(join(destino,'index.html'),'utf8')
    const encontrado=html.match(/<script type="application\/json" id="plano">([\s\S]*?)<\/script>/)
    assert.ok(encontrado,'index.html incrusta el plano en #plano')
    assert.ok(!encontrado[1].includes('<'),'el JSON del plano escapa <')
    const plano=JSON.parse(encontrado[1])
    assert.deepEqual(plano.motor,aMotor(datos.navegacion))
    assert.deepEqual(plano.salas,datos.navegacion.salas)
    assert.deepEqual(plano.alias,datos.navegacion.alias)
    assert.deepEqual(plano.pines,datos.interacciones.pines)
    assert.deepEqual(plano.proximas,datos.interacciones.proximas)
    assert.deepEqual(plano,planoCentro(datos))
  }finally{
    rmSync(destino,{recursive:true,force:true})
  }
})

test('incrustarPlano escapa < y exige el bloque del plano',()=>{
  const html='<script type="application/json" id="plano">{}</script>'
  const salida=incrustarPlano(html,{texto:'</script><x>'})
  const contenido=salida.match(/<script type="application\/json" id="plano">([\s\S]*?)<\/script>/)[1]
  assert.ok(contenido.includes('\\u003c/script>'))
  assert.ok(!contenido.includes('<'))
  assert.deepEqual(JSON.parse(contenido),{texto:'</script><x>'})
  assert.throws(()=>incrustarPlano('<html></html>',{}),/plano/)
})

test('El núcleo del recorrido no guarda datos del centro',()=>{
  const fuente=readFileSync('recorrido.js','utf8')
  for(const texto of ["'salida'","'patio'","'uno'","'Puerta del patio'","'Entrar en'",'#pasillo','#aula','aula.entrada','cursoAula','cursoCorto','validarPines'])
    assert.ok(!fuente.includes(texto),'recorrido.js contiene '+texto)
})

test('La estantería con rumbo distinto de 0 se muestra sin fallar',()=>{
  const esperado=JSON.parse(readFileSync('tests/recorrido.esperado.json','utf8'))
  for(const pose of ['3-90','3-180','3-270']){
    assert.ok(esperado.poses[pose],pose+' existe')
    assert.equal(esperado.poses[pose].fallo,undefined,pose+' no falla')
    assert.ok(esperado.poses[pose].zona,pose+' tiene zona')
  }
})
