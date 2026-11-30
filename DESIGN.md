# Design / release 1.0
Fantasy: carry the last light across a fractured archipelago. Five authored story chapters lead to a resolved ending.
Loop: explore an island → collect all light shards → avoid/stun guardians → return to central beacon → next chapter. Failure: three hits; retry current chapter. Final chapter ends the story and records a best score.
Camera: fixed isometric projection, responsive fit. Visual language: slate ocean, desaturated jade stone, ivory traveler, gold pickups, mint light, violet guardians. Geometry is intentionally low-poly and original. No downloaded art.
Audio: original pentatonic ambient sequence, pickup, dash, pulse, damage and completion sounds synthesized with Web Audio, user gesture gated.
Asset inventory: player cloak and mask; shadow guardian with glowing eyes; floating tiled island and exposed rock sides; geometric evergreen; stone ruin; beacon pedestal and rotating-light illusion; floating gold crystal; particle effects; SVG app icon. All are integrated runtime primitives except icon.svg. No missing production asset or paid provider.
Controls: screen-relative arrows/WASD; touch joystick; dash Space; pulse E; pause Escape. Mobile action buttons remain outside central gameplay area. Automatic pause on focus loss.
Scoring: each chapter max(100,1000−rounded seconds×4)+hearts×150. A resumed journey records points earned during the resumed session, rather than restoring previous-session chapter scores.
Persistence: unlocked chapter, best complete-session score, muted setting. No backend.
