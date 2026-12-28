import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const bank=JSON.parse(readFileSync(new URL('../../4-eso/filosofia/primer-trimestre/banco.json',import.meta.url)))

test('El banco de Filosofía permite variar las cinco partes',()=>{
  for(const [name,count] of Object.entries({test:50,pairs:30,cases:15,dilemmas:8,essays:8})){
    assert.ok(new Set(bank[name].map(row=>row[0])).size>=count)
  }
  for(const [,choices,index,why] of bank.test){
    assert.ok(choices[index] && why && choices.length>=2)
    assert.equal(new Set(choices).size,choices.length)
  }
  assert.equal(new Set(bank.pairs.map(row=>row[1])).size,bank.pairs.length)
})
