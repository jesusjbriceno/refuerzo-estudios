import {cpSync,mkdirSync,mkdtempSync,readdirSync,symlinkSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,relative,sep} from 'node:path'
import {spawnSync} from 'node:child_process'

export const ENV_PRIVACIDAD={
  PRIVACIDAD_RESPONSABLE:'Prueba',PRIVACIDAD_NIF:'00000000T',
  PRIVACIDAD_DOMICILIO:'Prueba',PRIVACIDAD_EMAIL:'prueba@example.org'
}

const CLAVES_PRIVACIDAD=['PRIVACIDAD_RESPONSABLE','PRIVACIDAD_NIF','PRIVACIDAD_DOMICILIO','PRIVACIDAD_EMAIL','PRIVACIDAD_CONSERVACION']

export function copiarProyecto(){
  const tmp=mkdtempSync(join(tmpdir(),'compilacion-'))
  const omitir=new Set(['.git','node_modules','dist','.compilado','.astro','odd','.local','tests','docs','modelo'])
  cpSync('.',tmp,{
    recursive:true,
    filter:origen=>{
      const rel=relative('.',origen).split(sep).join('/')
      if(!rel)return true
      const primero=rel.split('/')[0]
      return !omitir.has(primero)&&!primero.startsWith('.env')
    }
  })
  // Cada copia enlaza los paquetes pero tiene sus propias cachés (.astro y .vite):
  // las pruebas compilan en paralelo y con una caché común chocarían entre sí.
  const paquetes=join(process.cwd(),'node_modules')
  mkdirSync(join(tmp,'node_modules'))
  for(const nombre of readdirSync(paquetes)){
    if(nombre.startsWith('.')&&nombre!=='.bin')continue
    symlinkSync(join(paquetes,nombre),join(tmp,'node_modules',nombre))
  }
  return tmp
}

export function entorno(extra={}){
  const env={...process.env,ASTRO_TELEMETRY_DISABLED:'1'}
  for(const k of CLAVES_PRIVACIDAD) delete env[k]
  return {...env,...extra}
}

export function ejecutar(tmp,args,env={}){
  const r=spawnSync(process.execPath,args,{cwd:tmp,env:entorno(env),encoding:'utf8'})
  if(r.status!==0) throw Error(args.join(' ')+': '+(r.stderr||r.stdout))
  return r
}

export function construir(tmp,env=ENV_PRIVACIDAD){
  ejecutar(tmp,['scripts/distribuir.mjs','--salida','.compilado'],env)
  ejecutar(tmp,['node_modules/astro/bin/astro.mjs','build'],env)
  ejecutar(tmp,['scripts/relativizar.mjs','dist'],env)
}
