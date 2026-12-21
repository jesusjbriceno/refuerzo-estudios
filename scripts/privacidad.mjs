import {existsSync,readFileSync} from 'node:fs'
import {join} from 'node:path'

// Los datos personales de la política se leen en la compilación desde .env.prod
// (excluido de Git) o desde variables del entorno, y nunca se guardan en el repositorio.
function leerEnv(ruta){
  const datos={}
  if(!existsSync(ruta)) return datos
  for(const linea of readFileSync(ruta,'utf8').split(/\r?\n/)){
    if(linea.trim().startsWith('#')) continue
    const m=linea.match(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/)
    if(m) datos[m[1]]=m[2].replace(/^(['"])([\s\S]*)\1$/,'$2')
  }
  return datos
}

export const REQUERIDAS=['PRIVACIDAD_RESPONSABLE','PRIVACIDAD_NIF','PRIVACIDAD_DOMICILIO','PRIVACIDAD_EMAIL']

export function datosPrivacidad(raiz=process.cwd()){
  const datos=leerEnv(join(raiz,'.env.prod'))
  for(const k of [...REQUERIDAS,'PRIVACIDAD_CONSERVACION']){
    const v=process.env[k]?.trim()
    if(v) datos[k]=v
  }
  if(!datos.PRIVACIDAD_CONSERVACION)
    datos.PRIVACIDAD_CONSERVACION='un máximo de 30 días, salvo que deban conservarse para acreditar una incidencia de seguridad'
  const faltan=REQUERIDAS.filter(k=>!datos[k])
  if(faltan.length) throw Error('Faltan datos de privacidad ('+faltan.join(', ')+'). Copia .env.example a .env.prod y rellénalo, o pásalos como variables de entorno')
  datos.FECHA_ACTUALIZACION=new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Madrid'})
  return datos
}
