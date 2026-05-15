# PWA y modo offline

## Objetivo

La aplicación está preparada para funcionar offline después de una primera carga correcta desde `localhost` o HTTPS.

No funcionará como PWA completa si se abre directamente con `file://`, porque los service workers requieren un origen seguro.

## Archivos PWA

```text
public/manifest.webmanifest
public/service-worker.js
public/assets/
```

## Manifest

`public/manifest.webmanifest` define:

- Nombre de la app.
- URL de inicio `/`.
- Scope `/`.
- Modo standalone.
- Colores de tema.
- Iconos.

Los iconos están en:

```text
public/assets/icon-192.png
public/assets/icon-512.png
```

## Service worker

`public/service-worker.js` cachea:

- `/`
- `/index.html`
- `/manifest.webmanifest`
- `/assets/RoberUribe.avif`
- `/assets/icon-192.png`
- `/assets/icon-512.png`
- `/assets/app.js`
- `/assets/style.css`

La build está configurada para generar nombres estables:

```text
dist/assets/app.js
dist/assets/style.css
```

Esto hace que el service worker pueda cachear la app sin tener que actualizar nombres hash en cada build.

## Estrategia de caché

- Navegación: intenta red, cae a `/index.html` si no hay conexión.
- Assets: cache-first con fallback a red.
- Activación: elimina cachés antiguas cuyo nombre no coincida con `CACHE_NAME`.

## Actualizar caché

Si cambian assets o lógica offline, actualizar:

```js
const CACHE_NAME = 'la-conquista-de-chile-react-vX';
```

en `public/service-worker.js`.

## Consideraciones

- Si se cambia el nombre de `app.js` o `style.css` en Vite, actualizar también `APP_SHELL`.
- Si se añaden imágenes nuevas necesarias offline, agregarlas a `APP_SHELL`.
- Firebase sirve `service-worker.js` con `Cache-Control: no-cache` para facilitar actualizaciones.

