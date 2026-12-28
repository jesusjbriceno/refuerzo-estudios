// Compara la clave y el valor guardados desde la hoja del núcleo con los de HEAD bdfb641.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {execFileSync}=require('node:child_process')
const {existsSync,mkdtempSync,rmSync,symlinkSync}=require('node:fs')
const {tmpdir}=require('node:os')
const {join}=require('node:path')
const {pathToFileURL}=require('node:url')

const BASE='bdfb641'
const envPrivacidad={
  ...process.env,
  PRIVACIDAD_RESPONSABLE:'Prueba',PRIVACIDAD_NIF:'00000000T',
  PRIVACIDAD_DOMICILIO:'Prueba',PRIVACIDAD_EMAIL:'prueba@example.org',
  ASTRO_TELEMETRY_DISABLED:'1'
}

function construir(ruta){
  execFileSync(process.execPath,['scripts/distribuir.mjs','--salida','.compilado'],{cwd:ruta,env:envPrivacidad,stdio:'pipe'})
  execFileSync(process.execPath,['node_modules/astro/bin/astro.mjs','build'],{cwd:ruta,env:envPrivacidad,stdio:'pipe'})
  execFileSync(process.execPath,['scripts/relativizar.mjs','dist'],{cwd:ruta,env:envPrivacidad,stdio:'pipe'})
}

async function abrirCuaderno(page){
  if(!await page.locator('.pestana-cuaderno').count())return false
  const abierta=await page.locator('#hoja-cuaderno').evaluate(d=>d.open)
  if(!abierta)await page.click('.pestana-cuaderno')
  await page.waitForFunction(()=>document.getElementById('hoja-cuaderno')?.open)
  return true
}
async function guardar(page,guardarAntiguo){
  const nueva=await abrirCuaderno(page)
  if(nueva){
    await page.click('#save')
    await page.locator('#storage').filter({hasText:'Guardado automático'}).waitFor()
    await page.keyboard.press('Escape')
    await page.waitForFunction(()=>!document.getElementById('hoja-cuaderno')?.open)
  }else await guardarAntiguo(page)
  await page.waitForFunction(()=>localStorage.length>0)
  return page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))
}

async function actividad(page,id){
  if(id==='fisica'){
    await page.getByText('Se divide entre cuatro',{exact:true}).click()
  }else if(id==='matematicas-b'){
    await page.locator('nav button[data-reto="ruffini"]').click()
    await page.locator('#options button').nth(1).click()
  }else if(id==='biologia'){
    await page.waitForSelector('#answers button')
    await page.locator('#answers button').nth(0).click()
  }else{
    await page.goto(page.url().split('#')[0]+'#cafe')
    await page.waitForSelector('.grid button')
    await page.locator('.grid button').first().click()
    for(let n=0;n<12&&!await page.locator('.escena-materia article .gold').count();n++)
      await page.locator('.escena-materia article button').first().click()
    await page.locator('.escena-materia article .gold').waitFor()
  }
}

async function guardarEn(browser,raiz,id){
  const contexto=await browser.newContext({reducedMotion:'reduce'})
  const page=await contexto.newPage()
  const errores=[]
  page.on('pageerror',e=>errores.push(e.message))
  const url=pathToFileURL(join(raiz,'dist','4-eso',id,'primer-trimestre','index.html')).href
  await page.goto(url)
  await page.waitForSelector('.escena-materia')
  await actividad(page,id)
  const datos=await guardar(page,async p=>{
    if(id==='filosofia'){
      await p.click('#notes')
      await p.getByRole('button',{name:'Guardar progreso en este dispositivo'}).click()
      await p.keyboard.press('Escape')
    }else await p.click('#save')
  })
  assert.deepEqual(errores,[],id+' errores de página')
  await contexto.close()
  return datos
}

async function run(){
  const tmp=mkdtempSync(join(tmpdir(),'guardado-'))
  const cabeza=join(tmp,'cabeza')
  const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
  try{
    execFileSync('git',['worktree','add','--detach',cabeza,BASE],{cwd:process.cwd(),stdio:'pipe'})
    symlinkSync(join(process.cwd(),'node_modules'),join(cabeza,'node_modules'),'dir')
    construir(cabeza)
    assert.ok(existsSync(join(cabeza,'dist','index.html')))
    const antes={},despues={}
    for(const id of ['fisica','matematicas-b','biologia','filosofia']){
      antes[id]=await guardarEn(browser,cabeza,id)
      despues[id]=await guardarEn(browser,process.cwd(),id)
      const clave='caminodeclase:4-eso:'+id+':primer-trimestre:v2'
      assert.deepEqual(Object.keys(despues[id]),[clave],id+' clave')
      // Lo único añadido desde entonces son las marcas de edición simultánea.
      const {sello,visto,...resto}=JSON.parse(despues[id][clave])
      assert.match(sello,/^[a-z0-9]+$/,id+' sello')
      assert.equal(Object.values(visto).filter(Number.isSafeInteger).length,1,id+' visto')
      assert.equal(JSON.stringify(resto),antes[id][clave],id+' valor guardado')
      console.log('OK · '+id+':',clave,despues[id][clave])
    }
  }finally{
    await browser.close()
    try{execFileSync('git',['worktree','remove','--force',cabeza],{cwd:process.cwd(),stdio:'pipe'})}catch{}
    rmSync(tmp,{recursive:true,force:true})
  }
}
run().catch(e=>{console.error(e);process.exitCode=1})
