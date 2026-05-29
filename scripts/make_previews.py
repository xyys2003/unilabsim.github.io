#!/usr/bin/env python3
"""Extract a poster-frame preview image for each demo from its recorded mp4.

Each unilab demo card shows a static preview until the user hits Play; this
grabs a representative mid-motion frame (~35% into the clip) from the recorded
videos and writes assets/previews/<key>.jpg.
"""
from __future__ import annotations
import subprocess
from pathlib import Path

SITE = Path("/home/zhaoxiang/unilabsim.github.io")
OUTPUTS = Path(
    "/home/zhaoxiang/motphys-articulated-body/.wt-1258-run/"
    "motrixsim-python/unilab_motrix_onnx_tasks/outputs"
)
DEST = SITE / "assets" / "previews"

# unilab example keys that have a live card (g1_walk_flat_ppo intentionally omitted).
KEYS = [
    "allegro_inhand", "g1_climb_tracking", "g1_flip_tracking",
    "g1_motion_tracking_dance", "g1_motion_tracking_shuttle", "g1_sac_wbt_dance",
    "g1_sac_wbt_transport", "g1_walk_flat_sac", "g1_walk_rough",
    "g1_wall_flip_tracking", "go1_joystick_flat_ppo", "go2_arm_manip_loco",
    "go2_handstand", "go2_joystick_flat", "go2_joystick_rough",
    "go2w_rough_tiles", "macos_g1_walk_flat_ppo", "macos_go2_joystick_flat_ppo",
    "sharpa_inhand",
]


def mp4_for(key: str) -> Path | None:
    for name in (f"motrix_{key}__joystick.mp4", f"motrix_{key}.mp4"):
        p = OUTPUTS / name
        if p.exists():
            return p
    return None


def duration(mp4: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(mp4)],
        capture_output=True, text=True,
    ).stdout.strip()
    try:
        return float(out)
    except ValueError:
        return 10.0


def main() -> int:
    DEST.mkdir(parents=True, exist_ok=True)
    fail = []
    for key in KEYS:
        mp4 = mp4_for(key)
        if mp4 is None:
            print(f"  MISSING mp4 for {key}")
            fail.append(key)
            continue
        seek = max(0.5, duration(mp4) * 0.35)
        dst = DEST / f"{key}.jpg"
        r = subprocess.run(
            ["ffmpeg", "-y", "-ss", f"{seek:.2f}", "-i", str(mp4),
             "-frames:v", "1", "-vf", "scale=960:-2", "-q:v", "3", str(dst)],
            capture_output=True, text=True,
        )
        if r.returncode != 0 or not dst.exists():
            print(f"  FAIL {key}: {r.stderr.splitlines()[-1] if r.stderr else '?'}")
            fail.append(key)
        else:
            print(f"  ok {key} ({dst.stat().st_size // 1024} kB) @ {seek:.1f}s")
    print(f"\n{len(KEYS) - len(fail)}/{len(KEYS)} previews written to {DEST}")
    return 1 if fail else 0


if __name__ == "__main__":
    raise SystemExit(main())
