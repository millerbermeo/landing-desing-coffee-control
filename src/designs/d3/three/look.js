// Hacia dónde mira el grano de la tarjeta de fique: distancia del cursor a la
// tarjeta, de −1 a 1. motion.js la escribe y la escena la lee. Sin cursor
// (`on: false`) el grano da vueltas despacio. `scroll` suma giro al desplazarse.
export const look = { x: 0, y: 0, on: false, scroll: 0 }
