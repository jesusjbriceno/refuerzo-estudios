// Pruebas de Node portadas del paquete de Matemáticas de 5.º de Primaria · Integración.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
const entrega=new URL('../../5-primaria/matematicas/primer-trimestre/',import.meta.url)
const leer=n=>readFileSync(new URL(n,entrega),'utf8')
const cuerpo=leer('cuerpo.html'),cabecera=leer('cabecera.html')
globalThis.Materia={iniciar:null}
for(const [,nombre] of cuerpo.matchAll(/src="(.*?\.js)"/g))await import(new URL(nombre,entrega))
test('Contrato de la ruta integrada',()=>{
 assert.deepEqual(Mat5Mapa.destinos.map(x=>x.id),[...Object.keys(Mat5Misiones.misiones),'barco'])
 assert.equal(Mat5Mapa.destinos.flatMap(d=>d.talleres).length,41)
 for(const x of [Mat5Reino,Mat5Mina,Mat5Volcan,Mat5Isla,Mat5Ciudad,Mat5Puerto,Mat5Barco,Mat5Archipielago])assert.equal(typeof x.montar,'function')
 assert.equal(typeof Materia.iniciar,'function')
})
test('Soluciones de las seis misiones',()=>{
 const soluciones=[[43705012,7*1e5,Math.round(43.705012)*1e6,4449],[24*368,24*368-192,8640/120,(72-3*4)/2],[4**2,4**3,10**3,1000-64*10],[23,Mat5Divisibilidad.parejas(24).length,180,180+9],[8*3,2*(8+3)-2,44*2,Math.floor((100-88)/5)],[2.5,8.45,9.1,0.9]]
 Object.values(Mat5Misiones.misiones).forEach(([titulo,meta,pasos,final],i)=>{
  assert.ok(titulo&&meta&&final);assert.equal(pasos.length,4)
  pasos.forEach(([q,v,h,s],k)=>{assert.ok(q&&h&&s&&Mat5Travesia.acierto(String(soluciones[i][k]),v));assert.ok(!Mat5Travesia.acierto('',v))})
 })
})
test('Recursos locales, WebP y UTF-8',()=>{
 const archivos=readdirSync(entrega)
 for(const [,n] of (cuerpo+cabecera).matchAll(/(?:src|href)="([^"]+)"/g))assert.ok(archivos.includes(n),n)
 for(const n of archivos.filter(n=>/\.(css|js|html)$/.test(n))){
  const s=leer(n)
  assert.ok(!s.includes('\uFFFD'),n)
  for(const [,img] of s.matchAll(/url\(([^)]+\.webp)\)/g))assert.ok(archivos.includes(img),n+' → '+img)
 }
 for(const n of archivos.filter(n=>n.endsWith('.webp')))assert.equal(readFileSync(new URL(n,entrega)).toString('ascii',8,12),'WEBP')
 // El paquete publicado no incluye las páginas de demostración, documentación ni pruebas.
 for(const n of archivos)
  assert.ok(!/(^demo\.|^prueba\.|\.md$|\.test\.mjs$)/.test(n),'sobra '+n)
})
test('Los huecos no usan «□», que parece un carácter sin cargar',()=>{
 for(const n of readdirSync(entrega).filter(x=>x.endsWith('.js')))assert.doesNotMatch(leer(n),/□/,n)
})
