import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const conf=readFileSync(new URL('../deploy/nginx.conf',import.meta.url),'utf8')

// `return` copia la captura ya decodificada: un %0D del visitante acabaría como
// salto de línea en la cabecera Location. `rewrite` la vuelve a escapar.
test('La redirección de 1.º a 2.º ESO no copia capturas sin escapar',()=>{
  assert.doesNotMatch(conf,/return\s+30[1278]\s+[^;]*\$\d/)
  assert.match(conf,/rewrite \^\/1-eso\/\(\.\*\)\$ \/2-eso\/\$1 permanent;/)
})
