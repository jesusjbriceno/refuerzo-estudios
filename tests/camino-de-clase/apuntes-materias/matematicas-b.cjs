const assert=require('node:assert/strict')

module.exports={
  nombre:'Matemáticas B',
  ruta:'4-eso/matematicas-b/primer-trimestre/index.html',
  actividades:['ruffini','potencias','fracciones','ecuaciones','logaritmos','interes'],
  async ir(p,id){
    await p.locator(`nav [data-reto="${id}"]`).click()
    await p.waitForFunction(i=>document.querySelector(`nav [data-reto="${i}"]`)?.getAttribute('aria-pressed')==='true',id)
  },
  async practicar(p){
    if(await p.locator('#work').isHidden())await p.click('#train')
    await p.locator('#work').waitFor({state:'visible'})
  },
  ejercicio:p=>p.locator('#work article'),
  async preparar(p,id){
    if(id==='fracciones'){
      await p.click('#actions button')
      await p.locator('#game button').first().click()
    }else if(id==='ecuaciones'){
      await p.locator('#actions button:has-text("solo")').click()
    }else await p.fill('#answer','7')
  },
  estado:p=>p.evaluate(()=>({
    valor:document.querySelector('#answer')?.value??null,
    pulsados:[...document.querySelectorAll('#game [aria-pressed="true"]')].map(b=>b.textContent.trim()),
    resultado:document.querySelector('#result')?.textContent??'',
    balanza:document.querySelector('.beam')?.style.transform??null
  })),
  async extra(p){
    await p.locator('nav [data-reto="ruffini"]').click()
    assert.ok(await p.locator('#notebook').evaluate(d=>d.open),'el cuaderno se lee en Explorar')
    assert.ok(await p.locator('#notes .apuntes-hoja').isVisible(),'la hoja está en su sitio en Explorar')
    assert.ok(await p.locator('#nota .apuntes-nota').isVisible(),'el post-it está en Explorar')
    await p.click('#final')
    await p.locator('#work').waitFor({state:'visible'})
    assert.ok(await p.locator('.apuntes-ver').isVisible(),'Desafío final ofrece «Ver apuntes»')
    assert.ok(await p.locator('#help').isVisible(),'Desafío final conserva la ayuda actual')
  }
}
