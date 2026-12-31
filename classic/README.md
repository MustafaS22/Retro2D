# RETRO CITY — 3D-pixel-art crime/driving sandbox

A playable, mobile-first top-down crime sandbox in the spirit of angled retro GTA games.
Built with **Vite + TypeScript + Three.js** — no other runtime dependencies, no image assets
(all sprites are generated procedurally on a canvas at startup).

## Run it

```bash
npm install
npm run dev        # http://localhost:5173  (also bound to your LAN, see below)
npm run build      # typecheck (tsc --noEmit) + production bundle in dist/
npm run preview    # serve the production build on port 4173
```

### Preview on your phone

1. Put the phone and the computer on the **same Wi-Fi**.
2. `npm run dev` (it is configured with `--host`). Vite prints a `Network:` URL such as
   `http://192.168.1.23:5173/`.
3. Open that URL in the phone's browser (Safari / Chrome). Rotate to landscape or play portrait.
   On iOS use *Share → Add to Home Screen* for a full-screen, chrome-less launch.

No Wi-Fi access (corporate network, firewall)? Either
- run `npm run build && npm run preview` and expose it with a tunnel
  (`npx cloudflared tunnel --url http://localhost:4173` or `npx localtunnel --port 4173`), or
- upload the `dist/` folder to any static host (Netlify Drop, GitHub Pages, Cloudflare Pages…).
  The build uses relative asset paths (`base: './'`), so it works from a sub-folder.

## Controls

| | Touch | Keyboard / mouse |
|---|---|---|
| Move / steer | floating thumbstick (left side) | `WASD` / arrows |
| On foot | stick = walk in any direction | |
| In a car | stick **X** = steer, **Y** = throttle/brake | `W` gas, `S` brake/reverse, `A`/`D` steer |
| Gas / Brake buttons | `GAS` / `BRAKE` (appear in a car) | `W` / `S` / `Shift` |
| Handbrake (drift) | — | `Space` |
| Enter / exit vehicle | `ENTER` | `E` |
| Attack / shoot | `FIRE` (hold) | `J` / `F` / left-click |
| Switch weapon | `SWAP` | `Q` |
| Camera distance | pinch (right half) or 🔍 button | mouse wheel or `Z` |
| Debug: skip 3 h | — | `N` |

Walk up to any car and press **ENTER** — occupied cars are car-jacked (the driver flees and
the cops care). URL parameter `?time=22` starts the game at 22:00.

## What's in the box

* **Look** — the 3D scene (orthographic camera, ~53° pitch) is rendered into a ~250 px-tall
  offscreen target and upscaled with nearest filtering at an *integer* scale. The camera is
  snapped to whole render pixels so static geometry never shimmers. The upscale pass also draws
  depth-edge outlines, ordered (Bayer) dithering and palette posterisation. Lighting is a custom
  3-step toon shader whose shadows are tinted indigo/purple; building shadows are real-time
  sheared boxes that follow the sun. Buildings in front of the player get a dithered cut-away.
* **Mixed 3D + 2D** — roads, blocks, buildings (procedural lit windows, awnings, neon), ramps
  and vehicles are 3D; pedestrians, police and trees are instanced camera-facing pixel sprites.
* **World** — 7×7 block town: downtown towers, a park with a pond, a stunt park with a
  table-top gap jump and kickers, a parking lot with a Pay 'n' Spray, traffic lights, lamps,
  crosswalks, parked cars.
* **Traffic AI** — cars follow right-hand lanes along an intersection graph, turn at junctions,
  obey the signal cycle, keep distance, brake for pedestrians, panic when hit, reverse out when
  stuck. Pedestrians walk a sidewalk graph, wait for the walk signal, flee from fast cars,
  gunfire and explosions.
* **Vehicles** — arcade handling with lateral grip, handbrake drift, 4 body types + taxi/police,
  wheel steer/spin, ramps and air-time, collision damage, smoke → fire → explosion → wreck.
* **Wanted level** — crimes add heat (stars 1-5). Police cars drive to your last *known*
  position, officers chase on foot, shoot from 2★ (cars from 3★). Break line of sight and stay
  hidden and the stars blink and cool off.
* **Missions** (coloured beacons on the map/radar) — *Pizza Rush* (timed delivery),
  *Big Air* (jump the gap), *Takedown* (wreck the pink sports car), plus the *Pay 'n' Spray*.
* **Day/night** — a full cycle in ~5.6 real minutes: sunrise, day, golden sunset, night with lit
  windows, neon, street-lamp pools, headlight pools and flashing police lights.
* **HUD** — wanted stars, cash, in-game clock, rotating radar minimap, health/vehicle bars.

## Performance notes

* ~20 draw calls per frame: one merged static city mesh, one instanced mesh per vehicle type,
  one for wheels, sprites, trees, shadows, light pools, particles, bullets, beams, signals.
* Every pool (vehicles, pedestrians, particles, bullets, sprite instances) is preallocated;
  the update/render loops write straight into typed arrays and reuse scratch objects — no
  per-frame allocation of vectors/matrices/arrays.
* The internal resolution is tiny (≈ 260×560 on a phone) so fill-rate is negligible, and an
  adaptive governor lowers it further if frames run slow. DPR is capped at 2.
* Entity caps: 96 vehicles, 90 pedestrians/cops, 480 particles, 96 bullets.

## Layout

```
src/
  main.ts            bootstrap + frame loop + adaptive resolution
  game.ts            Game orchestrator, player, combat, camera, explosions
  config.ts          world / camera constants
  core/input.ts      keyboard + touch (floating stick, buttons, pinch, scroll/zoom suppression)
  render/            pixelRenderer (low-res RT + blit/outline/dither), materials & shaders,
                     builder (geometry), sprites (procedural atlas + batch), effects (particles,
                     shadows, glow, beams, signals)
  world/city.ts      layout, static mesh, colliders, ramps, sidewalk graph, signal timing
  entities/          vehicle physics + procedural vehicle models
  systems/           vehicles (traffic/police AI), peds, police (wanted), missions, bullets, daynight
  ui/                hud, minimap
```

No audio yet (all feedback is visual).

## Tropical "Keys" theme

Inspired by the *I Remade GTA 6 as a Retro Game* devlog: the town is an island ringed by a sand beach, a low sea wall and ocean (with piers and boats), lined with palms and red flame trees, pastel low-rise buildings, overhead utility wires, and a bus / garbage truck / pickup in traffic. The HUD follows the reference layout: cash and wanted stars top-right, a square minimap bottom-left on desktop (top-left on touch), and a mission dialogue box with a portrait. Add `?debug` to the URL for a perf overlay.

## "Keys town" rework (reference-video pass)

- **Camera / resolution:** render target raised to 340 px short side (250 on low-end / touch), so the pixel grid is finer like the reference; default zoom shows ~30 world units of height.
- **Map:** 9x9 district map (`DISTRICTS` in `src/world/city.ts`) with beach, marina, suburban gable-roof houses (yards, driveways, mailboxes, picket fences, pools, boats on trailers), trailer park, commercial strip (diner, shops, striped parking lot, sign, bus stop), gas station, downtown core, central park, stunt yard and spray lot. Generators live in `src/world/districts.ts`.
- **Roads:** dashed white centre line and solid white edge lines.
- **NPCs:** 19 outfit variants with front/back/side walk cycles; blue-uniform cops.
- **Daylight:** pinker/purpler golden hour, purple shadows, lit windows and lamps at night.
- **Weapon wheel:** hold Q/Tab (or hold the SWAP button and drag) to open the radial wheel, release to pick; a quick tap still cycles; keys 1-4 select directly. Time slows while it is open.
- **Water:** ocean, marina basins and the park pond use an animated stepped-wave shader with sun glitter that strengthens at sunset.
- **Audio:** fully procedural WebAudio (engine, tyre screech, gunshots, explosions, impacts, siren, cash blip, sea wash); starts on first input, M mutes.
- **Polish:** cleaner post-process (lighter dither, finer colour steps, slight grade + vignette), street trees on downtown sidewalks.
- Not replicated: curved roads (the traffic/collision engine is grid-based) and the video's own art assets.

## Story missions and the big map

23 missions across seven contacts (Brian, Dot, Mike, Jimmy, Vince, Rosa, Dispatch). Walk into a coloured beam at a contact's corner to start; the next unlocked mission of each contact shows on the minimap. Missions chain through prerequisites (e.g. *Final Score* needs *Gas Station Job*, *Sink the Competition*, *Protection Racket* and *Beach Run*). Step types: get in a car, drive to a point (timed), wreck targets, raise/lose wanted stars, stunt-jump, and survive. Progress is saved in `localStorage`. Pay 'n' Spray stays a standing service.

Click/tap the minimap or press **M** for the fullscreen map (game pauses): hub labels, objective blips, cops, mission log with locked/available/done status, and tap-to-set waypoint. **K** toggles mute.

## Latest rework

- **Island map** modelled on a Leonida-style coast: sea, shoals and sand rims, swamp, farmland, port, marina, beach strip and a chain of keys linked by bridges. Roads only exist where the island does.
- **New props**: signal masts with lit lenses, lamps, power poles with wires, hydrants, benches, bus stops, meters. Props never dissolve; only large buildings cut away over the player.
- **Varied houses**: five lot styles (bungalow, modern flat-roof, Spanish villa, deco two-storey, stilt cottage) plus themed shops.
- **Lighting**: soft dithered lamp pools and twin headlight cones instead of flat discs.
- **Missions**: walk up to a contact at their themed building, press E to talk, accept with E. The minimap and big map (M) draw the shortest road route to the objective or a point you pick.
- **People**: new larger sprites with hair styles, shades, jackets, dresses, caps and uniformed police.
