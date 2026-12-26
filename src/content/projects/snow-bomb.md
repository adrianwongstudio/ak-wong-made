---
title: Snow Bomb
year: 2026
client: Personal project
category: Web Application
stack: [Python, JavaScript, HTML Canvas, WebSockets]
liveUrl: https://snowbomb.akwongmade.com
thumb: /media/snow-bomb/home.jpg
featured: false
hasCaseStudy: true
order: 4
teaser: >
  An online arena game for up to four players. Snowmen plant exploding snowballs, and the last
  one standing takes the round. Friends join with a four-letter room code or an invite link, on
  a computer or a phone, with nothing to install.
blocks:
  - chapterTitle: The game
    image: /media/snow-bomb/title.jpg
    caption: The first screen
    body: >
      Type a name and open a room. There's no account to create and no app to download.

  - image: /media/snow-bomb/lobby.jpg
    caption: The waiting room (sample names)
    body: >
      The host shares the room code or an invite link, picks an arena and can split four players
      into two teams. The controls are listed on the same screen, so new players don't have to
      ask.

  - image: /media/snow-bomb/power-ups.jpg
    caption: Power-ups hidden in snowdrifts
    body: >
      Eight pick-ups change how a round plays, from faster skates to a glove that throws
      snowballs. One of them, the frozen skull, is a trap.

  - chapterTitle: Playing a match
    image: /media/snow-bomb/round-end.jpg
    caption: The end of a round
    body: >
      Bursting snowballs leave frost behind, and you slide faster on frost you made. After 75 seconds
      icicles start creeping in, so a round can't stall.

  - image: /media/snow-bomb/phone.jpg
    caption: The phone layout
    body: >
      Phones get a thumb pad and a Plant button on either side of the arena, so phone and
      keyboard players can share a match.

  - chapterTitle: Behind the screen
    body: >
      A Python server sends each browser the state of the round over a WebSocket, and the arena
      is drawn on an HTML canvas. A dropped player reconnects to the same seat. Sound can be
      switched off, and a "Less motion" setting removes movement that is only for show.
---
