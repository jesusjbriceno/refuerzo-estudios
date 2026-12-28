// Acceso uniforme desde el aula: un clic de aproximación al primer plano de cada
// materia y otro de acceso a su página. Se ejecuta sobre dist (node tests/camino-de-clase/acceso.cjs).
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const casos=[
  {nombre:'Lengua',accion:'lengua',pose:'3-0',url:'**/lengua/primer-trimestre/index.html',repaso:'Repaso de Lengua'},
  {nombre:'Física',accion:'fisica',pose:'3-0',url:'**/fisica/primer-trimestre/index.html',repaso:'Repaso de Física'},
  {nombre:'Matemáticas B',accion:'mates',pose:'3-0',url:'**/matematicas-b/primer-trimestre/index.html',repaso:'Repaso de Matemáticas B'},
  {nombre:'Biología',accion:'bio',pose:'ciencias-90',url:'**/biologia/primer-trimestre/index.html',repaso:'Repaso de Biología'},
  {nombre:'Filosofía',accion:'filo',pose:'filosofia-270',url:'**/filosofia/primer-trimestre/index.html',repaso:'Repaso de Filosofía'}
]
async function run(){
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  const home=process.env.CAMPUS_URL||pathToFileURL('dist/index.html').href
  const fallos=[]
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
    page.setDefaultTimeout(2500)
    for(const caso of casos){
      try{
        await page.goto(home+'#aula')
        await page.waitForSelector('body[data-vista="2-0"]')
        await page.locator('[data-action="'+caso.accion+'"]').first().click()
        await page.waitForSelector('body[data-vista="'+caso.pose+'"]')
        assert.match(await page.locator('#go').innerText(),new RegExp(caso.repaso))
        await page.locator('#go').click()
        await page.waitForURL(caso.url)
        console.log(caso.nombre+': 2 clics OK')
      }catch(error){fallos.push(caso.nombre+': '+error.message.split('\n')[0])}
    }
    // La puerta de 1.º ESO del patio sigue cerrada; se avanza hasta la puerta
    // de 2.º ESO, que entra en el aula propia: un clic de aproximación a la
    // estantería y otro de acceso abren la materia, y cada aula muestra solo
    // sus materias.
    try{
      await page.goto(home)
      await page.waitForSelector('body[data-vista="salida-90"]')
      await page.keyboard.press('ArrowUp')
      await page.waitForSelector('body[data-vista="uno-90"]')
      assert.match(await page.locator('#go').innerText(),/1\.º ESO · Aula cerrada/)
      assert.ok(await page.locator('#go').isDisabled(),'la puerta de 1.º ESO está cerrada')
      assert.equal(await page.locator('#pins [data-action="mates2"]').count(),0,'sin puesto provisional en la puerta')
      await page.locator('#left').click()
      await page.waitForSelector('body[data-vista="uno-0"]')
      await page.locator('#go').click()
      await page.waitForSelector('body[data-vista="dos-0"]')
      await page.locator('#right').click()
      await page.waitForSelector('body[data-vista="dos-90"]')
      // La puerta no lleva el puesto provisional: solo se anuncia la entrada,
      // sin ninguna materia; «Matemáticas» aparece dentro, en la estantería.
      assert.match(await page.locator('#go').innerText(),/Entrar en 2\.º ESO/)
      await page.locator('#go').click()
      await page.waitForSelector('body[data-vista="aula2-90"]')
      for(const ajena of ['fisica','mates','bio','filo','lengua'])
        assert.equal(await page.locator('#pins [data-action="'+ajena+'"]').count(),0,'pin de 4.º '+ajena)
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-2eso\.webp/)
      await page.locator('#pins [data-action="mates2"]').click()
      await page.waitForSelector('body[data-vista="estante2-90"]')
      assert.match(await page.locator('#go').innerText(),/Repaso de Matemáticas/)
      await page.locator('#go').click()
      await page.waitForURL('**/2-eso/matematicas/primer-trimestre/index.html')
      console.log('Matemáticas de 2.º: 2 clics OK')
    }catch(error){fallos.push('Matemáticas de 2.º: '+error.message.split('\n')[0])}
    // Paredes este y oeste con sus ilustraciones y sin pines de materias;
    // el enlace antiguo #matematicas-1eso aterriza en la estantería del aula
    // de 2.º, «Volver a la estantería» recupera la vista y «Salir del aula»
    // devuelve al pasillo, delante de la puerta de 2.º.
    try{
      await page.goto(home+'#matematicas-1eso')
      await page.waitForSelector('body[data-vista="estante2-90"]')
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-2eso\.webp/)
      await page.click('#back')
      await page.waitForSelector('body[data-vista="aula2-90"]')
      await page.click('#right')
      await page.waitForSelector('body[data-vista="aula2-180"]')
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-2eso-este\.webp/)
      await page.click('#left')
      await page.waitForSelector('body[data-vista="aula2-90"]')
      await page.click('#left')
      await page.waitForSelector('body[data-vista="aula2-0"]')
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-2eso-oeste\.webp/)
      for(const pin of ['fisica','mates','bio','filo','lengua','mates2'])
        assert.equal(await page.locator('#pins [data-action="'+pin+'"]').count(),0,'pin de materia en la pared')
      await page.click('#right')
      await page.waitForSelector('body[data-vista="aula2-90"]')
      await page.click('#back')
      await page.waitForSelector('body[data-vista="dos-90"]')
      console.log('Aula de 2.º: paredes, estantería y salida OK')
    }catch(error){fallos.push('Aula de 2.º: '+error.message.split('\n')[0])}
    // Primaria: desde el vestíbulo se avanza una parada por curso hasta 5.º; las
    // demás puertas están cerradas. El aula de 5.º abre su materia en dos clics.
    try{
      await page.goto('about:blank')
      await page.goto(home+'#pasillo')
      await page.waitForSelector('body[data-vista="0-0"]')
      for(const rumbo of ['0-90','0-180']){
        await page.click('#right')
        await page.waitForSelector('body[data-vista="'+rumbo+'"]')
      }
      assert.match(await page.locator('#go').innerText(),/Entrar en Primaria/)
      const paradas=['primaria','prim2','prim3','prim4','prim5']
      for(const parada of paradas){
        await page.click('#go')
        await page.waitForSelector('body[data-vista="'+parada+'-180"]')
        assert.match(await page.locator('#photo').getAttribute('src'),new RegExp('Vista-'+parada+'-180'))
        await page.click('#left')
        await page.waitForSelector('body[data-vista="'+parada+'-90"]')
        if(parada!=='prim5'){
          assert.match(await page.locator('#go').innerText(),/Aula cerrada/)
          assert.ok(await page.locator('#go').isDisabled(),parada+' cerrada')
          await page.click('#right')
          await page.waitForSelector('body[data-vista="'+parada+'-180"]')
        }
      }
      assert.match(await page.locator('#go').innerText(),/Entrar en 5.º de Primaria/)
      await page.click('#go')
      await page.waitForSelector('body[data-vista="aula5p-90"]')
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-5primaria\.webp/)
      for(const ajena of ['fisica','mates','bio','filo','lengua','mates2'])
        assert.equal(await page.locator('#pins [data-action="'+ajena+'"]').count(),0,'pin de otra aula '+ajena)
      await page.click('#right')
      await page.waitForSelector('body[data-vista="aula5p-180"]')
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-5primaria-este\.webp/)
      await page.click('#left')
      await page.waitForSelector('body[data-vista="aula5p-90"]')
      await page.click('#left')
      await page.waitForSelector('body[data-vista="aula5p-0"]')
      assert.match(await page.locator('#photo').getAttribute('src'),/aula-5primaria-oeste\.webp/)
      await page.click('#right')
      await page.waitForSelector('body[data-vista="aula5p-90"]')
      await page.click('#back')
      await page.waitForSelector('body[data-vista="prim5-90"]')
      await page.click('#right')
      await page.waitForSelector('body[data-vista="prim5-180"]')
      assert.match(await page.locator('#go').innerText(),/6.º de Primaria · Próximamente/)
      for(const parada of ['prim4','prim3','prim2','primaria','0']){
        await page.click('#back')
        await page.waitForSelector('body[data-vista="'+parada+'-180"]')
      }
      await page.goto(home+'#aula5p')
      await page.waitForSelector('body[data-vista="aula5p-90"]')
      await page.locator('#pins [data-action="mates5p"]').click()
      await page.waitForSelector('body[data-vista="estante5p-90"]')
      assert.match(await page.locator('#go').innerText(),/Repaso de Matemáticas/)
      await page.locator('#go').click()
      await page.waitForURL('**/5-primaria/matematicas/primer-trimestre/index.html')
      await page.goto(home+'#aula5p')
      await page.waitForSelector('body[data-vista="aula5p-90"]')
      await page.locator('#pins [data-action="lengua5p"]').click()
      await page.waitForSelector('body[data-vista="estante5p-90"]')
      assert.match(await page.locator('#go').innerText(),/Repaso de Lengua/)
      await page.locator('#go').click()
      await page.waitForURL('**/5-primaria/lengua/primer-trimestre/index.html')
      await page.goto(home+'#aula5p')
      await page.waitForSelector('body[data-vista="aula5p-90"]')
      await page.locator('#pins [data-action="sociales5p"]').click()
      await page.waitForSelector('body[data-vista="estante5p-90"]')
      assert.match(await page.locator('#go').innerText(),/Repaso de Ciencias Sociales/)
      await page.locator('#go').click()
      await page.waitForURL('**/5-primaria/sociales/primer-trimestre/index.html')
      console.log('Primaria: cinco paradas, aula de 5.º y vuelta OK')
    }catch(error){fallos.push('Primaria: '+error.message.split('\n')[0])}
    // La entrada de 4.º sigue mostrando solo sus materias.
    try{
      await page.goto(home+'#aula')
      await page.waitForSelector('body[data-vista="2-0"]')
      for(const propia of ['fisica','mates','bio','filo','lengua'])
        assert.equal(await page.locator('#pins [data-action="'+propia+'"]').count(),1,'pin de 4.º '+propia)
      assert.equal(await page.locator('#pins [data-action="mates2"]').count(),0,'pin de 2.º en 4.º')
      console.log('Aula de 4.º: solo sus materias OK')
    }catch(error){fallos.push('Aula de 4.º: '+error.message.split('\n')[0])}
    // Asomarse al ala cerrada: en el cruce, el pin sobre la barrera muestra
    // el pasillo solo para mirar, con «Próximamente» y «Volver al vestíbulo».
    for(const caso of [
      {rumbos:['0-90'],pin:'Asomarse a Bachillerato',pose:'bachillerato-90',vista:'Vista-bachillerato-90'}
    ]){
      try{
        await page.goto('about:blank')
        await page.goto(home+'#pasillo')
        await page.waitForSelector('body[data-vista="0-0"]')
        for(const rumbo of caso.rumbos){
          await page.click('#right')
          await page.waitForSelector('body[data-vista="'+rumbo+'"]')
        }
        await page.click('#pins [aria-label="'+caso.pin+'"]')
        await page.waitForSelector('body[data-vista="'+caso.pose+'"]')
        assert.match(await page.locator('#go').innerText(),/Próximamente/)
        assert.ok(await page.locator('#go').isDisabled(),'sin paseo: el asomo no avanza')
        assert.match(await page.locator('#photo').getAttribute('src'),new RegExp(caso.vista))
        await page.click('#back')
        await page.waitForSelector('body[data-vista="0-'+caso.rumbos.at(-1).split('-')[1]+'"]')
        console.log('Asomarse a '+caso.pin.replace('Asomarse a ','')+': vista y vuelta OK')
      }catch(error){fallos.push(caso.pin+': '+error.message.split('\n')[0])}
    }
  }finally{await browser.close()}
  assert.deepEqual(fallos,[],'Acceso desde el aula con un clic de aproximación y otro de acceso')
}
run().catch(e=>{console.error(e);process.exitCode=1})
