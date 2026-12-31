# ROISTO

*Roisto* is Finnish for villain.

A third-person crime sandbox in chunky 3D pixel art, for the browser. Vite, TypeScript and
Three.js. There are no image, model or sound files: everything is generated in code.

The earlier top-down game is kept in [`classic/`](classic/README.md) and can be opened from the
title menu.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, then bundle both games into dist/
npm run preview    # serve dist/ on port 4173
```

## Controls

| Action | Keyboard and mouse |
|---|---|
| Move, drive | `WASD` |
| Look | mouse |
| Aim, shoot | right button, left button |
| Get in or out, talk, shop, sleep | `F` or `E` |
| Jump, handbrake | `Space` |
| Sprint, nitro | `Shift` |
| Reload | `R` |
| Weapons | `1` to `7`, mouse wheel, `Q` |
| Chase or overhead view | `V` |
| Radio, horn | `X`, `H` |
| Start a race, rampage or taxi shift, open the workshop | `T` |
| Map, pause, mute | `M`, `Esc`, `N` |

Gamepads and touch screens work too. Touch buttons appear on the first tap.

## What is in it

- A city laid out like one: a curved coast road, a roundabout, a ring road, a diagonal avenue, a canal, suburbs and an elevated freeway you can drive on. The map draws a route to the next job.
- Seven story jobs with time medals and replays, four street races, three rampages and taxi shifts.
- A showroom, a garage of cars you own, and a workshop for paint, engine, tyres, armor and nitro.
- Rep levels that unlock cars and guns, and three rolling goals at a time.
- 20 hidden starfish, stunt jumps, gun shops, a spray shop and a safehouse that saves.
- Five wanted levels: officers on foot, pursuit cars, roadblocks and a helicopter with a searchlight.
- Ragdolls, headshots, exploding cars, drifting and nitro.
- Day, night and rain, with neon reflected in wet roads.
- Options for pixel size, look speed, volume, screen shake and reduced flashes.

## How the picture is made

The city is real 3D, drawn at 180 rows. A post pass adds reflections, one-pixel ink outlines and
bloom, then dithers every pixel to a fixed palette of about 80 colours. The result is enlarged with
hard edges. See `src/pipeline.ts`.

## Code map

| File | Job |
|---|---|
| `src/game.ts` | main loop, player, cameras, menus, saving |
| `src/pipeline.ts`, `sky.ts`, `mats.ts` | rendering, weather and time of day, shaders |
| `src/roads.ts` | the street network: curves, junctions, routes |
| `src/city.ts`, `props.ts`, `signs.ts`, `collide.ts` | the city and its collision |
| `src/cars.ts`, `traffic.ts` | car physics, traffic and signals |
| `src/people.ts`, `crowd.ts`, `police.ts`, `combat.ts` | characters, crowds, police, weapons |
| `src/missions.ts` | jobs, taxi shifts, the race loop |
| `src/career.ts` | rep, goals, medals, garage, street races, rampages |
| `src/hud.ts`, `input.ts`, `audio.ts`, `fx.ts` | interface, controls, sound, particles |
