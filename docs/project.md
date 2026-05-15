# Proyecto

## Objetivo

El proyecto implementa un juego social para smartphone llamado **La Conquista de Chile**. La experiencia está pensada para una partida guiada en grupo, con una estética de estrategia medieval inspirada en juegos históricos como Age of Empires.

El jugador o grupo avanza por una ruta de 50 puntos desde Burgos hasta Santiago de Chile. Para avanzar debe superar preguntas, entrevistas, retos físicos/sociales y eventos de azar.

## Características principales

- Aplicación React de una sola página.
- Diseño mobile-first, pensado para ejecutarse principalmente en smartphone.
- Tutorial inicial obligatorio para partidas nuevas.
- Pantalla inicial con imagen a pantalla completa.
- Progreso persistente en `localStorage`.
- Preguntas y retos por fases geográficas.
- Sistema de moral.
- Inventario de poderes.
- Dado de penalización para fallos.
- Temporizador de turno.
- Eventos aleatorios durante la expedición.
- Estado final de victoria al alcanzar `50 / 50`.
- PWA con manifest y service worker.
- Preparado para Firebase Hosting.

## Stack

- React
- Vite
- Firebase Hosting
- Service Worker nativo
- CSS propio sin framework visual externo

## Estructura principal

```text
.
├── docs/
├── public/
│   ├── assets/
│   ├── manifest.webmanifest
│   └── service-worker.js
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── firebase.json
├── index.html
├── package.json
└── vite.config.js
```

