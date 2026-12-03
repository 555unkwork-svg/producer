# Último Refugio (nombre provisional) — Documento de diseño

PWA de decisiones por cartas (deslizar izquierda / derecha) ambientada en un apocalipsis zombie.
Tono: **mezcla** — dramático y duro, con cartas de humor negro para soltar tensión.
Idioma: español. Estilo visual: minimalista con emojis/iconos.

---

## 1. Bucle de juego

1. Aparece una carta: un personaje + una petición/situación.
2. El jugador desliza ← o →. Al mantener el dedo, unos puntos indican qué barras cambiarán (no cuánto).
3. Se aplican efectos, se activan/desactivan *marcas* (flags) y avanza el tiempo.
4. Si una barra llega a 0 o a 100 → muerte del líder → **Legado**.

**Duración objetivo:** partida corta (5–10 min ≈ 40–80 cartas). Morir a menudo es parte del juego; la
profundidad está en el legado y en descubrir finales.

**Tiempo:** cada carta = 1 día. Etapas (cambian el mazo disponible):

| Etapa | Días | Sabor |
|---|---|---|
| El Brote | 1–15 | Caos, gente en la puerta, decisiones a ciegas |
| Asentamiento | 16–40 | Organizar, primeras leyes, expediciones |
| Invierno | 41–60 | Escasez, frío, enfermedades |
| Reconstrucción | 61+ | Política, otros grupos, la verdad del brote |

**Horda:** cada 15 días llega una carta de asedio cuyo resultado depende de 🛡️ Defensas.

---

## 2. Recursos (pendiente de confirmar si se cambia alguno)

| Recurso | En 0 | En 100 |
|---|---|---|
| 🥫 Comida | Hambruna, el grupo se disuelve | Otros grupos te saquean |
| 🛡️ Defensas | La horda entra | Golpe militar de Molina |
| ❤️ Moral | Motín | Imprudencia: salen sin cuidado y mueren |
| 💉 Medicina | Brote interno | Bandas te asaltan por los fármacos |

Alternativas propuestas: Munición, Combustible, Cordura (del líder), Infección (barra inversa).

---

## 3. Elegir refugio (primeras cartas)

Las 2–3 primeras cartas de una partida nueva deciden el refugio. Cada uno cambia los recursos
iniciales y añade un mini‑mazo propio.

| Refugio | Ventaja | Problema | Cartas propias (ejemplos) |
|---|---|---|---|
| 🛒 Centro comercial | +Comida inicial | Mucha entrada que defender | Escaleras mecánicas como trampa; la tienda de mascotas; Kevin quiere grabar en la tienda de electrónica |
| 🏫 Escuela | +Moral | Muchos niños que proteger | Clases o trabajo; el gimnasio como enfermería; el timbre atrae zombis |
| 🚇 Metro | +Defensas | Oscuridad, túneles | Ruidos en el túnel 3; otra estación habitada; inundación |
| 🌾 Granja | Comida estable | Aislada, poca medicina | Don Ramiro y sus tomates; cosecha vs. vigilancia; los Cuervos codician la tierra |

---

## 4. Sistemas

- **Marcas (flags):** las decisiones dejan marcas que habilitan cartas futuras.
  Ej.: `entro_desconocido_mordido` → 8 días después: «Alguien grita en el dormitorio».
- **Leyes** (inspirado en la escalada moral de *Frostpunk*): algunas cartas proponen leyes que
  quedan activas y cambian el mazo. Ej.: «Vigilancia nocturna» → «Toque de queda» → «Juicios públicos» → «Ejecuciones».
  Cada paso es razonable por sí solo; el jugador descubre tarde en qué se ha convertido.
- **Expediciones:** una carta envía a alguien fuera; el resultado llega N cartas después (vuelve con botín, herido, mordido o no vuelve).
- **Mordida del líder:** estado especial; cuenta atrás de X días salvo que Inés tenga suero.
- **Eventos aleatorios** (inspirado en los *curveballs* de *State of Decay 2*): apagón, plaga de ratas,
  tormenta, ola de calor (los cadáveres se pudren y huelen), lluvia de ceniza.
- **Personajes vivos/muertos:** cada personaje tiene estado; si muere, sus cartas salen del mazo.

---

## 5. Legado

Al morir el líder:
1. Pantalla de muerte con texto propio + entrada en el **Diario**.
2. El nuevo líder es un personaje vivo (si Molina hereda: +Defensas, cartas autoritarias más frecuentes;
   si Inés: +Medicina; si Tomás: +Moral, la secta crece…). Si no queda nadie → un recién llegado.
3. Persisten: refugio, personajes muertos, leyes, marcas de arcos largos.
4. Se reinician: barras (a 50 ± modificadores), etapa.

El **Diario** guarda muertes y finales descubiertos (objetivo coleccionable).

---

## 6. Personajes

### Núcleo
| Personaje | Rol | Tono | Arco |
|---|---|---|---|
| **Dra. Inés** | Médica | Serio | Investiga la cura; pide sujetos de prueba. ¿Hasta dónde la dejas llegar? |
| **Lucía (12)** | Huérfana, posible inmune | Emotivo | Clave de la cura. Protegerla o entregarla a la ciencia |
| **Sargento Molina** | Exmilitar | Serio | Leal si le das poder moderado; golpista si se lo das todo o lo humillas |
| **Padre Tomás** | Sacerdote | Inquietante | Consuelo → sermones → secta «Los Purificados» |
| **La Voz** | Emisión de radio | Misterio | Promete una Zona Segura. ¿Refugio real, trampa o experimento? |
| **Los Cuervos** | Grupo rival | Amenaza | Comercio, alianza, tributo o guerra |

### Humor
| Personaje | Gag |
|---|---|
| **Kevin** | Influencer que sigue «grabando contenido» sin internet. Pide comida «para sus seguidores» |
| **Don Ramiro** | Abuelo gruñón; solo quiere a sus tomates. Muerte posible: atragantado con un tomate |
| **Firulais** | El perro. Sus cartas solo dicen «¡Guau!» y las opciones son «Acariciar» / «Acariciar mucho» |
| **«Rata»** | Mercado negro; vende cosas absurdas («un zombi en buen estado, poco uso») |
| **Doña Carmen** | Cocinera y radio‑chismes del refugio; sabe todo de todos |
| **Gerardo** | Un zombi encadenado que alguien quiere conservar «como mascota». Lleva corbata |

### Nuevos (para ampliar)
| Personaje | Rol | Arco |
|---|---|---|
| **Marta** | Mecánica | Arregla el generador y una furgoneta → habilita expediciones lejanas y la ruta a la Zona Segura |
| **Profesor Benítez** | Científico de un laboratorio cercano | Sabe el origen de la Fiebre Gris; conecta los arcos de la cura y de La Voz |
| **El Exalcalde** | Político | Exige recuperar «su autoridad»; ofrece legitimidad a cambio de privilegios |
| **Los gemelos Ortiz** | Saqueadores adolescentes | Roban al refugio; castigarlos, adoptarlos o usarlos de espías |
| **La Sombra** | Francotirador desconocido | Vigila el refugio; a veces dispara a zombis, a veces a ti. ¿Quién es? |

---

## 7. Arcos y eventos (borrador)

Inspirados en dilemas típicos del género (Telltale *The Walking Dead*, *This War of Mine*, *Frostpunk*,
*State of Decay*), reescritos con contenido original.

### Dilemas clásicos
- **El mordido que lo oculta:** un recién llegado lleva la manga bajada. ← Registrarlo (−Moral) / → Confiar (marca → brote días después).
- **Niños en la puerta:** piden ayuda para su padre herido fuera. ← Enviar a alguien (riesgo) / → Cerrar la puerta (−Moral, marca de culpa).
- **Solo puedes salvar a uno:** asedio; Molina y Marta atrapados en lados opuestos.
- **Antes de que se convierta:** alguien querido ha sido mordido y te pide que acabes con él.
- **Robar a los vecinos:** una pareja de ancianos tiene una despensa llena.
- **Racionar:** ¿más comida a los que trabajan o a los niños?
- **Abandonar a un herido** en una expedición para que el resto vuelva.

### Arco de la cura (Inés + Lucía + Benítez)
1. Inés detecta que Lucía no enfermó tras un arañazo.
2. Pide muestras de sangre (−Medicina, +marca `lucia_muestras`).
3. Benítez aparece: su laboratorio tiene equipo.
4. Expedición al laboratorio (Marta + furgoneta).
5. Dilema final: el proceso pondría en peligro a Lucía. ← Sacrificarla (final «La cura, a un precio») / → Protegerla (final alternativo más largo).

### Arco de La Voz (Zona Segura)
1. La radio repite coordenadas.
2. Pistas contradictorias: un superviviente dice que «allí desaparece la gente».
3. Benítez reconoce la voz: es de su antiguo jefe.
4. Final: ir (¿salvación o trampa?) o emitir tu propia señal y fundar tu ciudad.

### Arco de los Cuervos
Comercio → robos → ultimátum. Finales: alianza, conquista, tributo eterno o masacre.

### Arco de la secta (Padre Tomás)
Misas → «los mordidos son castigados» → ritual → los Purificados piden «entregar» a los infectados a la horda.
Muerte posible: sacrificado por tu propio refugio.

### Arco de Molina (poder)
Pide armas → patrullas → leyes → si Defensas llega a 100 o le das todas las leyes duras: golpe.
Si hereda el liderazgo: el juego se vuelve más autoritario.

### Humor (ejemplos de cartas)
- Kevin: «¿Me das una lata de atún? Es para un *unboxing*.»
- Rata: «Vendo mapa de la Zona Segura. Dibujado por mí. Con mucho cariño.»
- Gerardo (zombi con corbata) «firma» un contrato de no agresión.
- Don Ramiro declara la independencia de su huerto.
- Firulais trae un brazo. No es de nadie del refugio. Esperemos.

---

## 8. Finales

**Muertes por recurso (8):** una por cada barra en 0 y en 100.
**Muertes especiales:** mordido por quien dejaste entrar; traicionado por Molina; sacrificado por la secta;
tiroteado por La Sombra; atragantado con un tomate; «aplastado por las escaleras mecánicas» (centro comercial).
**Finales verdaderos:** 🧪 La cura · 📻 La Zona Segura (dos versiones) · 🏙️ Nueva ciudad · 👑 Tirano del páramo · 🐕 Final secreto de Firulais.

---

## 9. Técnico

- HTML + CSS + JS sin framework; deslizamiento con *pointer events*.
- `cards.json`: datos de cartas (texto, personaje, opciones, efectos, condiciones, marcas).
- `localStorage`: partida, legado y diario.
- `manifest.json` + *service worker*: instalable y jugable offline.
- Hosting: GitHub Pages.

Formato de carta (borrador):
```json
{
  "id": "mordido_oculto",
  "personaje": "Desconocido",
  "emoji": "🧥",
  "texto": "Un hombre pide entrar. Lleva la manga bajada y suda mucho.",
  "requiere": { "etapa": ["brote"], "sin_marca": ["desconocido_resuelto"] },
  "izq": { "texto": "Registrarlo", "efectos": { "moral": -10 }, "marca": ["desconocido_resuelto"] },
  "der": { "texto": "Dejarlo pasar", "efectos": { "moral": 5 }, "marca": ["desconocido_resuelto", "mordido_dentro"], "programa": { "carta": "grito_dormitorio", "en_dias": 8 } }
}
```

## 10. Fases

1. **MVP:** motor de cartas, 4 barras, elegir refugio, ~30 cartas, muerte, reinicio, PWA instalable.
2. **Progresión:** etapas, marcas, cartas programadas, hordas, leyes, expediciones.
3. **Contenido:** 150–200 cartas, arcos, finales.
4. **Meta:** legado, diario, logros.
5. **Pulido:** sonido, vibración, animaciones, publicación.

## Pendiente de decidir
- ¿Se cambia algún recurso?
- Nombre definitivo.
