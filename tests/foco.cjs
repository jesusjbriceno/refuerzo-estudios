// T12: el foco común de teclado se ve en un control real de cada materia.
// Uso: CHROME_PATH=… node tests/foco.cjs [--dist]
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {entregas}=require('../comun/materias.js')

const FOCO='rgb(7, 86, 98)'        // --foco #075662
const HALO='rgb(255, 248, 230)'    // --papel-alto #fff8e6

async function run(){
  const base=process.argv.includes('--dist')?'dist':'.'
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    for(const m of entregas){
      const p=await browser.newPage({viewport:{width:1280,height:800}})
      await p.goto(pathToFileURL(`${base}/${m.href}`).href)
      // Tab real: el anillo solo se pinta con :focus-visible (teclado).
      let enfocado=null
      for(let i=0;i<20&&!enfocado;i++){
        await p.keyboard.press('Tab')
        enfocado=await p.evaluate(()=>{
          const e=document.activeElement
          if(!e||!e.closest('.escenario'))return null
          if(!/^(BUTTON|A|SELECT|INPUT|SUMMARY)$/.test(e.tagName))return null
          const c=getComputedStyle(e)
          return {etiqueta:(e.getAttribute('aria-label')||e.innerText||e.tagName).trim().slice(0,60),
            estilo:c.outlineStyle,grosor:parseFloat(c.outlineWidth),color:c.outlineColor,halo:c.boxShadow}
        })
      }
      assert.ok(enfocado,m.nombre+': Tab no alcanza un control de la experiencia')
      assert.ok(enfocado.grosor>=2,m.nombre+': anillo de '+enfocado.grosor+'px')
      assert.equal(enfocado.estilo,'solid',m.nombre+': estilo del anillo')
      assert.equal(enfocado.color,FOCO,m.nombre+': color del anillo (--foco)')
      assert.ok(enfocado.halo.includes(HALO),m.nombre+': halo claro sobre fondos oscuros')
      console.log('OK ·',m.nombre,'·',enfocado.etiqueta)
      await p.close()
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
