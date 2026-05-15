# Guía de mantenimiento

## Añadir una pregunta

Editar `src/data/tasks.js` y añadir un objeto a `PREGUNTAS_DB`:

```js
{
  loc: "eu",
  type: "BURGOS: HISTORIA",
  q: "Nueva pregunta",
  a: "Respuesta",
  pts: 1
}
```

Usar `loc: "eu"` para Burgos/Barcelona y `loc: "cl"` para Chile.

## Añadir un reto

Editar `RETOS_DB`:

```js
{
  loc: "cl",
  type: "CHILE: RETO",
  q: "Nuevo reto",
  pts: 2
}
```

## Añadir un evento

Editar `EVENTS` en `src/data/gameConfig.js`:

```js
{
  name: "NOMBRE",
  description: "Descripción del efecto.",
  moralDelta: 1
}
```

Efectos soportados:

- `moralDelta`
- `distanceDelta`

## Añadir un poder

Editar `POWERS` en `src/data/gameConfig.js`.

El poder quedará automáticamente incluido en `VALID_INVENTORY_ITEMS`, porque se construye con:

```js
export const VALID_INVENTORY_ITEMS = [...DEFAULT_INVENTORY, ...POWERS];
```

## Cambiar pasos del tutorial

Editar `STORY_STEPS` en `src/data/gameConfig.js`.

Cada paso debe tener:

- `title`
- `body`
- `example`

## Cambiar estilos

Los estilos están centralizados en:

```text
src/styles.css
```

La base está pensada como mobile-first. Si se añade un ajuste de escritorio, debe ir en `@media (min-width: 431px)` o un breakpoint superior.

## Cambiar imágenes

Las imágenes públicas deben vivir en:

```text
public/assets/
```

Si se añade una imagen necesaria para offline:

1. Copiarla a `public/assets`.
2. Referenciarla con ruta absoluta, por ejemplo `/assets/nueva-imagen.avif`.
3. Añadirla a `APP_SHELL` en `public/service-worker.js`.

## Reset de partida

El reset solo debe borrar claves propias:

- `d`
- `m`
- `p`
- `tutorialCompleted`

No usar `localStorage.clear()`.

## Checklist antes de desplegar

```bash
npm run build
firebase deploy --only hosting --dry-run
```

Después:

```bash
npm run deploy
```

## Problemas frecuentes

### El modo offline no se actualiza

Actualizar `CACHE_NAME` en `public/service-worker.js`.

### La app muestra contenido antiguo

Borrar el service worker y cachés del navegador, o cambiar `CACHE_NAME`.

### Una imagen no carga en Firebase

Verificar que está dentro de `public/assets` y que la ruta empieza por `/assets/`.

### El inventario guardado desaparece

Revisar que el poder esté incluido en `POWERS` o `DEFAULT_INVENTORY`.

