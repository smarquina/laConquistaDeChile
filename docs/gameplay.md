# Dinámica del juego

## Premisa

La partida representa una expedición histórica-festiva desde **Burgos** hasta **Santiago de Chile**. El grupo acompaña a Roberto en una conquista ficticia donde cada turno puede ser una pregunta cultural, una entrevista comprometida, un reto social o un evento de azar.

## Objetivo

Llegar a `50 / 50` puntos de progreso. Al alcanzar 50, el juego muestra la victoria y desactiva los botones de turno para evitar avanzar indefinidamente.

## Fases de la expedición

La ruta se divide por el valor de progreso:

- `0 - 24`: fase europea. Aparecen preguntas y retos de Burgos, tránsito y Barcelona.
- `25 - 50`: fase chilena. El caballo cambia por barco y aparecen preguntas, retos y eventos relacionados con Chile y la travesía.

## Flujo de inicio

En una partida nueva:

1. Se muestra una pantalla inicial con imagen a pantalla completa.
2. El usuario pulsa **COMENZAR EL JUEGO**.
3. Se abre el tutorial obligatorio **CÓMO JUGAR**.
4. Hasta que el tutorial no se completa, no se persiste la partida.
5. Al pulsar **EMPEZAR** en el último paso, se marca el tutorial como completado y empieza la persistencia en `localStorage`.

Si ya hay partida guardada, se entra directamente al tablero.

## Turno

Cada turno muestra una carta:

- Pregunta con respuesta oculta.
- Reto sin respuesta.

El grupo decide si se ha superado usando:

- **LOGRADO**: suma puntos y genera una nueva carta.
- **FALLO**: retrocede 1 punto y abre el dado de penalización.

## Puntuación

- Preguntas: normalmente `1` punto.
- Retos: normalmente `2` puntos.
- Fallo: `-1` punto, sin bajar de `0`.
- Eventos: pueden modificar progreso o moral.

## Dado del reino

Cuando se falla:

1. Se abre el modal del dado.
2. Se pulsa el dado para lanzarlo.
3. El resultado decide la penitencia:
   - `1-3`: Roberto bebe solo.
   - `4-6`: Roberto invita a 3.
4. Después se cierra el modal y continúa la partida.

## Moral

La moral es un valor de `0` a `10`.

Puede cambiar por:

- Botones manuales `+` y `-`.
- Eventos aleatorios.
- Uso del botín.

## Botín e inventario

Con moral `8` o superior, el jugador puede pulsar **BOTÍN**:

- Recibe un poder aleatorio.
- Pierde `2` puntos de moral.

Poderes actuales:

- INMUNIDAD
- PISTA GRATIS
- COMODÍN HOMIE
- BRÚJULA DE ORO
- BRINDIS SAGRADO, como poder permanente inicial

## Temporizador

El reloj de arena cuenta `60` segundos. Sirve para limitar cada turno. Al agotarse, aparece un aviso de tiempo terminado.

## Eventos aleatorios

Cada varios aciertos se dispara un evento. El umbral se calcula aleatoriamente entre 4 y 8 turnos logrados.

Ejemplos:

- **BENDICIÓN**: sube moral.
- **BANDOLEROS**: baja moral.
- **ATAJO SEGURO**: avanza progreso.
- **TESORO MAPUCHE**: avanza más progreso.

