# Último Refugio (nombre provisional)

Juego de decisiones por cartas (desliza ← / →) en un apocalipsis zombie. PWA instalable y jugable sin conexión.
Diseño completo en [`docs/DISENO.md`](docs/DISENO.md).

## Jugar en local
```sh
npm start          # sirve en http://localhost:8000
npm test           # valida las cartas y simula 2000 partidas
```

## Añadir cartas
Edita `cards.json` (formato en `docs/DISENO.md` §9) y ejecuta `npm test`.
Antes de publicar, sube `VERSION` en `sw.js` o los jugadores seguirán viendo la versión vieja.

## Publicar
GitHub → Settings → Pages → *Deploy from a branch* → elige la rama y la carpeta `/ (root)`.
