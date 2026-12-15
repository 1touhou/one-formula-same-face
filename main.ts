import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MARA VOSS, 34 — SAME FACE
FACE (verbatim): long oval face, wide-set amber eyes, low straight black brows, narrow nose/bridge bump, thin upper/full lower lip, mole left cheekbone, warm-olive skin, nose freckles, black chin bob, centre part, right-ear tuck.
STYLE+LIGHT (verbatim): matte gouache, dry-brush grain; palette ink-navy/ochre/rust/bone/sage only; warm key left 45°, shadows right, cool-blue rim right, low contrast, single light.
TEMPLATE: [FACE]+[STYLE+LIGHT]+[SCENE]+pose:[POSE=3/4, chin level]+wardrobe:[WARDROBE=rust coat]+camera:[CAMERA=waist-up 85mm eye-level]; no photo/filter/symmetry/neon/3D.
SCENES: 1 rainy tram, ochre umbrella; 2 greenhouse, seedlings; 3 night bakery, bone apron — mole/bob/freckles, left key, blue rim, 5 colours hold in all.
CHECK, reject if: mole not left-only; eyes not wide-set/brows not low; part/tuck moved; shadows/rim not right; >5 colours (creep); airbrushed, no grain; not 5 fingers/hand. Swap brackets only; drift? restore locks, not scene.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
