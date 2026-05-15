# Arquitectura técnica

## Principio general

La aplicación se refactorizó desde un HTML monolítico hacia una arquitectura React con responsabilidades separadas:

- Componentes visuales en `src/components`.
- Configuración y contenido en `src/data`.
- Lógica de partida en `src/hooks`.
- Funciones puras y persistencia en `src/utils`.
- Estilos globales en `src/styles.css`.

## Entrada de aplicación

### `index.html`

Define:

- Contenedor `#root`.
- Manifest PWA.
- Preload de la imagen principal.
- Carga de `src/main.jsx`.

### `src/main.jsx`

Monta React y registra el service worker:

```jsx
createRoot(document.getElementById('root')).render(...)
```

## Componente raíz

### `src/App.jsx`

Orquesta la aplicación:

- Lee estado y acciones desde `useGameController`.
- Gestiona el temporizador con `useTurnTimer`.
- Renderiza overlays, modales y tablero.
- Pasa callbacks a componentes hijos.

## Hook principal

### `src/hooks/useGameController.js`

Contiene la lógica de dominio del juego:

- Estado de progreso.
- Estado de moral.
- Inventario.
- Carta actual.
- Tutorial e intro.
- Dado.
- Toasts.
- Modal de reset.
- Selección aleatoria de cartas.
- Aplicación de eventos.
- Persistencia.
- Condición de victoria.

Este hook es el centro de la lógica de partida.

## Hook de temporizador

### `src/hooks/useTurnTimer.js`

Gestiona:

- Cuenta atrás de 60 segundos.
- Estado `running`.
- Callback al terminar el tiempo.

## Componentes

### `IntroScreen.jsx`

Pantalla inicial a pantalla completa con imagen y botón **COMENZAR EL JUEGO**.

### `StoryModal.jsx`

Modal del tutorial paso a paso.

### `ProgressTrack.jsx`

Barra de progreso de `0 / 50`, con caballo o barco según la fase.

### `ControlHub.jsx`

Panel central con moral, botín y reloj de arena.

### `MoralPanel.jsx`

Barra visual de moral y botones de ajuste manual.

### `TaskCard.jsx`

Carta actual de pregunta o reto.

### `Inventory.jsx`

Renderiza el inventario de poderes usando nodos React seguros, no HTML interpolado.

### `DiceModal.jsx`

Modal de penalización por fallo.

### `ResetModal.jsx`

Modal visual para reiniciar partida sin usar `confirm()`.

### `Toast.jsx`

Mensajes temporales de eventos, avisos y victoria.

## Datos

### `src/data/tasks.js`

Contiene:

- `PREGUNTAS_DB`
- `RETOS_DB`

### `src/data/gameConfig.js`

Contiene:

- Constantes de juego.
- Poderes.
- Pasos del tutorial.
- Eventos aleatorios.

## Persistencia

### `src/utils/storage.js`

Gestiona:

- Lectura de partida guardada.
- Saneamiento del inventario.
- Guardado de progreso.
- Marcado de tutorial completado.
- Reset de claves propias.

El reset elimina solo:

- `d`
- `m`
- `p`
- `tutorialCompleted`

No usa `localStorage.clear()` para evitar borrar datos ajenos si la app comparte dominio.

