// Cada actividad de 4.º ESO de este centro entra en la prueba de apuntes en el navegador.
import test from 'node:test'
import assert from 'node:assert/strict'

test('todas las actividades de 4.º ESO están en la prueba de apuntes',async()=>{
  const {readdirSync,readFileSync,existsSync}=await import('node:fs')
  const {createRequire}=await import('node:module')
  const cargar=createRequire(import.meta.url)
  const raiz=new URL('../../',import.meta.url)
  const probadas=new Map(readdirSync(new URL('tests/camino-de-clase/apuntes-materias/',raiz)).map(f=>{
    const m=cargar('./apuntes-materias/'+f)
    return [m.ruta,m.actividades]
  }))
  let total=0
  for(const materia of readdirSync(new URL('4-eso/',raiz))){
    const carpeta='4-eso/'+materia+'/primer-trimestre/'
    if(!existsSync(new URL(carpeta+'materia.json',raiz)))continue
    const ids=JSON.parse(readFileSync(new URL(carpeta+'materia.json',raiz),'utf8')).actividades.map(a=>a.id)
    assert.deepEqual([...(probadas.get(carpeta+'index.html')??[])].sort(),[...ids].sort(),carpeta)
    total+=ids.length
  }
  assert.ok(total>=33,'actividades encontradas: '+total)
})
