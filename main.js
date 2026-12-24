// Índice de días. No hay que mantenerlo a mano: Vite lee las carpetas de
// dias/ en tiempo de build con import.meta.glob y aquí solo las pintamos.
// Pedimos el HTML "?raw" (como texto) para sacar el <title> de cada día.
const paginas = import.meta.glob('./dias/*/index.html', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const lista = document.querySelector('#lista-dias');
const vacio = document.querySelector('#vacio');

const dias = Object.entries(paginas)
  .map(([ruta, html]) => {
    const carpeta = ruta.split('/')[2]; // './dias/01-pads-de-sonido/index.html' → '01-pads-de-sonido'
    const titulo = html.match(/<title>(.*?)<\/title>/)?.[1] ?? carpeta;
    return { carpeta, titulo };
  })
  .filter(({ carpeta }) => !carpeta.startsWith('_'))
  .sort((a, b) => a.carpeta.localeCompare(b.carpeta));

vacio.hidden = dias.length > 0;

for (const { carpeta, titulo } of dias) {
  const item = document.createElement('li');
  const enlace = document.createElement('a');
  enlace.href = `${import.meta.env.BASE_URL}dias/${carpeta}/`;

  const numero = document.createElement('span');
  numero.className = 'numero';
  numero.textContent = carpeta.slice(0, 2);

  const nombre = document.createElement('span');
  nombre.textContent = titulo;

  enlace.append(numero, nombre);
  item.append(enlace);
  lista.append(item);
}
