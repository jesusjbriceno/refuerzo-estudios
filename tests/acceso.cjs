// Acceso uniforme desde el aula: un clic de aproximación al primer plano de cada
// materia y otro de acceso a su página. Se ejecuta sobre dist (node tests/acceso.cjs).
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
    // Matemáticas de 1.º ESO, acceso provisional en la puerta del aula de 1.º:
    // un avance de aproximación desde la entrada y el acceso con «Repaso».
    try{
      await page.goto(home)
      await page.waitForSelector('body[data-vista="salida-90"]')
      await page.keyboard.press('ArrowUp')
      await page.waitForSelector('body[data-vista="uno-90"]')
      assert.match(await page.locator('#go').innerText(),/Repaso de Matemáticas/)
      await page.locator('#go').click()
      await page.waitForURL('**/1-eso/matematicas/primer-trimestre/index.html')
      console.log('Matemáticas: 2 clics OK')
    }catch(error){fallos.push('Matemáticas: '+error.message.split('\n')[0])}
    // Asomarse a las alas cerradas: en el cruce, el pin sobre la barrera muestra
    // el pasillo solo para mirar, con «Próximamente» y «Volver al vestíbulo».
    for(const caso of [
      {rumbos:['0-90'],pin:'Asomarse a Bachillerato',pose:'bachillerato-90',vista:'Vista-bachillerato-90'},
      {rumbos:['0-90','0-180'],pin:'Asomarse a Primaria',pose:'primaria-180',vista:'Vista-primaria-180'}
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
