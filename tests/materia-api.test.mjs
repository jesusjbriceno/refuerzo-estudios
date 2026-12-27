import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {cargarMateria} from '../scripts/esquemas.mjs'
import {cuerpoMateria} from '../scripts/plantilla.mjs'
import materia from '../comun/materia.js'
import progresoComun from '../comun/progreso.js'

const {claveEstado,crearEstado,iniciarExperiencia}=materia

function memoria(inicial={}){
  const datos=new Map(Object.entries(inicial))
  return {
    datos,
    getItem:clave=>datos.get(clave),
    setItem:(clave,valor)=>datos.set(clave,valor),
    removeItem:clave=>datos.delete(clave)
  }
}

test('cargarMateria rechaza plantillas de actividad que no están en materia.json',()=>{
  const tmp=mkdtempSync(join(tmpdir(),'materia-plantilla-'))
  try{
    writeFileSync(join(tmp,'materia.json'),JSON.stringify({
      actividades:[{id:'uno',titulo:'Uno',tipo:'Taller'}]
    }))
    writeFileSync(join(tmp,'cuerpo.html'),
      '<template data-actividad="uno"><p>Uno</p></template>\n<script src="x.js"></script>')
    assert.doesNotThrow(()=>cargarMateria(tmp))
    writeFileSync(join(tmp,'cuerpo.html'),
      '<template data-actividad="desconocida"><p>X</p></template>\n<script src="x.js"></script>')
    assert.throws(()=>cargarMateria(tmp),
      /Plantilla de actividad sin actividad en materia\.json.*desconocida/)
    writeFileSync(join(tmp,'cuerpo.html'),
      '<template data-escenario><div></div></template>\n<template data-escenario><div></div></template>\n<script src="x.js"></script>')
    assert.throws(()=>cargarMateria(tmp),/solo puede declarar un <template data-escenario>/)
  }finally{rmSync(tmp,{recursive:true,force:true})}
})

test('La entrega de prueba con plantillas valida y se envuelve sin escena-materia',()=>{
  const dir='tests/fixtures/materia-api'
  const manifiesto=cargarMateria(dir)
  assert.deepEqual(manifiesto.actividades.map(a=>a.id),['uno','dos'])
  const m={
    href:'4-eso/materia-api/primer-trimestre/index.html',
    curso:'4-eso',
    cursoNombre:'4.º de ESO',
    id:'materia-api',
    nombre:'Materia API',
    periodo:'Primer trimestre',
    hash:'materia-api'
  }
  const cuerpo=readFileSync(join(dir,'cuerpo.html'),'utf8')
  const html=cuerpoMateria(m,cuerpo,{materia:manifiesto,datos:''})
  assert.match(html,/<div class="escenario">\s*<\/div>/)
  assert.ok(html.includes('<template data-escenario>'))
  assert.ok(html.includes('<template data-actividad="uno">'))
  assert.ok(html.includes('<script type="application/json" id="materia">'))
  assert.ok(html.includes('<script src="experiencia.js"></script>'))
  assert.ok(html.includes('id="anuncios-materia"'))
  assert.throws(()=>cuerpoMateria(m,cuerpo.replace('</template>','</template><p>fuera</p>'),
    {materia:manifiesto,datos:''}),/escena-materia/)
})

test('El estado de la materia usa sessionStorage con clave por entrega y límite de 4 KB',()=>{
  assert.equal(claveEstado({curso:'4-eso',id:'materia-api',trimestre:'primer-trimestre'}),
    'caminodeclase:4-eso:materia-api:primer-trimestre:estado')
  assert.throws(()=>claveEstado({}),/Entrega sin identificar/)
  const store=memoria({k:'{"a":1}'})
  const estado=crearEstado(store,'k')
  assert.deepEqual(estado.leer(),{a:1})
  store.setItem('k','{')
  assert.equal(estado.leer(),null)
  const avisos=[]
  const vacio=memoria()
  const otro=crearEstado(vacio,'k',4096,texto=>avisos.push(texto))
  assert.equal(otro.guardar({texto:'x'.repeat(5000)}),false)
  assert.equal(vacio.getItem('k'),undefined)
  assert.equal(avisos.length,1)
  assert.match(avisos[0],/4 KB/)
  assert.equal(otro.guardar({vista:'dos'}),true)
  assert.deepEqual(otro.leer(),{vista:'dos'})
  const roto=crearEstado({
    getItem(){throw Error('bloqueado')},
    setItem(){throw Error('bloqueado')}
  },'k',4096,()=>{})
  assert.equal(roto.leer(),null)
  assert.equal(roto.guardar({a:1}),false)
})

test('contexto.aprobadas lista las actividades superadas en orden y sigue al cuaderno',()=>{
  const {Retos,Progreso}=progresoComun
  const manifiesto={textContent:JSON.stringify({actividades:['uno','dos','tres'].map(id=>({id,titulo:id,tipo:'Taller'}))})}
  const documento={
    querySelector:selector=>selector==='.escenario'?{replaceChildren(){}}:null,
    getElementById:id=>id==='materia'?manifiesto:null
  }
  let contexto,avisar,progreso
  iniciarExperiencia({
    documento,Retos,Progreso,almacen:memoria(),avisar(){},
    entrega:{curso:'4-eso',id:'materia-api',trimestre:'primer-trimestre'},
    Materia:{iniciar(_,c){contexto=c}},
    cuaderno(p,abrir){progreso=p;avisar=abrir;return Object.assign(()=>{},{activar(){}})}
  })
  assert.deepEqual(contexto.aprobadas(),[])
  contexto.marcarAprobada('tres')
  contexto.marcarAprobada('uno')
  contexto.marcarAprobada('dos',false)
  assert.deepEqual(contexto.aprobadas(),['uno','tres'])
  contexto.aprobadas().push('dos')
  assert.deepEqual(contexto.aprobadas(),['uno','tres'],'la lista es una copia')
  let alAvisar
  contexto.alCambiarProgreso(()=>{alAvisar=contexto.aprobadas()})
  progreso.retos.cargar({})
  avisar(0)
  assert.deepEqual(alAvisar,[],'al avisar ya refleja el borrado')
})
