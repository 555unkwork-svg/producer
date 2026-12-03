# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS without framework, installable PWA (manifest + service worker), card data in `cards.json`. Already built; see README.md.

## Users

Adults (18+), Spanish-speaking, playing on their phone in short sessions (5–10 minutes: commute, queues, before sleep). Content is crude: violence and hard moral dilemmas, relieved by black humour.

## Product Purpose

«Último Refugio» (working title) is a card-based decision game set in a zombie apocalypse. The player leads a shelter; each card is a person or event asking for a decision, answered by swiping left or right. Four resources (Comida, Defensas, Moral, Medicina) must stay between 0 and 100; either extreme kills the leader. Success: players die often, laugh and wince, and come back to discover more deaths, endings and character arcs.

## Positioning

The leader dies but the shelter continues: a living character inherits command (legacy), laws escalate from reasonable to authoritarian, and decisions leave marks that resurface days later. Serious survival drama punctuated by black-humour characters (Kevin the influencer, Don Ramiro and his tomatoes, Gerardo the zombie in a tie).

## Operating Context

One-handed portrait play on a phone; swipe or tap two buttons; arrow keys on desktop. Works offline once installed. Full game design in `docs/DISENO.md`.

## Capabilities and Constraints

- ~40 cards today, target 150–200; ~20 recurring characters plus events.
- Illustrations for characters and scenes will be AI-generated (SpriteCook plugin installed), so the art style must stay coherent across many generated images.
- Spanish only.
- Undecided: final name.

## Brand Commitments

Tone: mostly serious with black humour. Resources and their icons: 🥫 Comida, 🛡️ Defensas, ❤️ Moral, 💉 Medicina (icons may be redrawn).

## Evidence on Hand

Playable MVP (`index.html`, `game.js`, `engine.js`, `cards.json`). Art direction explorations in `docs/arte/`. No players, reviews or press yet: do not fabricate any.

## Product Principles

1. Every card is a real dilemma: neither side is free.
2. Humour relieves tension, never undercuts the serious arcs.
3. Death is content, not failure.
4. The look must stand out in a store screenshot or a short social video.
