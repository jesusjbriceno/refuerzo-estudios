import {catalogo} from '../scripts/catalogo.mjs'
import plan from './plan.ejemplo.json' with {type:'json'}
import assert from 'node:assert/strict'
const resultado = catalogo(plan,new Set(['base','ampliacion']))
assert.deepEqual(resultado.temas,['base','ampliacion'])
assert.deepEqual(resultado.periodos.get('octubre'),['base','ampliacion'])
assert.deepEqual(resultado.periodos.get('repaso'),['base'])
assert.throws(()=>catalogo(plan,new Set()),/Falta el tema/)
