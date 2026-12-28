// Lengua de 5.º de Primaria: datos de los talleres, apuntes y repaso.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const base=new URL('../../5-primaria/lengua/primer-trimestre/',import.meta.url)
const leer=f=>readFileSync(new URL(f,base),'utf8')
const guiones=[...leer('cuerpo.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
const ids=JSON.parse(leer('materia.json')).actividades.map(a=>a.id)

const contexto=vm.createContext({Image:class{},Materia:{}})
vm.runInContext(guiones.map(leer).join('\n;')+
  '\n;globalThis.datos={Len5Libros,Len5Guias,Len5Talleres,Len5Pueblo,Len5Bosque,Len5Gestos,Len5Apuntes,Len5Hoja,Len5Glosario}',contexto)
const {Len5Libros,Len5Guias,Len5Talleres,Len5Pueblo,Len5Bosque,Len5Gestos,Len5Apuntes,Len5Hoja,Len5Glosario}=contexto.datos
const talleres=[...Len5Talleres,...Len5Pueblo,...Len5Bosque]
const conRetos=talleres.filter(t=>t.retos)
const iguales=(a,b,m)=>assert.equal(JSON.stringify(a),JSON.stringify(b),m)

function reto([titulo,pregunta,opciones,clave,pista,razon],lugar){
  for(const texto of [titulo,pregunta,pista,razon])assert.ok(texto?.trim(),lugar)
  assert.equal(opciones.length,3,lugar)
  assert.equal(new Set(opciones).size,3,lugar+' repite opciones')
  assert.ok(Number.isInteger(clave)&&clave>=0&&clave<3,lugar+' clave')
}

test('Las lecturas y los talleres cubren los 21 identificadores del manifiesto',()=>{
  iguales([...Len5Libros.map(l=>l.id),...talleres.map(t=>t.id)].sort(),[...ids].sort())
  assert.equal(new Set(ids).size,21)
})

test('Todos los retos tienen tres opciones distintas, clave válida, pista y razón',()=>{
  assert.equal(conRetos.length,14)
  for(const t of conRetos)t.retos.forEach((r,i)=>reto(r,t.id+' '+i))
  Len5Gestos.forEach(([titulo,situacion,...resto],i)=>reto([titulo+situacion,...resto],'gesto '+i))
  for(const l of Len5Libros){
    for(const r of [...l.retos,Len5Guias[l.id].prueba])reto([l.titulo,...r],l.id)
    assert.ok(Len5Guias[l.id].idea.includes(Len5Guias[l.id].detalle),l.id+' detalle')
  }
})

test('Cada actividad tiene su hoja de apuntes completa',()=>{
  iguales(Object.keys(Len5Apuntes),ids)
  for(const id of ids){
    const a=Len5Apuntes[id],t=conRetos.find(t=>t.id===id)
    for(const campo of ['regla','ojo','ahora'])assert.ok(a[campo]?.trim(),id+' '+campo)
    assert.ok((a.idea??t?.teoria)?.trim(),id+' idea')
    assert.ok(a.ejemplo?.length||t?.ejemplo?.trim(),id+' ejemplo')
    assert.ok(a.tabla.length>=3&&a.tabla.every(f=>f.length===a.tabla[0].length),id+' tabla')
    const hoja=Len5Hoja(id,t)
    assert.doesNotMatch(hoja,/undefined/,id)
    // Las actividades buscan sus propios h2, h3 y regiones de estado: la hoja no los usa.
    assert.doesNotMatch(hoja,/<h[123]|role=|<textarea|<button/,id)
  }
})

test('Los ejemplos resueltos no adelantan la respuesta de ningún reto',()=>{
  const normal=s=>s.toLowerCase().replace(/[-«»¡!¿?.,]/g,'')
  for(const t of conRetos){
    const palabras=new Set(normal(t.ejemplo).split(/\s+/))
    for(const [titulo,,opciones,clave] of t.retos){
      const respuesta=normal(opciones[clave])
      if(respuesta.length>3&&!respuesta.includes(' '))
        assert.ok(!palabras.has(respuesta),t.id+' · '+titulo+': el ejemplo contiene «'+respuesta+'»')
    }
  }
})

test('El repaso y el diccionario dependen de este orden de talleres',()=>{
  iguales(Len5Talleres.map(t=>t.id),['predicciones','palabras-gemelas','enunciados','interjecciones','silaba-tonica','comic','radio'])
  iguales(Len5Pueblo.map(t=>t.id),['comunicacion','diario','verbos','formacion-palabras','acentuacion','cuento-novela'])
  iguales(Len5Bosque.map(t=>t.id),['instrucciones','formas-verbales','formacion-verbos','encuentros-vocalicos','leyendas'])
  assert.equal(Len5Bosque[2].retos[7][0],'Familias','el repaso toma este reto para Familias léxicas')
  const unidades=[Len5Talleres,Len5Pueblo,Len5Bosque],terminos=Len5Glosario.map(x=>x[0])
  assert.equal(terminos.length,36)
  for(const [termino,,,u,j,ver] of Len5Glosario){
    assert.ok(unidades[u][j],termino+' abre un taller que no existe')
    assert.ok(terminos.includes(ver),termino+' remite a «'+ver+'»')
  }
})

test('La experiencia no usa red ni almacenamiento propio',()=>{
  for(const f of guiones)
    assert.doesNotMatch(leer(f),/localStorage|sessionStorage|\bfetch\(|XMLHttpRequest|https?:\/\/|sendBeacon/,f)
})
