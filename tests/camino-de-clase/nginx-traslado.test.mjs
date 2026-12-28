import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const conf=readFileSync(new URL('../../deploy/nginx.conf',import.meta.url),'utf8')

test('Matemáticas redirige de 1.º a 2.º ESO',()=>{
  assert.match(conf,/rewrite \^\/1-eso\/\(\.\*\)\$ \/2-eso\/\$1 permanent;/)
})
