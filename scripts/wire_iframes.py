"""Replace placeholder iframe-slot <div>s in index.html with real <iframe>s
pointing at the deployed motrixsim-web examples under ./examples/.

Slot ids that don't map to a ported example are left as-is so the placeholder
keeps its "coming soon" label.
"""
from __future__ import annotations

import re
from pathlib import Path

INDEX = Path(__file__).resolve().parent.parent / "index.html"

# slot id (without `sim-motrix-` prefix) -> example key (relative to /examples/#)
MAPPING: dict[str, tuple[str, str]] = {
    "go1-joystick-flat": ("unilab/go1_joystick_flat_ppo", "MotrixSim — Go1 joystick (flat) · PPO"),
    "go2-joystick-flat": ("unilab/go2_joystick_flat", "MotrixSim — Go2 joystick (flat)"),
    "go2-handstand": ("unilab/go2_handstand", "MotrixSim — Go2 handstand"),
    "go2-joystick-rough": ("unilab/go2_joystick_rough", "MotrixSim — Go2 joystick (rough terrain)"),
    "go2w-rough-tiles": ("unilab/go2w_rough_tiles", "MotrixSim — Go2W tiles (rough)"),
    "g1-walk-flat-ppo": ("unilab/g1_walk_flat_ppo", "MotrixSim — G1 walk (flat) · PPO"),
    "g1-walk-flat-sac": ("unilab/g1_walk_flat_sac", "MotrixSim — G1 walk (flat) · SAC"),
    "g1-walk-rough": ("unilab/g1_walk_rough", "MotrixSim — G1 walk (rough)"),
    "g1-sac-wbt-dance": ("unilab/g1_sac_wbt_dance", "MotrixSim — G1 dance (SAC WBT)"),
    "g1-motion-tracking-dance": ("unilab/g1_motion_tracking_dance", "MotrixSim — G1 dance (motion tracking)"),
    "g1-motion-tracking-shuttle": ("unilab/g1_motion_tracking_shuttle", "MotrixSim — G1 shuttle run (motion tracking)"),
    "g1-flip-tracking": ("unilab/g1_flip_tracking", "MotrixSim — G1 backflip (flip tracking)"),
    "g1-wall-flip-tracking": ("unilab/g1_wall_flip_tracking", "MotrixSim — G1 wall back-flip (flip tracking)"),
    "allegro-inhand": ("unilab/allegro_inhand", "MotrixSim — Allegro in-hand reorientation"),
    "sharpa-inhand": ("unilab/sharpa_inhand", "MotrixSim — Sharpa in-hand reorientation"),
    "loco-manip": ("unilab/go2_arm_manip_loco", "MotrixSim — Go2 + arm manipulation/locomotion"),
}

PLACEHOLDER_RE = re.compile(
    r'<div class="placeholder iframe-slot ratio-16x9" data-iframe-id="sim-motrix-(?P<id>[^"]+)" data-label="[^"]*"></div>'
)


def replacement(m: re.Match) -> str:
    slot_id = m.group("id")
    if slot_id not in MAPPING:
        return m.group(0)
    key, title = MAPPING[slot_id]
    return (
        f'<iframe class="iframe-slot ratio-16x9" data-iframe-id="sim-motrix-{slot_id}" '
        f'src="./examples/#{key}" title="{title}" loading="lazy" allow="autoplay; fullscreen" '
        f'allowfullscreen sandbox="allow-scripts allow-same-origin allow-pointer-lock"></iframe>'
    )


def main() -> None:
    text = INDEX.read_text()
    new_text, n = PLACEHOLDER_RE.subn(replacement, text)
    if n == 0:
        raise SystemExit("no placeholders matched — pattern drift?")
    skipped = []
    for m in PLACEHOLDER_RE.finditer(new_text):
        skipped.append(m.group("id"))
    INDEX.write_text(new_text)
    print(f"updated {INDEX}")
    print(f"  iframes wired: {n}")
    if skipped:
        print(f"  placeholders left (unmapped): {', '.join(skipped)}")


if __name__ == "__main__":
    main()
