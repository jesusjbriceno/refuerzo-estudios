import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {copiarProyecto,construir,ejecutar,entorno} from './compilacion.mjs'
import {spawnSync} from 'node:child_process'

test('La portada, la privacidad y los errores son páginas de Astro y distribuir no las escribe',()=>{
  for(const ruta of ['src/pages/index.astro','src/pages/privacidad/index.astro','src/pages/[codigo].astro'])
    assert.ok(existsSync(ruta),ruta+' debe existir')
  for(const ruta of ['index.html','privacidad/index.template.html','scripts/error.template.html'])
    assert.equal(existsSync(ruta),false,ruta+' debe retirarse')
  const destino=mkdtempSync(join(tmpdir(),'paginas-'))
  try{
    ejecutar(process.cwd(),['scripts/distribuir.mjs','--salida',destino])
    for(const ruta of ['index.html','privacidad/index.html','400.html','404.html','500.html','504.html'])
      assert.equal(existsSync(join(destino,ruta)),false,ruta+' no lo escribe distribuir')
    assert.ok(existsSync(join(destino,'sw.js')),'distribuir genera sw.js')
  }finally{rmSync(destino,{recursive:true,force:true})}
})

test('Sin datos de privacidad, distribuir sigue y la compilación de Astro falla con el mensaje',()=>{
  const tmp=copiarProyecto()
  try{
    ejecutar(tmp,['scripts/distribuir.mjs','--salida','.compilado'])
    const r=spawnSync(process.execPath,['node_modules/astro/bin/astro.mjs','build'],{cwd:tmp,env:entorno(),encoding:'utf8'})
    assert.notEqual(r.status,0,'astro build debe fallar')
    assert.match(r.stderr+r.stdout,/Faltan datos de privacidad \(PRIVACIDAD_RESPONSABLE, PRIVACIDAD_NIF, PRIVACIDAD_DOMICILIO, PRIVACIDAD_EMAIL\)\. Copia \.env\.example a \.env\.prod y rellénalo, o pásalos como variables de entorno/)
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
