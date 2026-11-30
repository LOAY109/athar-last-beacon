# أثر: المنارة الأخيرة

An original Arabic browser adventure. Restore five floating islands by collecting light shards, evading shadow guardians, and activating each beacon.

## Play
https://LOAY109.github.io/athar-last-beacon/

- Move: WASD / arrows; mobile: virtual joystick.
- Dash: Space. Costs 35% energy and briefly protects the player.
- Light pulse: E. Costs 50% energy and stuns nearby guardians.
- Pause: Escape / top pause button.
- Five chapters, 3–7 shards and 1–5 guardians per chapter, three hearts, regenerating energy, local progress and best score.
- Music and effects start after a user interaction. Sound can be muted.

## Run locally
Open index.html directly, or run `python -m http.server 8080` and open http://localhost:8080.
No dependencies, compilation, API keys, paid services, analytics, ads, or remote assets.

## Files
`index.html`: Arabic accessible DOM menus and HUD. `style.css`: responsive layout and touch controls. `game.js`: Canvas 2D isometric geometry, simulation, collision, progression, synthesized Web Audio, save data. `icon.svg`: original icon.

## Art & audio
All geometry, characters, trees, ruins, particles, icon, music and effects are original procedural work included in source. The world uses stylized isometric low-poly shapes rendered in Canvas, not external 3D model files. No voice narration. No third-party assets or dependencies.

## Persistence and privacy
Progress, best score and mute preference are stored only in this browser's localStorage. Clearing browser data removes them. No account or server is needed. Chapters can be retried without losing the last unlocked chapter.

## Hosting
GitHub Pages serves this static public repository without a paid server. Hosting remains subject to GitHub's normal free usage limits. Licensed under MIT; see LICENSE.
