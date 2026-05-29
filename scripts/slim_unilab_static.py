"""Remove per-example JS chunks under examples/static/ that don't belong to
the 17 unilab presets. The shared infrastructure (motrixsim_web wasm, ort
wasm, the main index bundle, the pylib-ts runtime, the singleton render-app
helper, the unilab_runner dispatcher) is kept regardless of name.

The dropped chunks are tiny (~1-3 kB each) so this is mostly cosmetic, but it
matches the "delete anything unrelated to unilab" intent.
"""
from __future__ import annotations

import re
from pathlib import Path

STATIC = Path("/home/zhaoxiang/unilabsim.github.io/examples/static")

UNILAB_KEYS = {
    # g1_walk_flat_ppo demo removed from the site in 57fc234 — keep it dropped.
    "g1_walk_flat_sac",
    "g1_walk_rough",
    "g1_sac_wbt_dance",
    "g1_motion_tracking_dance",
    "g1_motion_tracking_shuttle",
    "g1_flip_tracking",
    "g1_climb_tracking",
    "g1_wall_flip_tracking",
    "go1_joystick_flat_ppo",
    "go2_joystick_flat",
    "go2_joystick_rough",
    "go2_handstand",
    "go2w_rough_tiles",
    "go2_arm_manip_loco",
    "allegro_inhand",
    "sharpa_inhand",
    "g1_sac_wbt_transport",
    "macos_go2_joystick_flat_ppo",
    "macos_g1_walk_flat_ppo",
}

# Names of chunks that are infrastructure regardless of routing — keep them.
SHARED_PREFIXES = {
    "index-",                   # main vite entry
    "run-",                     # pylib-ts runtime
    "motrixsim_web_bg-",        # release wasm
    "ort-wasm-",                # onnxruntime wasm
    "render-app-",              # singleton RenderApp helper
    "unilab_runner-",           # unilab dispatcher
}


def main() -> None:
    if not STATIC.exists():
        raise SystemExit(f"static dir not found at {STATIC}")
    keep: list[str] = []
    drop: list[str] = []
    for entry in sorted(STATIC.iterdir()):
        name = entry.name
        if any(name.startswith(p) for p in SHARED_PREFIXES):
            keep.append(name)
            continue
        # Vite chunks are `<name>-<8-char-hash>.<ext>` where the hash uses a
        # base64-ish alphabet that includes `-` and `_` (so simple rsplit by
        # `-` is unsafe — `go1_joystick_flat_ppo-C-rX59S9.js` would parse to
        # `go1_joystick_flat_ppo-C`). Strip the `-<8-char>.<ext>` tail with a
        # regex anchored on the file extension.
        m = re.match(r"^(?P<key>.+)-[A-Za-z0-9_-]{8}\.[^.]+$", name)
        if m is None:
            keep.append(name)
            continue
        example_key = m.group("key")
        if example_key in UNILAB_KEYS:
            keep.append(name)
        else:
            drop.append(name)
    for d in drop:
        (STATIC / d).unlink()
    print(f"kept {len(keep)} chunks, dropped {len(drop)} chunks")
    print("dropped:", ", ".join(drop))


if __name__ == "__main__":
    main()
