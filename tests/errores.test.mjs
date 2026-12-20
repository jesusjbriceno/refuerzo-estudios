import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {generarErrores} from '../scripts/errores.mjs'
import centro from '../centro.json' with {type:'json'}

test('Las páginas de error son genéricas y no dependen de ningún curso',()=>{
  const destino=mkdtempSync(join(tmpdir(),'errores-'))
  try{
    assert.equal(generarErrores(destino),10)
    for(const archivo of readdirSync(destino)){
      const html=readFileSync(join(destino,archivo),'utf8'),codigo=Number(archivo.slice(0,3))
      assert.doesNotMatch(html,/\d\.[ºª]|\bESO\b|Bachillerato|\{\{/,archivo)
      assert.ok(html.includes('<title>'+codigo+' · '),archivo)
      assert.ok(html.includes(' | '+centro.nombre+'</title>'),archivo)
      assert.ok(html.includes('<a href="/#pasillo">← Volver al pasillo</a>'),archivo)
      assert.ok(html.includes(codigo>=429?'<a href="">Reintentar</a>':'<a href="/ayuda/index.html">Ayuda</a>'),archivo)
    }
  }finally{rmSync(destino,{recursive:true,force:true})}
})
