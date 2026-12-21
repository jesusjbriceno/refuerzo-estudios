import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,mkdtempSync,readFileSync,readdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {construirInventario,generarSw} from '../scripts/distribuir.mjs'
import registro from '../comun/materias.js'
import {dirCentro} from '../scripts/centro.mjs'
import {cargarCentro} from '../scripts/esquemas.mjs'

const escapar=texto=>texto.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')

test('construirInventario es puro, estable y cambia la versión si cambia un archivo o la plantilla',()=>{
  const base={
    plantilla:'const INVENTARIO = /*__INVENTARIO__*/null;',
    nucleo:['index.html'],
    materias:{'materia/index.html':['materia/index.html','materia/clase.js']},
    archivos:{'index.html':'inicio','materia/index.html':'página','materia/clase.js':'código'}
  }
  const a=construirInventario(base)
  const b=construirInventario(base)
  assert.deepEqual(a,b)
  assert.deepEqual(a.nucleo,base.nucleo)
  assert.deepEqual(a.materias,base.materias)
  assert.match(a.version,/^[0-9a-f]{12,}$/)
  const otroArchivo=construirInventario({...base,archivos:{...base.archivos,'index.html':'otro inicio'}})
  assert.notEqual(otroArchivo.version,a.version)
  const otraPlantilla=construirInventario({...base,plantilla:'const INVENTARIO = /*__INVENTARIO__*/null;\n'})
  assert.notEqual(otraPlantilla.version,a.version)
  const otraLista=construirInventario({...base,materias:{...base.materias,'materia/index.html':['materia/index.html']}})
  assert.notEqual(otraLista.version,a.version)
})

test('distribuir genera sw.js con inventario completo y nombre estable',()=>{
  const destino=mkdtempSync(join(tmpdir(),'sinconexion-'))
  try{
    execFileSync(process.execPath,['scripts/distribuir.mjs','--salida',destino],{
      cwd:process.cwd(),
      env:{...process.env,PRIVACIDAD_RESPONSABLE:'Demo',PRIVACIDAD_NIF:'X',PRIVACIDAD_DOMICILIO:'X',PRIVACIDAD_EMAIL:'a@example.org'},
      stdio:'pipe'
    })
    assert.deepEqual(readdirSync(destino).filter(nombre=>/^sw\./i.test(nombre)),['sw.js'],'sw.js conserva una URL estable')
    for(const ruta of ['index.html','privacidad/index.html','400.html','404.html','500.html','504.html'])
      assert.equal(existsSync(join(destino,ruta)),false,ruta+' la compila Astro después')
    const sw=readFileSync(join(destino,'sw.js'),'utf8')
    const encontrado=sw.match(/const INVENTARIO = (\{[\s\S]*?\});/)
    assert.ok(encontrado,'sw.js incrusta el inventario')
    const inventario=JSON.parse(encontrado[1])
    assert.match(inventario.version,/^[0-9a-f]{12,}$/)
    const nucleo=new Set(inventario.nucleo)
    for(const ruta of ['index.html','ayuda/index.html','privacidad/index.html','logo.webp','favicon.svg','pasillo-anime.jpg','comun/fuentes/Kalam-Regular.ttf'])
      assert.ok(nucleo.has(ruta),'núcleo: '+ruta)
    assert.ok(existsSync(join(destino,'comun/fuentes/Kalam-Regular.ttf')),'fuente Kalam en el núcleo')
    assert.ok(existsSync(join(destino,'comun/fuentes/OFL.txt')),'licencia de la fuente')
    for(const base of ['instituto.css','movil.css','recorrido.js','motor.js','comun/controles.css','comun/sinconexion.js','comun/documento.css']){
      const ext=base.endsWith('.css')?'.css':'.js'
      const patron=new RegExp('^'+escapar(base.slice(0,-ext.length))+'\\.([0-9a-f]{12})\\'+ext+'$')
      const entrada=inventario.nucleo.find(ruta=>patron.test(ruta))
      assert.ok(entrada,'núcleo con hash: '+base)
      assert.ok(existsSync(join(destino,entrada)),entrada)
    }
    for(const vista of readdirSync('vistas').filter(nombre=>nombre.endsWith('.webp')))
      assert.ok(nucleo.has('vistas/'+vista),'núcleo: vistas/'+vista)
    const {navegacion}=cargarCentro(dirCentro)
    for(const sala of navegacion.salas)
      for(const fondo of new Set(Object.values(sala.fondos)))
        assert.ok(nucleo.has(fondo),'núcleo: '+fondo)
    for(const ruta of inventario.nucleo){
      if(['index.html','ayuda/index.html','privacidad/index.html'].includes(ruta))continue // las genera Astro después de distribuir
      assert.ok(existsSync(join(destino,ruta)),'núcleo existente: '+ruta)
    }
    assert.deepEqual(Object.keys(inventario.materias).sort(),registro.entregas.map(m=>m.href).sort())
    for(const m of registro.entregas){
      const lista=inventario.materias[m.href]
      assert.ok(lista.includes(m.href),m.href+' contiene su página')
      assert.equal(existsSync(join(destino,m.href)),false,m.href+' la compila Astro después')
      assert.ok(!lista.some(ruta=>ruta.endsWith('/Kalam-Regular.ttf')),m.href+' no lleva la fuente')
      for(const recurso of m.recursos){
        const esperado=join(dirname(m.href),recurso).replaceAll('\\','/')
        const ext=/\.(css|js)$/.test(esperado)?esperado.slice(esperado.lastIndexOf('.')):''
        const patron=ext?new RegExp('^'+escapar(esperado.slice(0,-ext.length))+'\\.[0-9a-f]{12}\\'+ext+'$'):null
        const entrada=lista.find(ruta=>ruta===esperado||(patron&&patron.test(ruta)))
        assert.ok(entrada,'recurso declarado en '+m.href+': '+esperado)
        assert.ok(existsSync(join(destino,entrada)),'recurso empaquetado: '+entrada)
      }
    }
  }finally{
    rmSync(destino,{recursive:true,force:true})
  }
})

test('generarSw exige el marcador del inventario en la plantilla',()=>{
  assert.throws(()=>generarSw("self.addEventListener('install',()=>{})",{version:'x',nucleo:[],materias:{}}),/marcador/)
  const sw=generarSw('const INVENTARIO = /*__INVENTARIO__*/null;',{version:'abc',nucleo:['index.html'],materias:{}})
  assert.equal(sw,'const INVENTARIO = {"version":"abc","nucleo":["index.html"],"materias":{}};')
})
