const assert=require('node:assert/strict')

module.exports={
  nombre:'Biología',
  ruta:'4-eso/biologia/primer-trimestre/index.html',
  actividades:['celula','cariotipo','division','herencia','adn','proteinas','mutaciones','biotecnologia'],
  async ir(p,id){
    await p.locator(`nav [data-reto="${id}"]`).click()
    await p.waitForFunction(i=>document.querySelector(`nav [data-reto="${i}"]`)?.getAttribute('aria-pressed')==='true',id)
  },
  async practicar(p){
    await p.locator('#lab').waitFor({state:'visible'})
    await p.locator('#answers button').first().waitFor({state:'visible'})
  },
  ejercicio:p=>p.locator('main > aside'),
  async preparar(p){
    const slider=p.locator('#controls input[type="range"]')
    if(await slider.count()){
      await slider.evaluate(el=>{el.value=1200;el.dispatchEvent(new Event('input',{bubbles:true}))})
    }else{
      const controles=p.locator('#controls button')
      if(await controles.count()>1)await controles.nth(1).click()
    }
    await p.locator('#answers button').first().click()
  },
  estado:p=>p.evaluate(()=>({
    control:[...document.querySelectorAll('#controls button')].findIndex(b=>b.getAttribute('aria-pressed')==='true'),
    deslizador:document.querySelector('#controls input')?.value??null,
    leyenda:document.querySelector('#caption')?.textContent??'',
    respuesta:document.querySelector('#feedback')?.textContent??'',
    siguiente:document.querySelector('#next')?.hidden??null,
    activa:document.querySelector('nav button[aria-pressed="true"]')?.dataset.reto??null
  })),
  async extra(p){
    await p.locator('#notes .apuntes-hoja').waitFor({state:'visible'})
    assert.ok(await p.locator('#nota .apuntes-nota').isVisible(),'el post-it está en la página')
  }
}
