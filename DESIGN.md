# After the Tide / release 2.0

Player fantasy: survive a drowned archipelago and create a home before restoring contact.

Progression: gather starter resources → axe → spear → camp and water supply → raft → guarded cores on three islands → radio repair → 45-second defense → ending and optional continued survival.

World: three real 3D continuous heightfields with shallow shoreline, hill noise and biome vertex colors. Centers (0,0), (83,-31), (53,65). Water traversal drains stamina without raft. Player has third-person orbit camera, animated limbs, backpack and visible tools. Collisions use simple circular trunk/rock proxies and terrain height; not a rigid-body physics simulation.

Art direction: quiet sea greens, canvas ivory and warm amber; autumn ochre on island two, dark stone and luminous turquoise on island three. All themed geometry is original and generated through model factories in models.js. Static meshes batch by material; harvestable groups remain independently hideable. No production model-generation service was available, so models were authored in code as final stylized meshes.

Assets integrated: humanoid and 4 limb pivots; stone axe; spear; backpack; raft with six logs, ropes, mast and sail; two tree families; berry/fiber bushes; layered rocks; scrap; boars with legs/ears/tusks; stone guardians with emissive core; arch ruins; floating cores; radio mast and dish; wreck and crates; campfire/light; shelter; water collector; sea, shoreline, vegetation and distant silhouettes. No unused mockups count as assets.

Survival: hunger and thirst drain in real game time, faster when sprinting. Depletion damages health. Sprint drains stamina; rest restores it. Swimming drains stamina then health. Food/water restore meters; campfire heals when fed/hydrated. Night increases wildlife chase range and all enemy speed. A shelter skips night at a food/water cost.

Combat: proximity-based melee, a 0.6-second attack cooldown, spear range 4 units, spear damage 30. Guardians have 90 health and require three spear hits. Jumping can avoid attacks. Wildlife avoids campfires; guardians do not. Dead creatures stay dead in the save. Resources return after 150 in-game seconds.

Build placement: 3.5 units ahead of facing, land only, spaced 3 units, maximum 30 structures. Purifier cooldown 35 seconds per session. Pause/inventory/help stop the simulation. Saves validate numeric meters and constrain inventory, positions and construction count.

Final defense: three extra wildlife approach the transmitter, progress advances only within 18 units. Interact with radio using three recovered cores, 8 wood and 6 metal. Free survival continues after success.
