"""Convert per-demo motrix iframes into empty slot <div>s plus a single inline
demo stage (#motrix-stage) at the end of <body>.

The controller (scripts/motrixsim_roving.js) loads the examples app ONCE in
"host-mount" mode (no iframe), reparents #motrix-stage into whichever card the
user hits Play on, and switches the scene in-place over postMessage. One wasm
context, one GPU context — and moving the <canvas> between cards keeps its WebGL
context, so switching is instant with no reload.

Reversible: the slot keeps the same `data-iframe-id` it had before and an
extra `data-motrix-key` carrying the unilab example key, so the original
wire_iframes.py mapping can be reapplied at any time.
"""
from __future__ import annotations

import re
from pathlib import Path

INDEX = Path(__file__).resolve().parent.parent / "index.html"

IFRAME_RE = re.compile(
    r'<iframe class="iframe-slot ratio-16x9" data-iframe-id="sim-motrix-(?P<id>[^"]+)" src="\.\/examples\/#(?P<key>[^"]+)" title="(?P<title>[^"]*)"[^>]*></iframe>'
)

ROVING_MARKER = 'id="motrix-stage"'

ROVING_HTML = """
<!-- motrix-stage — the single live demo, embedded inline (no iframe). There is
     one Bevy/wasm context: motrixsim_roving.js loads the examples app once,
     reparents this stage into whichever card the user hits Play on (it fills the
     slot and scrolls natively with the page), and switches scenes in-place over
     postMessage. The canvas keeps its WebGL context across card moves, so
     switching is instant with no reload. -->
<div id="motrix-stage" aria-hidden="true">
  <canvas id="bevy" tabindex="0" aria-label="MotrixRender"></canvas>
  <div id="perf-stats"></div>
  <div id="error-message"></div>
</div>"""


def main() -> None:
    text = INDEX.read_text()

    def replace(m: re.Match) -> str:
        slot_id = m.group("id")
        key = m.group("key")
        title = m.group("title")
        return (
            f'<div class="iframe-slot ratio-16x9" '
            f'data-iframe-id="sim-motrix-{slot_id}" '
            f'data-motrix-key="{key}" '
            f'data-motrix-title="{title}"></div>'
        )

    new_text, n = IFRAME_RE.subn(replace, text)
    if n == 0:
        # idempotent: already converted
        if 'data-motrix-key="unilab/' in text:
            print("already wired (data-motrix-key present); skipping iframe replace")
        else:
            raise SystemExit("no iframes found to convert")
    else:
        print(f"converted {n} iframe(s) into slots")

    if ROVING_MARKER not in new_text:
        new_text = new_text.replace("</body>", ROVING_HTML + "\n</body>")
        print("inserted roving iframe element before </body>")

    INDEX.write_text(new_text)
    print(f"wrote {INDEX}")


if __name__ == "__main__":
    main()
