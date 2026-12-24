import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Un solo proyecto, muchas páginas: cada carpeta de dias/ con su index.html
// es una entrada del build. Las que empiezan con "_" (como _plantilla) no
// cuentan. En desarrollo no hace falta nada de esto: Vite sirve cualquier
// dias/lo-que-sea/index.html por su ruta.
const raiz = import.meta.dirname;

const dias = readdirSync(resolve(raiz, 'dias'), { withFileTypes: true })
  .filter((entrada) => entrada.isDirectory() && !entrada.name.startsWith('_'))
  .map((entrada) => entrada.name)
  .filter((nombre) => existsSync(resolve(raiz, 'dias', nombre, 'index.html')));

export default defineConfig({
  input: {
    index: resolve(raiz, 'index.html'),
    ...Object.fromEntries(dias.map((nombre) => [nombre, resolve(raiz, 'dias', nombre, 'index.html')])),
  },
});
