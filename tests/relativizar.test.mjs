import test from 'node:test'
import assert from 'node:assert/strict'
import {relativizar} from '../scripts/relativizar.mjs'

test('relativizar convierte /_astro/ según la profundidad del archivo',()=>{
  const html='<link rel="stylesheet" href="/_astro/a.123.css"><script src="/_astro/b.js"></script>'
  assert.equal(relativizar(html,'index.html'),'<link rel="stylesheet" href="./_astro/a.123.css"><script src="./_astro/b.js"></script>')
  assert.equal(relativizar(html,'ayuda/index.html'),'<link rel="stylesheet" href="../_astro/a.123.css"><script src="../_astro/b.js"></script>')
  assert.equal(relativizar(html,'a/b/c/index.html'),'<link rel="stylesheet" href="../../../_astro/a.123.css"><script src="../../../_astro/b.js"></script>')
})

test('relativizar reescribe url() de CSS relativo a la hoja',()=>{
  const css='@font-face{src:url(/_astro/fuente.woff2)}.x{background:url("/_astro/fondo.webp")}'
  assert.equal(relativizar(css,'_astro/hoja.css'),'@font-face{src:url(../_astro/fuente.woff2)}.x{background:url("../_astro/fondo.webp")}')
})

test('relativizar no toca las páginas de error ni los enlaces externos',()=>{
  const error='<link rel="stylesheet" href="/_astro/x.css"><a href="/ayuda/index.html">Ayuda</a>'
  assert.equal(relativizar(error,'404.html'),error)
  const html='<a href="/ayuda/index.html">Ayuda</a><a href="https://example.org/_astro/x.css">x</a><img src="https://cdn.example/x.png">'
  assert.equal(relativizar(html,'ayuda/index.html'),html)
})

test('relativizar falla si queda una URL /_astro/ absoluta en HTML',()=>{
  assert.throws(()=>relativizar('<img src=/_astro/x.webp>','ayuda/index.html'),/_astro/)
})

test('relativizar reescribe todos los elementos de srcset',()=>{
  const html='<img src="/_astro/a.webp" srcset="/_astro/a.webp 1x, /_astro/b.webp 2x">'
  assert.equal(relativizar(html,'4-eso/fisica/primer-trimestre/index.html'),
    '<img src="../../../_astro/a.webp" srcset="../../../_astro/a.webp 1x, ../../../_astro/b.webp 2x">')
})

test('relativizar acepta rutas de Windows',()=>{
  assert.equal(relativizar('.x{background:url(/_astro/f.webp)}','_astro\\hoja.css'),'.x{background:url(../_astro/f.webp)}')
  assert.equal(relativizar('<link href="/_astro/x.css">','ayuda\\index.html'),'<link href="../_astro/x.css">')
})

test('relativizar falla si queda cualquier /_astro/ absoluto en HTML',()=>{
  assert.throws(()=>relativizar('<source srcset=" /_astro/x.webp">','index.html'),/_astro/)
})
