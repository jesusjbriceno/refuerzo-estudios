// Prueba de navegador de Lengua de 5.º de Primaria contra una copia de prueba del centro.
// Recorre los tres libros, los talleres con sus modos, el repaso y la cámara, y resuelve
// las 21 actividades a 1366×768 y 390×844.   node tests/camino-de-clase/lengua-5primaria.cjs
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const path=require('node:path')
const {pathToFileURL}=require('node:url')

const ENTREGA='5-primaria/lengua/primer-trimestre'
const CAPTURAS=process.env.CAPTURAS

async function run(){
  const {copiarProyecto,construir}=await import('../compilacion.mjs')
  const tmp=copiarProyecto()
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    construir(tmp)
    const url=pathToFileURL(path.join(tmp,'dist',ENTREGA,'index.html')).href
    for(const [width,height] of [[1366,768],[390,844]]){
      const medida=width+'×'+height
      const contexto=await browser.newContext({viewport:{width,height},reducedMotion:'reduce',acceptDownloads:true})
      const page=await contexto.newPage()
      page.setDefaultTimeout(8000)
      const errores=[],externas=[]
      page.on('pageerror',e=>errores.push(e.message))
      page.on('console',m=>{if(m.type()==='error')errores.push('consola: '+m.text())})
      page.on('request',p=>{if(!/^(file|data|blob):/.test(p.url()))externas.push(p.url())})
      page.on('dialog',d=>d.accept().catch(()=>{}))
      await page.goto(url)
      const caja=page.locator('.escenario .len5')
      const mapa=()=>page.waitForSelector('.len5 .lmap')
      await mapa()
      const chip=async n=>assert.match(await page.locator('.pestana-cuaderno').innerText(),new RegExp('\\b'+n+'/21'),'progreso a '+medida)
      const captura=async n=>{if(CAPTURAS)await page.screenshot({path:path.join(CAPTURAS,width+'-'+n+'.png'),fullPage:true})}
      const revisar=async lugar=>{
        const fallos=await page.evaluate(()=>{
          const f=[],raiz=document.querySelector('.len5'),esc=document.querySelector('.escenario')
          if(document.documentElement.scrollWidth>innerWidth+1)f.push('documento '+document.documentElement.scrollWidth)
          for(const [n,e] of [['escenario',esc],['len5',raiz]])if(e.scrollWidth>e.clientWidth+1)f.push(n+' '+e.scrollWidth+'>'+e.clientWidth)
          for(const e of raiz.querySelectorAll('button,input,select,textarea,summary')){
            const r=e.getBoundingClientRect()
            if(!r.width)continue
            if(r.width<23.9||r.height<23.9)f.push('objetivo '+Math.round(r.width)+'×'+Math.round(r.height)+' '+e.outerHTML.slice(0,70))
            if(!e.textContent.trim()&&!e.labels?.length&&!e.getAttribute('aria-label'))f.push('sin nombre '+e.outerHTML.slice(0,70))
          }
          return [...new Set(f)]
        })
        assert.deepEqual(fallos,[],lugar+' a '+medida+': '+fallos.join('; '))
      }
      const volver=()=>caja.locator('.lsala').click()
      const libro=i=>caja.locator('.lmap button').nth(i).click()

      // Imágenes de la entrega: todas se decodifican.
      const {recursos}=require('../../comun/materias.js').entregas.find(m=>m.href===ENTREGA+'/index.html')
      for(const n of recursos.filter(r=>r.endsWith('.webp')))
        assert.ok(await page.evaluate(async n=>{const i=new Image();i.src=n;await i.decode();return i.naturalWidth},n),n)

      // La pestaña fija del cuaderno no tapa la versión al llegar al final de la página.
      await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight))
      assert.ok(await page.evaluate(()=>{
        const v=document.querySelector('.version-sitio').getBoundingClientRect(),t=document.querySelector('.pestana-cuaderno').getBoundingClientRect()
        return v.bottom<=t.top||v.top>=t.bottom||v.right<=t.left||v.left>=t.right
      }),'la pestaña tapa la versión a '+medida)
      await page.evaluate(()=>scrollTo(0,0))

      // 1. Navegar por todo no aprueba nada; cada actividad enseña sus apuntes.
      await revisar('Biblioteca');await captura('biblioteca')
      const vistos=new Set()
      const anotar=async()=>{for(const id of await caja.locator('[data-apuntes]').evaluateAll(xs=>xs.map(x=>x.dataset.apuntes)))vistos.add(id)}
      for(let i=0;i<3;i++){
        await libro(i);await revisar('Libro '+i);await captura('libro'+i)
        const total=await caja.locator('.lentrada').count()
        await caja.locator('.llectura').click()
        await caja.locator('textarea').fill('Creo que lloverá')
        await caja.locator('.lapuntes summary').click()
        await anotar();await revisar('Lectura '+i);await captura('lectura'+i)
        assert.equal(await caja.locator('textarea').inputValue(),'Creo que lloverá','abrir los apuntes conserva lo escrito')
        await volver();await libro(i)
        for(let j=0;j<total;j++){
          await caja.locator('.lentrada').nth(j).click()
          if(i===0&&j===5)await caja.locator('.ltira canvas').first().waitFor()
          const plegada=caja.locator('.lapuntes summary')
          if(await plegada.count())await plegada.click()
          await anotar();await revisar('Taller '+i+'-'+j);await captura('taller'+i+'-'+j)
          const modos=caja.locator('nav[aria-label="Modos del taller"] button')
          for(let m=1;m<await modos.count();m++){
            await modos.nth(m).click();await revisar('Taller '+i+'-'+j+' modo '+m)
            if(m>1)assert.equal(await caja.locator('.lpostit').count(),i===2&&j===4&&m===3?0:1,'post-it en '+i+'-'+j+' modo '+m)
            if(j===3)await captura('taller'+i+'-'+j+'-modo'+m)
          }
          await volver()
        }
        await volver()
      }
      for(let i=0;i<6;i++){
        await caja.locator('.lextra,.lrepaso button').nth(i).click()
        // El contenedor del selector no hereda el aspecto de los botones de respuesta.
        for(const fondo of await caja.locator('div.lop').evaluateAll(xs=>xs.map(x=>getComputedStyle(x).backgroundColor)))
          assert.equal(fondo,'rgba(0, 0, 0, 0)','fondo del selector en el espacio '+i)
        // Los espacios de repaso comparten Tilo, post-it y opciones con los talleres.
        if(i===0){
          assert.equal(await caja.locator('.lpostit').count(),1,'post-it de la mesa')
          for(let t=0;t<8;t++){await caja.locator('select').selectOption({index:t});await revisar('Mesa '+t);assert.doesNotMatch(await caja.innerText(),/undefined/)}
          await caja.locator('select').selectOption({index:0})
        }
        if(i===2||i===3){
          const opciones=caja.locator('.lresp button')
          for(let n=0;n<3&&!await caja.locator('.lresp .lacierto').count();n++)await opciones.nth(n).click()
          assert.equal(await caja.locator('.lresp .lacierto').count(),1,'acierto marcado en el repaso')
          assert.equal(await caja.locator('.ltilo').count(),1)
        }
        if(i===5){
          await caja.locator('.lfichas summary').first().click()
          assert.equal(await caja.locator('.lfichas details').count(),36)
        }
        await revisar('Extra '+i);await captura('extra'+i);await volver();await mapa()
      }
      assert.equal(vistos.size,21,'actividades con apuntes: '+[...vistos])
      await chip(0)
      const contraste=await page.locator('.pestana-cuaderno').evaluate(e=>{
        const luz=c=>{const [r,g,b]=c.match(/[\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
        const s=getComputedStyle(e),[a,b]=[luz(s.color),luz(s.backgroundColor)].sort((x,y)=>y-x)
        return (a+.05)/(b+.05)
      })
      assert.ok(contraste>=4.5,'contraste de la pestaña '+contraste.toFixed(2))

      // 2. Resolver las 21 actividades.
      let hechas=0
      const opcion=i=>caja.locator('.lop').nth(i).click()
      for(let i=0;i<3;i++){
        await libro(i);await caja.locator('.llectura').click()
        const datos=await page.evaluate(i=>{const l=Len5Libros[i],g=Len5Guias[l.id]
          return {claves:[...l.retos.map(r=>r[2]),g.principal,g.idea.indexOf(g.detalle),g.prueba[2]],orden:g.orden}},i)
        const sig=caja.locator('.lsig')
        await sig.click();await sig.click()
        await opcion((datos.claves[0]+1)%3)
        assert.match(await caja.locator('[role=status]').innerText(),/Pista de Tilo/)
        assert.ok(await sig.isHidden(),'un fallo no deja avanzar')
        for(const c of datos.claves){await opcion(c);await sig.click()}
        await chip(hechas)
        for(const t of datos.orden)await caja.getByRole('button',{name:t,exact:true}).click()
        await chip(++hechas)
        await volver()
        await libro(i)
        const talleres=await page.evaluate(i=>[Len5Talleres,Len5Pueblo,Len5Bosque][i].map(t=>({id:t.id,claves:t.retos?.map(r=>r[3])})),i)
        for(let j=0;j<talleres.length;j++){
          const {id,claves}=talleres[j]
          await caja.locator('.lentrada').nth(j).click()
          if(claves){
            await caja.locator('nav button').nth(2).click()
            for(let n=0;n<claves.length;n++){
              await chip(hechas)
              if(n===claves.length-1){await opcion((claves[n]+1)%3);await chip(hechas)}
              await opcion(claves[n])
              if(n<claves.length-1){
                await sig.click()
                // Consultar «Aprende» no pierde el reto en curso.
                if(n===0){
                  const reto=await caja.locator('.lcuerpo > p').first().innerText()
                  await caja.locator('nav button').nth(0).click();await caja.locator('nav button').nth(2).click()
                  assert.equal(await caja.locator('.lcuerpo > p').first().innerText(),reto,id+': el reto se conserva')
                }
              }
            }
          }else if(id==='comic'){
            await caja.locator('.ltira canvas').first().waitFor()
            // Cada viñeta del reto usa opciones que existen: si no, el personaje no se dibuja.
            for(let v=0;v<3;v++){
              await caja.locator('.ltira button').nth(v).click()
              assert.ok(await caja.locator('.ltools select').evaluateAll(xs=>xs.every(x=>x.selectedIndex>=0)),'viñeta '+(v+1))
            }
            await caja.locator('.ltira button').first().click()
            await caja.locator('.lcheck').click();await chip(hechas)
            await caja.getByRole('button',{name:'Mover →'}).click();await caja.getByRole('button',{name:'Mover →'}).click()
            await caja.locator('.lcheck').click()
            // El lienzo se exporta también abierto desde un archivo (ZIP).
            const [d]=await Promise.all([page.waitForEvent('download'),caja.getByRole('button',{name:'Descargar PNG'}).click()])
            assert.equal(d.suggestedFilename(),'mi-historieta.png')
          }else if(id==='radio'){
            await caja.locator('.lfin').click();await chip(hechas)
            await caja.locator('textarea').fill('Hola')
            await caja.locator('.lplay').click()
            await page.waitForFunction(()=>/Fin del guion/.test(document.querySelector('.lritmo').textContent))
            await caja.locator('.lfin').click();await chip(hechas)
            for(const c of await caja.locator('input[type=checkbox]').all())await c.check()
            await caja.locator('.lfin').click()
          }else if(id==='comunicacion'){
            const gestos=await page.evaluate(()=>Len5Gestos.map(g=>g[4]))
            for(const [n,c] of gestos.entries()){await opcion(c);if(n<7){await chip(hechas);await sig.click()}}
          }else{
            await caja.locator('.lrevisar').click();await chip(hechas)
            for(const t of await caja.locator('section textarea').all())await t.fill('una nota antigua.')
            await caja.locator('.lrevisar').click();await chip(hechas)
            for(const c of await caja.locator('input[type=checkbox]').all())await c.check()
            await caja.locator('.lrevisar').click()
          }
          await chip(++hechas)
          await volver()
        }
        await volver()
      }
      assert.equal(hechas,21)
      assert.deepEqual(errores,[],'errores a '+medida)
      assert.deepEqual(externas,[],'peticiones externas a '+medida)
      assert.equal(await page.evaluate(()=>localStorage.length),0,'nada se guarda sin consentimiento')
      await contexto.close()
      console.log('OK · Lengua 5.º a',medida,'· 21 actividades')
    }
  }finally{await browser.close();require('node:fs').rmSync(tmp,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1})
