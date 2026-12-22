// Pruebas del núcleo (tests/) y, si existen, las del centro elegido (tests/<id>/).
import {readdirSync,existsSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {idCentro} from './centro.mjs'

const pruebasDe=dir=>existsSync(dir)?readdirSync(dir).filter(n=>n.endsWith('.test.mjs')).sort().map(n=>dir+'/'+n):[]
const archivos=['catalogo.test.mjs',...pruebasDe('tests'),...pruebasDe('tests/'+idCentro)]
const {status}=spawnSync(process.execPath,['--test',...process.argv.slice(2),...archivos],{stdio:'inherit'})
process.exit(status??1)
