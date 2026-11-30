# Release 2.0 verification

Passed:
- JavaScript module syntax.
- `node test.mjs`: save input validation, inventory costs and atomic failure, all three biome heights and landmarks, all 12 model factories, actor limbs, batching geometry and finite vertices.
- `node integration-test.mjs`: initializes actual game code with a stub renderer/DOM, then exercises movement, gathering five resource types, axe/spear/raft crafting, all three building recipes, automatic raft boarding, fighting all guardians, collecting three cores, radio repair, defense countdown, ending, pause/resume, inventory and starvation death. This is simulation evidence, not GPU render evidence.
- Public source and GitHub Pages deployment verified.

Browser testing:
The cloud test browser disables WebGL (GL_RENDERER Disabled). The game now falls back to a lower resolution, flat-shaded software renderer of the same perspective 3D meshes. It has no GPU shadows and shorter rendering distance. Primary WebGL rendering, GPU performance, audio listening and physical touch-device behavior remain unverified on user hardware.

Observed in published compatibility-mode browser after release:
- Nonblank 3D menu and third-person gameplay screenshots inspected; terrain, water, trees, resource meshes, wreck and animated survivor visible.
- Began a new game, gathered fiber (+4), wood (+4), stone (+3); opened inventory and crafted axe. Verified exact resource subtraction (wood 4→1, stone 3→1, fiber 4→2) and crafted-state button.
- Movement and jump exercised; pause and manual-save success confirmed through live UI.
- Compatibility mode is substantially slower in this test environment and lacks hardware shadows. GPU rendering remains unverified here.
