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
  }finally{await browser.close()}
  assert.deepEqual(fallos,[],'Acceso desde el aula con un clic de aproximación y otro de acceso')
}
run().catch(e=>{console.error(e);process.exitCode=1})
