const assert=require('node:assert/strict')

const ids=['mileto','comte','redes','consejo','m','n','f','d']
const mesas={m:0,n:1,f:2}

function solapan(a,b){
  return a&&b&&a.x<b.x+b.width-1&&a.x+a.width>b.x+1&&a.y<b.y+b.height-1&&a.y+a.height>b.y+1
}

module.exports={
  nombre:'Filosofía',
  ruta:'4-eso/filosofia/primer-trimestre/index.html',
  actividades:ids,
  async ir(p,id){
    if(Object.hasOwn(mesas,id)||id==='d'){
      await p.evaluate(()=>{location.hash='inicio'})
      await p.waitForSelector('.timeline')
      await p.evaluate(()=>{location.hash='cafe'})
      await p.waitForSelector('.grid button')
      if(id==='d')await p.locator('.escena-materia main > button.gold').click()
      else await p.locator('.grid button').nth(mesas[id]).click()
    }else{
      await p.evaluate(id=>{location.hash='#'+id},id)
    }
    await p.waitForSelector('.ficha-teoria[data-apuntes="'+id+'"]')
  },
  async practicar(p,id){
    await p.locator('.ficha-teoria[data-apuntes="'+id+'"] .apuntes-nota').waitFor({state:'visible'})
  },
  ejercicio:p=>p.locator('.escena-materia main > article'),
  async preparar(p){
    const antes=await p.locator('.escena-materia main > article').innerText()
    await p.locator('.escena-materia main > article button').first().click()
    await p.waitForFunction(prev=>document.querySelector('.escena-materia main > article')?.innerText!==prev,antes)
  },
  estado:p=>p.evaluate(()=>{
    const articulo=document.querySelector('.escena-materia main > article')
    return {
      titulo:document.querySelector('#notes .apuntes-titulo')?.textContent??'',
      articulo:articulo?.innerText??'',
      botones:[...document.querySelectorAll('.escena-materia main > article button')].map(b=>({
        texto:b.textContent.trim(),disabled:b.disabled,clase:b.className
      })),
      feedback:articulo?.querySelector('[role="status"]')?.textContent??'',
      nota:document.querySelector('#nota .apuntes-nota-texto')?.textContent??''
    }
  }),
  async extra(p){
    const vp=p.viewportSize()
    const contenido=await p.evaluate(()=>{
      const paginas=window.CdcApuntesFilosofia?.paginas
      return paginas?Object.fromEntries(Object.entries(paginas).map(([id,page])=>[id,{
        titulo:page.titulo,rotulo:page.rotuloEjemplo,dibujo:page.dibujo,
        pasos:page.pasos?.length??0,nota:page.nota,ejemplo:page.ejemplo,regla:page.regla
      }])):null
    })
    assert.ok(contenido,'Filosofía expone sus páginas de apuntes')
    assert.deepEqual(Object.keys(contenido),ids)
    for(const id of ids){
      const page=contenido[id]
      assert.equal(page.rotulo,'Argumento analizado',id+' usa «Argumento analizado»')
      assert.ok(page.pasos>=3,id+' tiene pasos para analizar el argumento')
      assert.ok(page.regla&&page.ejemplo&&page.nota,id+' tiene regla, ejemplo y post-it')
      assert.match(page.dibujo,/role="img"|aria-label=|<caption/i,id+' dibujo con texto alternativo')
    }
    const enlace=p.locator('.dock a[href="#examen"]')
    await enlace.waitFor({state:'visible'})
    const caja=await enlace.boundingBox()
    assert.ok(caja&&caja.width>=44&&caja.height>=44,'«Practicar examen» tiene 44 px')
    if(vp.width<=480){
      const pestana=await p.locator('.pestana-cuaderno').boundingBox()
      assert.ok(pestana,'la pestaña Cuaderno está visible')
      assert.ok(!solapan(caja,pestana),'la pestaña Cuaderno no tapa «Practicar examen»')
      assert.ok(caja.y>=0&&caja.y+caja.height<=vp.height+0.5,'«Practicar examen» se ve al abrir en vertical')
    }
  }
}
