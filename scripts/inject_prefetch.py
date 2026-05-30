"""Record the heavy, demo-shared static files so the page can warm-fetch them.

The demo iframe pulls ~54 MB of wasm (motrixsim core + onnxruntime) plus the
main JS the first time any demo runs. Those are identical across every demo, so
we prefetch them into the (same-origin) HTTP cache as soon as the user nears the
DEMOS section — then the first Play is a cache hit instead of a cold 54 MB pull.

This writes the *current hashed* filenames into index.html between markers, as a
`window.__motrixPrefetch` array; motrixsim_roving.js injects <link rel=prefetch>
for them on demos-in-view. Re-run after every deploy (hashes change per build).
"""
from __future__ import annotations

import json
import re
from pathlib import Path

SITE = Path("/home/zhaoxiang/unilabsim.github.io")
STATIC = SITE / "examples" / "static"
INDEX = SITE / "index.html"

# Shared, heavy files worth warming (prefixes — actual names are hash-suffixed).
PREFIXES = (
    "motrixsim_web_bg-",  # core wasm (~13-30 MB)
    "ort-wasm-",          # onnxruntime wasm (~24 MB)
    "index-",             # main entry chunk
    "run-",               # pylib-ts render loop
    "render-app-",        # singleton RenderApp helper
    "unilab_runner-",     # unilab dispatcher
)

BEGIN = "<!-- motrix-prefetch:begin -->"
END = "<!-- motrix-prefetch:end -->"


def main() -> None:
    if not STATIC.exists():
        raise SystemExit(f"static dir not found: {STATIC}")
    files = sorted(
        f"./examples/static/{p.name}"
        for p in STATIC.iterdir()
        if p.is_file() and any(p.name.startswith(pre) for pre in PREFIXES)
    )
    block = (
        f"{BEGIN}\n"
        f"<script>window.__motrixPrefetch={json.dumps(files)};</script>\n"
        f"{END}"
    )
    html = INDEX.read_text()
    if BEGIN in html and END in html:
        html = re.sub(re.escape(BEGIN) + r".*?" + re.escape(END), block, html, flags=re.S)
    else:
        html = html.replace("</head>", block + "\n</head>", 1)
    INDEX.write_text(html)
    print(f"recorded {len(files)} prefetch target(s):")
    for f in files:
        print("  " + f)


if __name__ == "__main__":
    main()
