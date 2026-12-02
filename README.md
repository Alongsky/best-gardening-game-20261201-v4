# Sunny Patch — a gardening game

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/Alongsky/best-gardening-game-20261201-v4/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/Alongsky/best-gardening-game-20261201-v4/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

Grow a garden through 28 days of seasons in **Sunny Patch**, a complete
gardening game that runs from static files — no build step, no network.

## How to play

- **Plant**: click a seed packet, then click an empty bed. Keys 1–8 pick seeds.
- **Water**: take the watering can (W) and click beds. Soil moisture carries
  between days — dry beds stall, so water every day.
- **Harvest**: click a ripe bed (gold glow). Harvests fill your basket and
  make compost.
- **Sell**: the market reprices every morning and one crop pays double —
  click a basket row or SELL ALL when the price is right.
- **Rotate**: planting the same crop family twice in a row drains a bed's
  fertility stars; rotating crops (and compost) restores them.
- **Level up**: harvests earn XP. Corn unlocks at level 2, blueberry at 3.
- **Pests & visitors**: bugs eat growth until clicked away; bees pollinate,
  ladybugs eat pests, birds steal ripe crops — unless your scarecrow stands guard.
- **Streaks**: watering at least one bed a day builds a growth streak.
- **Seasons**: 28 days — Spring, Summer, Autumn, Winter. Crops grow 1.5×
  in season and yield +1; only hardy crops (carrot, pumpkin) grow in winter.
- **End the day**: Space or the END DAY button. Rain waters free, storms
  soak everything and blow in compost.

## Run it

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome. `?scene=cover|plant|harvest|autumn` opens a staged garden (used for
the screenshots).

## Files

- `game/index.html`, `game/style.css` — page shell
- `game/src/config.js` — crops, seasons, prices, levels
- `game/src/rng.js` — deterministic daily rolls
- `game/src/state.js` — the garden state
- `game/src/soil.js` — moisture + fertility (crop rotation)
- `game/src/weather.js` — rain, storm, snow
- `game/src/market.js` — fluctuating prices, daily favourite
- `game/src/visitors.js` — bee, ladybug, bird, scarecrow
- `game/src/pests.js` — bugs that eat growth
- `game/src/progress.js` — XP, levels, daily goals
- `game/src/plants.js` — growth and harvest math
- `game/src/actions.js` — plant, water, harvest, sell, end day
- `game/src/render.js` — all canvas drawing
- `game/src/input.js` — mouse + keyboard
- `game/src/scenes.js` — title, garden, demo gardens
- `game/src/main.js` — boot + game loop
- `main.ts` — hand-in program (writes `/output` + `dossier.json`)

Built for the [best gardening game bounty](https://make.fun/bounty/best-gardening-game-20261201-2200) on make.fun.
