# Mis Juegos — Games Hub

Central launcher for all CodersPlug kids' games. A grid of big, icon-only tiles;
tapping one opens that game in a new tab.

**Live:** https://codersplug.github.io/GamesHub/

## How it works

- Plain HTML/CSS/JS, no build step, no game engine — this is just navigation.
- All games share the daily play limit via `localStorage` key `phaserlab_daily_plays`
  (same origin: `codersplug.github.io`). The hub reads and displays the remaining
  plays; each game still records its own play when the child presses that game's
  Play button.
- If 0 plays remain, tiles gray out and a "¡Hasta mañana!" overlay appears.
- Hold the version label (or the moon on the limit screen) for 3s to reset the
  daily counter (parent gate).

## Games

| Game | Repo |
|---|---|
| Garden Defense | `CodersPlug/GardenDefense` |
| Star Sprint | `CodersPlug/PhaserLab` |
| Queen's Escape | `CodersPlug/QueenEscape` |
| Pink Knight Hop | `CodersPlug/KnightHop` |
| Crack del Barrio | `CodersPlug/CrackDelBarrio` |

## Deploy

```bash
git add .
git commit -m "description"
git push
```

GitHub Pages auto-deploys from `main` via `.github/workflows/pages.yml`.
