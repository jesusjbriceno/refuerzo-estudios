import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {basename,dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'

const raiz=dirname(dirname(fileURLToPath(import.meta.url)))
const ejecutar=(cambio={})=>{
  const env={...process.env,...cambio}
  if(cambio.CENTRO===undefined)delete env.CENTRO
  return spawnSync(process.execPath,['--input-type=module','-e',
    "const {idCentro,dirCentro,centro}=await import('./scripts/centro.mjs'); console.log(JSON.stringify({idCentro,dirCentro,centro}))"
  ],{cwd:raiz,encoding:'utf8',env})
}

test('Sin CENTRO se carga la identidad de camino-de-clase',()=>{
  const r=ejecutar()
  assert.equal(r.status,0,r.stderr)
  const datos=JSON.parse(r.stdout)
  assert.equal(datos.idCentro,'camino-de-clase')
  assert.equal(basename(datos.dirCentro),'camino-de-clase')
  assert.equal(basename(dirname(datos.dirCentro)),'centros')
  assert.equal(datos.centro.nombre,'Camino de Clase')
  assert.equal(datos.centro.url,'https://caminodeclase.es/')
  assert.ok(existsSync(join(datos.dirCentro,'centro.json')))
})

test('Un centro inexistente falla nombrando la ruta esperada',()=>{
  const r=ejecutar({CENTRO:'no-existe'})
  assert.notEqual(r.status,0)
  assert.match(r.stderr,/centros\/no-existe\/centro\.json/)
})

test('Un identificador de centro inválido se rechaza',()=>{
  const r=ejecutar({CENTRO:'../x'})
  assert.notEqual(r.status,0)
  assert.match(r.stderr,/no es un identificador válido|Identificador de centro inválido/i)
})

test('La raíz ya no guarda centro.json',()=>{
  assert.equal(existsSync(join(raiz,'centro.json')),false)
})
