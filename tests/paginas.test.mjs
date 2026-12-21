import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {copiarProyecto,construir,ejecutar,entorno,ENV_PRIVACIDAD} from './compilacion.mjs'
import {spawnSync} from 'node:child_process'

test('La portada, la privacidad y los errores son páginas de Astro y distribuir no las escribe',()=>{
  for(const ruta of ['src/pages/index.astro','src/pages/privacidad/index.astro','src/pages/[codigo].astro'])
    assert.ok(existsSync(ruta),ruta+' debe existir')
  for(const ruta of ['index.html','privacidad/index.template.html','scripts/error.template.html'])
    assert.equal(existsSync(ruta),false,ruta+' debe retirarse')
  const destino=mkdtempSync(join(tmpdir(),'paginas-'))
  try{
    ejecutar(process.cwd(),['scripts/distribuir.mjs','--salida',destino],ENV_PRIVACIDAD)
    for(const ruta of ['index.html','privacidad/index.html','400.html','404.html','500.html','504.html'])
      assert.equal(existsSync(join(destino,ruta)),false,ruta+' no lo escribe distribuir')
    assert.ok(existsSync(join(destino,'sw.js')),'distribuir genera sw.js')
  }finally{rmSync(destino,{recursive:true,force:true})}
})

test('Sin datos de privacidad, distribuir falla antes de Astro con el mensaje',()=>{
  const tmp=copiarProyecto()
  try{
    const r=spawnSync(process.execPath,['scripts/distribuir.mjs','--salida','.compilado'],{cwd:tmp,env:entorno(),encoding:'utf8'})
    assert.notEqual(r.status,0,'distribuir debe fallar')
    assert.equal(existsSync(join(tmp,'.compilado','sw.js')),false,'no deja una distribución a medias')
    assert.match(r.stderr+r.stdout,/Faltan datos de privacidad \(PRIVACIDAD_RESPONSABLE, PRIVACIDAD_NIF, PRIVACIDAD_DOMICILIO, PRIVACIDAD_EMAIL\)\. Copia \.env\.example a \.env\.prod y rellénalo, o pásalos como variables de entorno/)
  }finally{rmSync(tmp,{recursive:true,force:true})}
})

test('Cambiar solo los datos de privacidad cambia la versión de sw.js',async()=>{
  const {readFileSync}=await import('node:fs')
  const tmp=copiarProyecto()
  try{
    const sw=email=>{
      rmSync(join(tmp,'.compilado'),{recursive:true,force:true})
      ejecutar(tmp,['scripts/distribuir.mjs','--salida','.compilado'],{...ENV_PRIVACIDAD,PRIVACIDAD_EMAIL:email})
      return readFileSync(join(tmp,'.compilado','sw.js'),'utf8')
    }
    assert.notEqual(sw('uno@example.org'),sw('otro@example.org'))
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
