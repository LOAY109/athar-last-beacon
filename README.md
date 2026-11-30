# بعد المدّ — After the Tide

A free, single-player **3D survival game** for desktop and touch browsers. Rebuilt from the original Athar prototype following user feedback.

**Play:** https://loay109.github.io/athar-last-beacon/

You wake beside a wrecked boat after a flood. Explore three islands, gather wood/stone/fiber/berries/scrap, craft an axe, spear and raft, establish a camp, recover three guarded cores and repair the coastal transmitter. Defend the signal to finish the story; continue in survival mode afterwards.

## Included
- Real WebGL 3D heightfield terrain, third-person orbit camera, animated character with backpack and equipped tools.
- Coastal green island, autumn amber island, volcanic ash island, open water and automatic raft boarding.
- Hunger, thirst, health, stamina, running, jumping, swimming and drowning.
- Resource gathering, regenerating resource nodes, inventory, eight recipes, axes and spears.
- Placeable campfires, shelters and water collectors. Fire repels wildlife and heals a fed player. Sleep through the night in a shelter.
- Animated wildlife and stone guardians, melee combat, loot, day/night cycle, enemy aggression at night.
- Three guarded cores, radio repair, final defense and an ending with optional endless survival.
- Arabic UI, objectives, minimap, touch joystick, drag camera, sound toggle, quality toggle.
- Original synthesized ocean ambience and action sounds; local autosave every 20 seconds and manual save.

## Controls
WASD/arrows: move. Drag: camera. E/hold: gather or interact. F/click: attack. Space: jump. Shift: sprint. I/B: inventory and crafting. Q: eat. R: drink. Escape: pause.
On touch: joystick to move, drag empty screen to turn camera, buttons to gather, attack, jump, run; bottom buttons for inventory and supplies. Landscape is recommended.

## Run
Run `python -m http.server 8080` and open http://localhost:8080. ES modules require HTTP; opening index.html via file:// is unsupported. No npm install or build is required.

Run checks with `node test.mjs`. Node 18+ is sufficient.

## Art and engine
Original stylized low-poly 3D models are generated from reusable indexed geometry in models.js: animated survivor, equipped axe/spear, raft/sail, trees/palms, bushes, rocks, salvage, boars, guardians, ruins, transmitter, wreck, shelter, water collector, campfire. These are actual 3D meshes with perspective, lighting and shadows, not sprites or 2D isometric drawings. Static geometry is batched in optimize.js. There are no external art assets, paid APIs or accounts.
Three.js r160 is vendored in three.module.js under MIT; its required copyright notice is included in THREE-LICENSE.txt. Project source uses the repository MIT license. Internet is needed to load the hosted page initially; all runtime files then come from this repository. No remote CDN dependency, server backend, analytics or paid subscription.

## Saves
Saves stay in this browser under after-tide-v2. An old Athar save is separate. New game begins a new save after the story confirmation. Death can restore the most recent live autosave. Clear browser data to erase saves. Audio preference is stored separately. The game is single-player and has no cloud sync.

## Scope
Three finite handcrafted biome regions populated deterministically; not an infinite world or multiplayer title. Art is intentionally stylized. See QA.md for verified behavior and remaining test limits.

## Graphics compatibility
WebGL is the primary renderer. If unavailable, compat.js projects and flat-shades the same 3D scene using Canvas; this fallback has lower performance, shorter view distance and no GPU shadows. Prefer a browser/device with working WebGL. A quality button reduces resolution and disables shadows on the GPU path.

The published compatibility path has been visually checked. Gathering, inventory, crafting and saving were exercised through the live browser. The complete campaign was checked in simulation with a stub renderer; it has not had a full manual playthrough or physical mobile-device test.
