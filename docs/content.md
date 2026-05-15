# Contenido y datos

## Ubicación

El contenido jugable está en:

```text
src/data/tasks.js
src/data/gameConfig.js
```

## Preguntas

`PREGUNTAS_DB` contiene preguntas con esta forma:

```js
{
  loc: "eu",
  type: "BURGOS: ENTREVISTA",
  q: "Texto de la pregunta",
  a: "Texto de la respuesta",
  pts: 1
}
```

Campos:

- `loc`: fase donde puede aparecer.
  - `eu`: Burgos, tránsito y Barcelona.
  - `cl`: travesía y Chile.
- `type`: categoría visible en la carta.
- `q`: pregunta o enunciado.
- `a`: respuesta. Si existe, se muestra con **VER RESPUESTA**.
- `pts`: puntos que suma al marcar **LOGRADO**.

## Retos

`RETOS_DB` usa una forma similar:

```js
{
  loc: "cl",
  type: "CHILE: RETO",
  q: "Texto del reto",
  pts: 2
}
```

Los retos normalmente no tienen campo `a`, por lo que no aparece el botón de respuesta.

## Eventos

Los eventos están en `EVENTS`, dentro de `src/data/gameConfig.js`.

Ejemplo:

```js
{
  name: "BENDICIÓN",
  description: "Un cura local bendice vuestra misión. +1 de Moral.",
  moralDelta: 1
}
```

Campos posibles:

- `name`
- `description`
- `distanceDelta`
- `moralDelta`

## Tutorial

Los pasos del tutorial están en `STORY_STEPS`.

Cada paso tiene:

- `title`
- `body`
- `example`

## Poderes

Los poderes están en:

```js
export const POWERS = [...]
```

El inventario se valida contra `VALID_INVENTORY_ITEMS`. Si se añaden poderes nuevos, deben añadirse a `POWERS` para que puedan persistirse.

## Seguridad de contenido persistido

El inventario guardado en `localStorage` se sanea antes de renderizarse:

- Solo se aceptan strings.
- Solo se aceptan valores incluidos en `VALID_INVENTORY_ITEMS`.
- React renderiza el texto como contenido seguro, no como HTML.

