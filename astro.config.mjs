import {defineConfig} from 'astro/config'
import {readFileSync} from 'node:fs'

const centro=JSON.parse(readFileSync(new URL('./centro.json',import.meta.url),'utf8'))

export default defineConfig({
  output:'static',
  outDir:'dist',
  publicDir:'.compilado',
  srcDir:'src',
  site:centro.url,
  trailingSlash:'ignore',
  build:{format:'directory'}
})
