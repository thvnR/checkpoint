import { defineConfig } from 'vite'
import { resolve } from 'node:path'

const paginas = [
  'index',
  'jogos',
  'elden',
  'elden-capitulo1',
  'elden-capitulo2',
  'cyber',
  'dark3',
  'hades',
  'hollow',
  'sekiro'
]

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        paginas.map(pagina => [
          pagina,
          resolve(__dirname, `${pagina}.html`)
        ])
      )
    }
  }
})