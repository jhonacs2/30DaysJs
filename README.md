# Starter de 30DaysJs

Vite 8 + JavaScript vanilla. Nada más.

```bash
npm install
npm run dev        # http://localhost:5173/
```

## Empezar un día

1. Copia `dias/_plantilla/` con el nombre del día: `dias/01-pads-de-sonido/`.
2. Abre `http://localhost:5173/dias/01-pads-de-sonido/`. Vite sirve cualquier carpeta con un
   `index.html` por su ruta; no hay que configurar nada.
3. Cambia el `<title>` del `index.html`: es lo que aparece en el índice de `http://localhost:5173/`.
4. Escribe en `main.js` y `style.css`. Guarda y el navegador se actualiza solo.

Sugerencia: un commit por día (`git commit -m "día 01: pads de sonido"`).

## Compilar

```bash
npm run build      # deja todo en dist/, listo para publicar
npm run preview    # sirve dist/ para verlo antes de publicar
```

`vite.config.js` recorre `dias/` y registra cada `index.html` como una página del build. Las
carpetas que empiezan con `_` (como `_plantilla`) se saltan.

## Estilos compartidos

`base.css` tiene la paleta y el reset que usan todos los días. Cada `style.css` lo importa en su
primera línea. Cámbialo si quieres otra paleta; todos los días la heredan.
