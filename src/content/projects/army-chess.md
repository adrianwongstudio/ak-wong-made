---
title: Army Chess
year: 2026
client: Personal project
category: Web Application
stack: [JavaScript, Three.js, Cloudflare Workers, Durable Objects]
liveUrl: https://armychess.akwongmade.com
thumb: /media/army-chess/title.jpg
featured: false
hasCaseStudy: true
order: 5
teaser: >
  An online version of Luzhanqi (军棋), the Chinese board game where you can't see your
  opponent's ranks. Play the computer or send a friend a room link. The whole game is in
  English and Chinese, on a computer or a phone.
blocks:
  - chapterTitle: The game
    image: /media/army-chess/menu.jpg
    caption: Choosing a game
    body: >
      Each player commands a hidden army and tries to capture the other's flag. There are four
      game sizes, from 10 pieces to the full 25, so beginners can learn a few pieces at a time.

  - image: /media/army-chess/setup.jpg
    caption: Setting up
    body: >
      Where you put your pieces matters as much as how you move them. Tap two pieces to swap
      them, or start from one of six classic setups.

  - chapterTitle: Playing a match
    image: /media/army-chess/moves.jpg
    caption: Where the Field Marshal can go
    body: >
      Pick a piece and the board lights up every place it can move, with possible attacks in
      red. Nobody has to memorise the railway and camp rules before a first game.

  - image: /media/army-chess/battle.jpg
    caption: A battle in the arena
    body: >
      When two pieces meet, they face off in the middle of the board and the lights show who
      won. The opponent's rank stays hidden, so you have to work it out from the result.

  - image: /media/army-chess/phone.jpg
    caption: The Chinese version on a phone
    body: >
      One tap switches the language, even in the middle of a game. On a phone, the board sits
      above the controls.

  - chapterTitle: Behind the screen
    body: >
      The board is drawn in 3D with Three.js. In an online game, a Cloudflare server holds both
      armies and sends each player only what they're allowed to see, so looking inside the web
      page won't reveal the other side. The computer opponent follows the same rule and plays
      without knowing your ranks.
---
