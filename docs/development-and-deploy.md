# Desarrollo local y despliegue

## Requisitos

- Node.js
- npm
- Firebase CLI

Comprobar Firebase CLI:

```bash
firebase --version
```

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

Vite arranca la app en local. En desarrollo, el service worker puede comportarse distinto por cachés previas del navegador. Para depurar PWA, usar una ventana limpia o borrar service workers en DevTools.

## Build de producción

```bash
npm run build
```

Genera:

```text
dist/
```

## Preview de producción

```bash
npm run preview
```

Sirve la build ya generada.

## Firebase Hosting

El proyecto Firebase configurado es:

```text
laconquistadechile-5cb7e
```

Configuración:

```text
.firebaserc
firebase.json
```

Firebase sirve `dist`:

```json
"public": "dist"
```

## Dry run

Antes de publicar:

```bash
firebase deploy --only hosting --dry-run
```

## Deploy

```bash
npm run build
npm run deploy
```

Equivale a:

```bash
firebase deploy --only hosting
```

## URL esperada

```text
https://laconquistadechile-5cb7e.web.app
```

## Archivos ignorados

No deben subirse:

- `node_modules/`
- `dist/`
- `.firebase/`
- HTML monolítico antiguo de raíz.
- PNG pesado de raíz.
- Duplicados antiguos de iconos.

La fuente válida de assets públicos está en:

```text
public/assets/
```

