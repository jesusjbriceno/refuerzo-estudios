const assert=require('node:assert/strict')

module.exports={
  nombre:'Física',
  ruta:'4-eso/fisica/primer-trimestre/index.html',
  actividades:['orbitas','movimiento','caida','fuerzas','polea','muelle','giro'],
  async ir(p,id){
    await p.locator(`nav [data-reto="${id}"]`).click()
    await p.waitForFunction(i=>document.querySelector(`nav [data-reto="${i}"]`)?.getAttribute('aria-pressed')==='true',id)
  },
  async practicar(p){
    await p.locator('#lab').waitFor({state:'visible'})
    await p.locator('#quiz').waitFor({state:'visible'})
    await p.locator('#controls input').first().waitFor({state:'visible'})
  },
  ejercicio:p=>p.locator('#quiz'),
  async preparar(p){
    await p.evaluate(()=>{
      const input=document.querySelector('#controls input')
      if(!input)return
      const min=+input.min,max=+input.max,step=+input.step
      const target=min+Math.floor((max-min)/(2*step))*step
      input.value=String(target)
      input.dispatchEvent(new Event('input',{bubbles:true}))
    })
    const opciones=p.locator('#choices button')
    if(await opciones.count())await opciones.first().click()
  },
  estado:p=>p.evaluate(()=>({
    controles:[...document.querySelectorAll('#controls input')].map(e=>e.value),
    pulsados:[...document.querySelectorAll('#choices button[aria-pressed="true"]')].map(b=>b.textContent.trim()),
    respuesta:document.querySelector('#answer')?.textContent??'',
    estadisticas:document.querySelector('#stats')?.textContent??'',
    siguiente:document.querySelector('#next')?.hidden??null,
    siguienteTexto:document.querySelector('#next')?.textContent??''
  })),
  async extra(p){
    await p.locator('nav [data-reto="orbitas"]').click()
    assert.equal(await p.locator('#lesson').count(),0,'Física no conserva el cuaderno propio')
    assert.equal(await p.locator('.paper').count(),0,'Física no conserva el papel propio')
    assert.ok(await p.locator('#notebook').evaluate(d=>d.open),'los apuntes se leen antes de practicar')
    assert.ok(await p.locator('#notes .apuntes-hoja').isVisible(),'la hoja está en su sitio en Explorar')
    assert.ok(await p.locator('#nota .apuntes-nota').isVisible(),'el post-it está en Explorar')
    assert.ok(await p.locator('.apuntes-ver').isVisible(),'el post-it ofrece «Ver apuntes»')
  }
}
