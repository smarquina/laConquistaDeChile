export const MAX_DISTANCE = 50;
export const CHILE_THRESHOLD = 25;
export const DEFAULT_MORAL = 5;
export const DEFAULT_INVENTORY = ['BRINDIS SAGRADO (Perm)'];

export const POWERS = ['INMUNIDAD', 'PISTA GRATIS', 'COMODÍN HOMIE', 'BRÚJULA DE ORO'];

export const VALID_INVENTORY_ITEMS = [...DEFAULT_INVENTORY, ...POWERS];

export const STORY_STEPS = [
  {
    title: 'La misión',
    body: 'La Conquista de Chile es una expedición en forma de juego. El grupo acompaña a Roberto desde Burgos hasta Santiago de Chile superando preguntas, retos y eventos de azar.',
    example: 'Ejemplo: empiezas en 0 / 50. Cada prueba superada acerca la expedición a Santiago; cada fallo puede haceros retroceder.'
  },
  {
    title: 'El mapa',
    body: 'El marcador de progreso es el camino completo. De 0 a 24 la aventura ocurre en Europa, pasando por Burgos y Barcelona. Desde 25 empieza la travesía hacia Chile.',
    example: 'Ejemplo: con 12 puntos verás preguntas de Burgos, tránsito o Barcelona. Al llegar a 25 el caballo cambia por barco y aparecen pruebas chilenas.'
  },
  {
    title: 'Turno de prueba',
    body: 'En cada turno aparece una carta. Puede ser una pregunta con respuesta oculta o un reto que debe interpretarse en directo. El grupo decide si se ha logrado.',
    example: 'Ejemplo: si sale una pregunta sobre la Catedral de Burgos, se responde antes de pulsar VER RESPUESTA. Si sale un reto, hay que ejecutarlo para poder marcar LOGRADO.'
  },
  {
    title: 'Logrado o fallo',
    body: 'LOGRADO suma los puntos de la carta y trae una nueva prueba. Las preguntas suelen valer 1 punto y los retos 2. FALLO hace retroceder 1 punto y abre el dado del reino.',
    example: 'Ejemplo: un reto de Barcelona vale 2. Si estáis en 18 y lo superáis, pasáis a 20. Si falláis, bajáis a 17 y Roberto lanza el dado.'
  },
  {
    title: 'El dado del reino',
    body: 'El dado aparece como castigo al fallar. Primero se pulsa el dado para lanzarlo y luego se toca el modal para cerrarlo. El resultado indica la penitencia.',
    example: 'Ejemplo: si sale 1, 2 o 3, Roberto bebe solo. Si sale 4, 5 o 6, Roberto invita a 3.'
  },
  {
    title: 'Moral y botín',
    body: 'La moral mide el ánimo de la expedición. Puede subir o bajar manualmente o por eventos. Con 8 o más de moral se puede abrir el botín para conseguir un poder, pero cuesta 2 de moral.',
    example: 'Ejemplo: si la moral está en 8 y pulsas BOTÍN, recibes un poder como INMUNIDAD o COMODÍN HOMIE, y la moral baja a 6.'
  },
  {
    title: 'Tiempo y eventos',
    body: 'El reloj de arena sirve para limitar cada turno a 60 segundos. Además, cada pocos aciertos aparece un evento aleatorio que puede ayudar o complicar la expedición.',
    example: 'Ejemplo: una BENDICIÓN sube la moral, BANDOLEROS la baja, un ATAJO SEGURO avanza 1 y un TESORO MAPUCHE puede avanzar 2.'
  }
];

export const EVENTS = {
  eu: [
    { name: 'NIEBLA ESPESA', description: 'Os perdéis en el bosque. Retrocedéis 1 espacio.', distanceDelta: -1 },
    { name: 'BENDICIÓN', description: 'Un cura local bendice vuestra misión. +1 de Moral.', moralDelta: 1 },
    { name: 'POSADA DEL REY', description: 'Encontráis cobijo y buen vino. Moral a tope (+2).', moralDelta: 2 },
    { name: 'BANDOLEROS', description: 'Os roban suministros. -1 de Moral.', moralDelta: -1 },
    { name: 'ATAJO SEGURO', description: 'Un pastor os enseña un camino rápido. Avanzáis 1.', distanceDelta: 1 }
  ],
  cl: [
    { name: 'TORMENTA MARINA', description: '¡Olas gigantes! Roberto invita a una ronda.' },
    { name: 'TESORO MAPUCHE', description: 'Encontráis oro en el río. Avanzáis 2.', distanceDelta: 2 },
    { name: 'ESCORBUTO', description: 'Falta de cítricos en el barco. -1 Moral.', moralDelta: -1 },
    { name: 'DELFINES', description: 'Un grupo de delfines guía el barco. ¡Inspiración! +1 Moral.', moralDelta: 1 },
    { name: 'CALMA CHICHA', description: 'El viento para por completo. El turno se siente eterno. (Repite pregunta)' }
  ]
};
