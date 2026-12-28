const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {join}=require('node:path')

const BANCO=JSON.parse(readFileSync(join(__dirname,'..','..','..','4-eso','lengua','primer-trimestre','banco.json'),'utf8'))

module.exports={
  nombre:'Lengua',
  ruta:'4-eso/lengua/primer-trimestre/index.html',
  actividades:['plumas','carta','taller','hilos'],
  async ir(p,id){
    await p.locator(`.lengua-salas [data-sala="${id}"]`).click()
    await p.waitForFunction(i=>document.querySelector(`.lengua-salas [data-sala="${i}"]`)?.getAttribute('aria-current')==='true',id)
    await p.locator('.lengua-'+id).waitFor({state:'visible'})
  },
  async practicar(p,id){
    await p.locator('.lengua-'+id).waitFor({state:'visible'})
    await p.locator('.apuntes-nota').waitFor({state:'visible'})
  },
  ejercicio:p=>p.locator('.lengua-espacios > div:not([hidden])'),
  async preparar(p,id){
    if(id==='plumas'){
      if((await p.locator('#modo').innerText()).includes('Jugar'))await p.click('#modo')
      await p.locator('.lengua-plumas nav button').nth(1).click()
    }else if(id==='carta'){
      if((await p.locator('#reto').innerText()).includes('Jugar'))await p.click('#reto')
      await p.locator('.lengua-carta nav button').first().click()
    }else if(id==='taller'){
      await p.locator('#banco button').first().click()
    }else if(id==='hilos'){
      const concepto=BANCO.hilos.casos[0][2][1]
      await p.locator('#ejemplos button').first().click()
      await p.locator('#conceptos button').filter({hasText:concepto}).first().click()
    }
  },
  estado:p=>p.evaluate(()=>{
    const panel=document.querySelector('.lengua-espacios > div:not([hidden])')
    const texto=selector=>panel.querySelector(selector)?.textContent??null
    return {
      sala:panel.className,
      contenido:panel.innerText,
      pulsados:[...panel.querySelectorAll('[aria-pressed="true"]')].map(b=>b.textContent.trim()),
      piezas:[...panel.querySelectorAll('#mesa .pieza,#banco .pieza')].map(b=>({texto:b.textContent.trim(),disabled:b.disabled})),
      mensaje:texto('#mensaje'),
      fragmento:texto('article blockquote'),
      aside:texto('aside'),
      hilos:panel.querySelectorAll('#tablero svg path').length,
      conexiones:panel.querySelectorAll('#lista li').length
    }
  }),
  async extra(p){
    assert.ok(await p.locator('.apuntes-nota').isVisible(),'el post-it se ve al entrar')
    const resumen=p.locator('#notebook > summary')
    assert.equal((await resumen.innerText()).trim(),'Apuntes de teoría')
    const caja=await resumen.boundingBox()
    assert.ok(caja&&caja.height>=44,'el resumen de apuntes mide al menos 44 px')
    await resumen.click()
    await p.locator('#notes .apuntes-hoja').waitFor({state:'visible'})
    assert.match(await p.locator('#notes .apuntes-titulo').innerText(),/\S/,'la hoja tiene título en #notes')
    assert.ok(await p.locator('#nota .apuntes-nota').isVisible(),'el post-it sigue visible con la hoja abierta')
    await resumen.click()
    assert.ok(await p.locator('#notes').isHidden(),'la hoja se pliega sin tocar la actividad')
  }
}
