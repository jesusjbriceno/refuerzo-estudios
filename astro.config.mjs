import {defineConfig} from 'astro/config'
import {centro} from './scripts/centro.mjs'

export default defineConfig({
  output:'static',
  outDir:'dist',
  publicDir:'.compilado',
  srcDir:'src',
  site:centro.url,
  trailingSlash:'ignore',
  build:{format:'directory'}
})
