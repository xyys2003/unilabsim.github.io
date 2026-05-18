# Assets checklist

Every placeholder in `index.html` carries a `data-asset-id`. Drop a file with the
matching ID into the folder below and replace the `<div class="placeholder ...">`
with the corresponding `<img>` / `<video>` tag. Until then the page renders a
dashed grey box with the ID and a short label.

Mapping is keyed to the `UniLab Paper Assets TODO.pdf` so this list and the
paper share a single source of truth.

## Recommended folder layout

```
assets/
  teaser/         # hero + section-1 figures
  architecture/   # section-3 system / timeline figures
  results/        # section-4 learning curves
  videos/         # section-6 rollout clips
  logos/          # platform + acknowledgments logos
  icons/          # favicon, custom svg icons
```

## Image / figure placeholders

| asset-id              | Section in PDF | Type  | Suggested file                                  | Notes |
|-----------------------|----------------|-------|--------------------------------------------------|-------|
| `teaser-1.1`          | 1.1            | image | `assets/teaser/teaser.png` (21:9)                | CPU sim / GPU learn / runtime; not the existing `g1_readme.png` |
| `highlight-overlap`   | derived from 3 | image | `assets/architecture/overlap-mini.png` (4:3)     | Small overlap visual for the highlight card |
| `highlight-platforms` | derived from 4.6 | image | `assets/teaser/platforms.png` (4:3)            | Stylized platform / vendor strip |
| `highlight-algos`     | derived from 4.4 | image | `assets/results/algo-coverage.png` (4:3)       | Algorithm coverage figure |
| `arch-3.1`            | 3.1            | image | `assets/architecture/system-layout.png` (16:9)   | CPU workers · shared buffer/runtime · GPU learner · weight sync |
| `arch-3.2`            | 3.2            | image | `assets/architecture/timeline.png` (16:9)        | Tightly-coupled baseline vs UniLab overlap |
| `result-locomotion`   | 4.3.1          | image | `assets/results/locomotion.png` (4:3)            | Wall-clock learning curve, Go1/Go2 joystick |
| `result-humanoid`     | 4.3.1          | image | `assets/results/humanoid.png` (4:3)              | Wall-clock learning curve, G1 walk-flat |
| `result-manipulation` | 4.3.1          | image | `assets/results/manipulation.png` (4:3)          | Allegro / Sharpa in-hand |

## Task Gallery iframe slots

The `#demos` section is now a side-by-side gallery: every task has one
**MotrixSim** iframe and one **MuJoCo** iframe. Slots are identified by
`data-iframe-id` on a `<div class="placeholder iframe-slot ...">`. Replace
that placeholder with an `<iframe>` (see snippet at the bottom of this file).

Naming convention: `sim-<backend>-<task>` where `<backend>` is `motrix` or
`mujoco`.

### Shipped tasks (13 done · 1 in progress)

Source: `unilab训练项目适配任务跟踪.docx`.

| Task (card)                              | Robot         | Algo | Status      | Motrix slot                             | MuJoCo slot                              |
|------------------------------------------|---------------|------|-------------|------------------------------------------|------------------------------------------|
| Go1 — Joystick (flat)                    | Go1           | PPO  | done        | `sim-motrix-go1-joystick-flat`           | `sim-mujoco-go1-joystick-flat`           |
| Go2 — Joystick (flat)                    | Go2           | PPO  | done        | `sim-motrix-go2-joystick-flat`           | `sim-mujoco-go2-joystick-flat`           |
| Go2 — Handstand                          | Go2           | PPO  | done        | `sim-motrix-go2-handstand`               | `sim-mujoco-go2-handstand`               |
| Go2 — Joystick (rough)                   | Go2           | PPO  | done        | `sim-motrix-go2-joystick-rough`          | `sim-mujoco-go2-joystick-rough`          |
| Go2w — Joystick rough tiles              | Go2w          | PPO  | done        | `sim-motrix-go2w-rough-tiles`            | `sim-mujoco-go2w-rough-tiles`            |
| G1 — Walk (flat) · PPO                   | G1            | PPO  | done        | `sim-motrix-g1-walk-flat-ppo`            | `sim-mujoco-g1-walk-flat-ppo`            |
| G1 — Walk (flat) · SAC                   | G1            | SAC  | done        | `sim-motrix-g1-walk-flat-sac`            | `sim-mujoco-g1-walk-flat-sac`            |
| G1 — Walk (rough)                        | G1            | SAC  | done        | `sim-motrix-g1-walk-rough`               | `sim-mujoco-g1-walk-rough`               |
| G1 — Dance (SAC WBT)                     | G1            | SAC  | done        | `sim-motrix-g1-sac-wbt-dance`            | `sim-mujoco-g1-sac-wbt-dance`            |
| G1 — Dance (motion tracking)             | G1            | PPO  | done        | `sim-motrix-g1-motion-tracking-dance`    | `sim-mujoco-g1-motion-tracking-dance`    |
| G1 — Shuttle run (motion tracking)       | G1            | PPO  | done        | `sim-motrix-g1-motion-tracking-shuttle`  | `sim-mujoco-g1-motion-tracking-shuttle`  |
| G1 — Box transport (SAC WBT)             | G1            | SAC  | done        | `sim-motrix-g1-sac-wbt-transport`        | `sim-mujoco-g1-sac-wbt-transport`        |
| G1 — Backflip (flip tracking)            | G1            | PPO  | in progress | `sim-motrix-g1-flip-tracking`            | `sim-mujoco-g1-flip-tracking`            |
| G1 — Wall back-flip (flip tracking)      | G1            | PPO  | done        | `sim-motrix-g1-wall-flip-tracking`       | `sim-mujoco-g1-wall-flip-tracking`       |

### Planned slots (kept open in the gallery)

| Task                          | Notes                                     | Motrix slot                       | MuJoCo slot                       |
|-------------------------------|-------------------------------------------|------------------------------------|------------------------------------|
| Allegro — In-hand reorient    | paper §4.4                                | `sim-motrix-allegro-inhand`        | `sim-mujoco-allegro-inhand`        |
| Sharpa — In-hand reorient     | paper §4.4                                | `sim-motrix-sharpa-inhand`         | `sim-mujoco-sharpa-inhand`         |
| HORA distillation — Sharpa    | appendix A.6                              | `sim-motrix-hora-distill`          | `sim-mujoco-hora-distill`          |
| Loco-manipulation             | future composite slot                     | `sim-motrix-loco-manip`            | `sim-mujoco-loco-manip`            |
| macOS — Go2 joystick (flat)   | paper §4.6.3                              | `sim-motrix-macos-go2`             | `sim-mujoco-macos-go2`             |
| macOS — G1 walk (flat)        | paper §4.6                                | `sim-motrix-macos-g1`              | `sim-mujoco-macos-g1`              |

### How to fill a slot

Find the placeholder in `index.html` by its `data-iframe-id` and replace the
whole `<div>` with an `<iframe>`. Keep the `iframe-slot` and `ratio-16x9`
classes so the reserved space and aspect ratio stay consistent.

```html
<!-- before -->
<div class="placeholder iframe-slot ratio-16x9"
     data-iframe-id="sim-motrix-g1-walk-flat-sac"
     data-label="MotrixSim web iframe — TBD"></div>

<!-- after -->
<iframe class="iframe-slot ratio-16x9"
        src="https://sim.example.com/motrix/g1-walk-flat-sac"
        title="MotrixSim — G1 walk flat (SAC)"
        loading="lazy"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowfullscreen
        sandbox="allow-scripts allow-same-origin allow-pointer-lock"></iframe>
```

Tips:
- `loading="lazy"` is important — 14 cards × 2 iframes is heavy if eager.
- Keep `sandbox` restrictive but include `allow-scripts` so the sim can run.
- If your sim needs cross-origin isolation (SharedArrayBuffer for WASM
  threading), set `cross-origin-opener-policy` / `cross-origin-embedder-policy`
  headers on the parent page; nothing in this site stands in the way.

## Static rollout videos (optional, for `#results`, social, README)

If you also want short looping clips next to the learning-curve figures, the
old asset IDs are still recognised by `#results` and can be re-introduced as
needed:

| asset-id                  | Category    | Robot / task                            |
|---------------------------|-------------|------------------------------------------|
| `demo-go2-joystick-flat`  | Locomotion  | `go2_joystick_flat`                      |
| `demo-g1-walk-flat`       | Humanoid    | `g1_walk_flat`                           |
| `demo-allegro-inhand`     | Manipulation| `allegro_inhand`                         |
| `demo-macos-go2`          | macOS       | `go2_joystick_flat` on MotrixSim         |

## Logos

| asset-id        | What        |
|------------------|-------------|
| `logo-nvidia`    | NVIDIA mark |
| `logo-amd`       | AMD mark    |
| `logo-intel`     | Intel mark  |
| `logo-apple`     | Apple mark  |
| `logo-org-1`     | Acknowledged org / lab |
| `logo-org-2`     | Acknowledged org / lab |

Prefer monochrome SVG logos that work on both light and dark backgrounds.

## Favicon

`assets/icons/favicon.svg` — referenced in `<link rel="icon">`. Drop in a 32×32 SVG.

## How to swap a placeholder for a real asset

Replace this:

```html
<div class="placeholder ratio-16x9"
     data-asset-id="arch-3.1"
     data-label="System layout — ..."></div>
```

With one of:

```html
<!-- image -->
<img class="ratio-16x9" src="/assets/architecture/system-layout.png"
     alt="UniLab system layout: CPU workers, shared buffer, GPU learner.">

<!-- looping video -->
<video class="ratio-16x9" muted loop autoplay playsinline preload="metadata"
       poster="/assets/videos/demo-g1-walk-flat.png">
  <source src="/assets/videos/demo-g1-walk-flat.mp4" type="video/mp4">
</video>
```

The `ratio-*` class keeps the aspect ratio reserved so the page does not jump
when assets load.
