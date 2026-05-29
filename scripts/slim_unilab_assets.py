"""Delete everything under examples/assets/ that isn't needed by the unilab
ports. The full motrixsim-web build ships every example's assets — for the
unilab landing page we only embed the 17 unilab presets, so non-unilab
asset trees are dead weight.

What stays:
  * motrix_<preset_name>/   — every per-preset asset bundle (scenes, meshes,
                              policies, motion clips)
  * common/                  — shared materials.xml referenced via
                              ../common/materials.xml from the g1 scenes
  * hfields/                 — terrain hfield PNGs referenced via
                              ../hfields/{go2,go2w,*}.png from the rough
                              scenes
  * online-assets-manifest.json — runtime asset manifest the loader plugin
                              walks before fetching scene deps

Everything else (boston_dynamics_spot/, car/, store/, randomize/, g1/, go1/,
go2/, *.xml top-level test scenes, etc.) is removed.
"""
from __future__ import annotations

import shutil
from pathlib import Path

ASSETS = Path("/home/zhaoxiang/unilabsim.github.io/examples/assets")

# common/hfields are referenced via `../common` / `../hfields`; `go2` holds the
# shared Go2 base meshes that motrix_go2_arm_manip_loco references via
# `../go2/assets/*.obj` (it isn't self-contained like the other presets).
KEEP_DIRS = {"common", "hfields", "go2"}
KEEP_FILES = {"online-assets-manifest.json"}
# Anything starting with this prefix is kept.
KEEP_PREFIX = "motrix_"
# …except demos removed from the site (57fc234 dropped the G1 walk flat PPO card).
DROP_DIRS = {"motrix_g1_walk_flat_ppo"}


def main() -> None:
    if not ASSETS.exists():
        raise SystemExit(f"assets dir not found at {ASSETS}")
    removed_dirs: list[str] = []
    removed_files: list[str] = []
    for entry in sorted(ASSETS.iterdir()):
        name = entry.name
        if name in DROP_DIRS:
            if entry.is_dir():
                shutil.rmtree(entry)
                removed_dirs.append(name)
            continue
        if name.startswith(KEEP_PREFIX) or name in KEEP_DIRS or name in KEEP_FILES:
            continue
        if entry.is_dir():
            shutil.rmtree(entry)
            removed_dirs.append(name)
        else:
            entry.unlink()
            removed_files.append(name)
    print(f"removed {len(removed_dirs)} dir(s): {', '.join(removed_dirs[:10])}{'…' if len(removed_dirs) > 10 else ''}")
    print(f"removed {len(removed_files)} file(s): {', '.join(removed_files[:10])}{'…' if len(removed_files) > 10 else ''}")
    print("--- kept ---")
    for entry in sorted(ASSETS.iterdir()):
        print(f"  {entry.name}{'/' if entry.is_dir() else ''}")


if __name__ == "__main__":
    main()
