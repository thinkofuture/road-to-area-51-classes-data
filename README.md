# Road to Area 51 Classes Data & Convoy Squad Solver (Dec 2026)

Machine-readable dataset (`JSON` & `CSV`) and zero-dependency ESM squad/unlock solver for all **15 classes** (Update 1) in Roblox **Road to Area 51** — powering the interactive web companion at **[bylab.app/road-to-area-51-tier-list](https://bylab.app/road-to-area-51-tier-list/)**.

> **Interactive Web Tool:** Drag & drop your own custom tier list, compare **Overall / Solo / 4-Player Squad** modes, check 4-seat Convoy Truck coverage, share squad links, and export 1600×1000 Discord / 1200×675 Squad PNG cards at **[https://bylab.app/road-to-area-51-tier-list/](https://bylab.app/road-to-area-51-tier-list/)**.

![Road to Area 51 Class Tier List Preview](assets/tier-list-preview.png)

## All 15 Classes (Update 1 · Verified Dec 16, 2026)

| Class | Cost | Role | Overall | Solo | 4P Squad | Core Ability |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- |
| **Grey** | Beat Game | Stealth | **S** | **S** | **S** | Aliens ignore you until provoked + Night Sight |
| **Medic** | 75 Stamps | Support | **S** | B | **S** | 2× revive & heal speed + 2 starting Medkits |
| **Trucker** | 250 Stamps | Driver | **S** | A | **S** | -30% truck fuel burn, +10 speed, free Gas Can |
| **Tinfoil** | 250 Stamps | Anti-Alien | **S** | **S** | **S** | Alien wall-scan, better Alien Tech, -25% alien dmg |
| **Rocket Scientist** | 750 Stamps | Space Key | **S** | A | **S** | Unlocks the secret Rocket / Grey Matter Moon Ending & Space Alien weapons |
| **Speedster** | 400 Stamps | Speedrun | **S** | **S** | A | High movement & travel speed boost (+20% truck fuel burn) |
| **Lazarus** | 500 Stamps | Clutch | A | **S** | A | 1× automatic shockwave self-revive per run |
| **Juggernaut** | 500 Stamps | Tank | B | C | B | Starter 50% DR & knockback immune (mid-game armor matches 50% DR; -10% speed) |
| **Sharpshooter** | 250 Stamps | DPS | A | A | A | +25% headshot damage + Scout Rifle (4× Scope) |
| **Scavenger** | 175 Stamps | Loot | A | **S** | A | Loot wall-vision, +5 inventory slots, Crowbar |
| **Hustler** | 250 Stamps | Economy | A | A | A | 1.5× trading post value + 100 starting cash |
| **Mechanic** | 75 Stamps | Upgrades | B | **S** | B | -25% truck upgrade scrap cost + 25 starting scrap |
| **Firebug** | 175 Stamps | Crowd DPS | B | B | B | 3 refilling Molotovs & 2× burn damage |
| **Vampire** | 375 Stamps | Sustain DPS | **S** | **S** | A | Gunshots & melee hits both trigger lifesteal (late-game boss sustain) |
| **Survivor** | Free | Starter | C | C | C | Baseline default starter class |

## Best 4-Player Convoy Loadout (750 Stamps Total)

![Road to Area 51 4-Player Convoy Loadout](assets/convoy-squad-preview.png)

- **Seat 1 (Driver):** `Trucker` (250 Stamps) — fuel economy & highway speed
- **Seat 2 (Shotgun):** `Medic` (75 Stamps) — 2× revives & medkits
- **Seat 3 (Rear Left):** `Tinfoil` (250 Stamps) — alien wall-vision & Alien Tech
- **Seat 4 (Rear Right):** `Scavenger` (175 Stamps) — loot wall-vision & +5 inventory slots (or swap for `Juggernaut` for boss tanking)

Open this squad directly in the interactive builder:
[bylab.app/road-to-area-51-tier-list/?squad=trucker,medic,tinfoil,scavenger&mode=squad](https://bylab.app/road-to-area-51-tier-list/?squad=trucker,medic,tinfoil,scavenger&mode=squad)

## Dataset Files

- [`data/classes.json`](data/classes.json) — Structured JSON with costs, unlock methods, 3-mode tiers, capabilities, best convoy partners, and full perk lists.
- [`data/classes.csv`](data/classes.csv) — Flat CSV ready for Google Sheets, Excel, wikis, or Discord bots.

## Quick Usage (Node.js ≥ 18, Zero Dependencies)

```js
import { evaluateSquad, recommendUnlocks } from './src/squad-solver.mjs';

console.log(evaluateSquad(['trucker', 'medic', 'tinfoil', 'scavenger']));
// { seatsFilled: 4, totalStamps: 750, avgSquadScore: 3.75, isBalanced: true, ... }

console.log(recommendUnlocks(75, 'solo').map((c) => c.name));
// ['Mechanic', 'Medic']
```

Run tests:

```bash
npm test
```

## Disclaimer

Unofficial fan-made dataset and companion project. Not affiliated with, endorsed by, or connected to Roblox Corporation or the developers of *Road to Area 51*. All game names and mechanics belong to their respective owners. Licensed under MIT.
