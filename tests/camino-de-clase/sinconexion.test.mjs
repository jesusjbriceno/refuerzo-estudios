import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {ejecutar,ENV_PRIVACIDAD} from '../compilacion.mjs'

test('El pasillo ilustrado de Camino de Clase va en el núcleo sin conexión',t=>{
  const destino=mkdtempSync(join(tmpdir(),'sinconexion-camino-'))
  t.after(()=>rmSync(destino,{recursive:true,force:true}))
  ejecutar(process.cwd(),['scripts/distribuir.mjs','--salida',destino],ENV_PRIVACIDAD)
  const [,json]=readFileSync(join(destino,'sw.js'),'utf8').match(/const INVENTARIO = (\{[\s\S]*?\});/)
  assert.ok(JSON.parse(json).nucleo.includes('vistas/pasillo-anime.jpg'))
})
