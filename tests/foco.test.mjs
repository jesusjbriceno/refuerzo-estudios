import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const leer=ruta=>readFileSync(new URL('../'+ruta,import.meta.url),'utf8')

// Todas las hojas CSS que el catálogo publica para cualquier materia y entrega.
const catalogo=JSON.parse(leer('centros/camino-de-clase/catalogo.json'))
const HOJAS=Object.fromEntries(catalogo.materias.flatMap(m=>m.entregas.flatMap(e=>
  e.recursos.filter(r=>r.endsWith('.css')).map(r=>{
    const ruta=m.curso+'/'+m.id+'/'+e.trimestre+'/'+r
    return [m.nombre+' · '+ruta,ruta]
  }))))

// T12: el núcleo pinta el foco de teclado en todas las materias (S2); cada
// experiencia conserva su identidad, pero ninguna define ni suprime el anillo.
test('El núcleo pinta un foco común en los controles de la experiencia',()=>{
  const css=leer('comun/controles.css')
  const regla=css.match(/\.escenario :focus-visible[^{]*\{[^}]*\}/)
  assert.ok(regla,'la regla común debe llegar a los controles dentro de .escenario')
  assert.match(regla[0],/outline:3px solid var\(--foco\)/,'anillo con el token --foco')
  assert.match(regla[0],/outline-offset:\d+px/,'anillo separado del control')
  assert.match(regla[0],/box-shadow:[^;]*var\(--papel-alto\)/,'halo claro para los fondos oscuros')
  assert.match(css,/\.btn-texto:focus-visible/,'los enlaces de la hoja también')
})

test('Ninguna materia define el foco por su cuenta ni lo suprime sin sustituto',()=>{
  // Un `outline:none` en un contenedor no interactivo (p. ej. main con tabindex="-1")
  // no oculta el anillo de ningún control.
  assert.ok(Object.keys(HOJAS).length>=catalogo.materias.length,'cada materia publica al menos una hoja')
  const interactivo=/(^|[\s,>+~])(button|input|select|summary|textarea|a)([\s.:,[>~+)]|$)|\[tabindex/
  for(const [materia,ruta] of Object.entries(HOJAS)){
    const css=leer(ruta)
    assert.doesNotMatch(css,/:focus/,materia+': el foco lo pinta el núcleo, no su hoja')
    for(const [,selector,cuerpo] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
      if(!/outline:(none|0)(?![a-z-])/.test(cuerpo))continue
      assert.doesNotMatch(selector,interactivo,materia+': '+selector.trim()+' suprime el foco de un control')
    }
  }
})
