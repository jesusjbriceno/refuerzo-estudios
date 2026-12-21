import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync,readdirSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {centro} from '../scripts/centro.mjs'
import {copiarProyecto,construir} from './compilacion.mjs'

const CODIGOS=['400','403','404','405','410','429','500','502','503','504']

test('Las páginas de error de Astro son genéricas y no dependen de ningún curso',()=>{
  assert.ok(existsSync('src/pages/[codigo].astro'),'ruta dinámica de errores en Astro')
  assert.equal(existsSync('scripts/error.template.html'),false,'plantilla de errores retirada')
  const tmp=copiarProyecto()
  try{
    construir(tmp)
    const destino=join(tmp,'dist')
    assert.deepEqual(readdirSync(destino).filter(nombre=>/^\d{3}\.html$/.test(nombre)).sort(),CODIGOS.map(codigo=>codigo+'.html').sort())
    for(const codigo of CODIGOS){
      const archivo=codigo+'.html'
      const html=readFileSync(join(destino,archivo),'utf8'),numero=Number(codigo)
      assert.doesNotMatch(html,/\d\.[ºª]|\bESO\b|Bachillerato|\{\{/,archivo)
      assert.ok(html.includes('<title>'+numero+' · '),archivo)
      assert.ok(html.includes(' | '+centro.nombre+'</title>'),archivo)
      assert.ok(html.includes('<a href="/#pasillo">← Volver al pasillo</a>'),archivo)
      assert.ok(html.includes(numero>=429?'<a href="">Reintentar</a>':'<a href="/ayuda/index.html">Ayuda</a>'),archivo)
      assert.match(html,/href="\/comun\/controles\.[0-9a-f]{12}\.css"/,archivo+' CSS con hash absoluto')
      assert.ok(html.includes('<footer class="pie-sitio">'),archivo+' pie')
    }
  }finally{rmSync(tmp,{recursive:true,force:true})}
})
