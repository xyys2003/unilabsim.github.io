"""Deploy the motrixsim-web static build into ~/unilabsim.github.io/examples/.

Vite's deployable build (#1482) produces:

    dist/
    ├── assets/                # chunked JS (the bundler's default output dir)
    ├── examples/
    │   ├── index.html         # references ../assets/index-*.js
    │   └── assets/            # runtime model assets (xml / stl / npz / onnx)
    └── tests/                 # vitest pages — skip

The unilab site needs `./examples/#<key>` to work in iframes, so deploy as:

    ~/unilabsim.github.io/examples/
    ├── index.html             # rewrites ../assets/ → ./static/
    ├── static/                # chunked JS
    └── assets/                # runtime model assets

Run after `cd web/motrixsim-web && npm run build`.
"""
from __future__ import annotations

import shutil
from pathlib import Path

REPO_ROOT = Path("/home/zhaoxiang/motphys-articulated-body/.wt-1258-run")
DIST = REPO_ROOT / "web/motrixsim-web/dist"
SITE = Path("/home/zhaoxiang/unilabsim.github.io")
TARGET = SITE / "examples"


def wipe(p: Path) -> None:
    if p.exists():
        shutil.rmtree(p)


def main() -> None:
    if not DIST.exists():
        raise SystemExit(f"dist not found at {DIST} — run `npm run build` first")
    TARGET.mkdir(parents=True, exist_ok=True)

    print(f"=== deploying {DIST} -> {TARGET} ===")

    # 1) static (chunked JS): dist/assets -> examples/static
    static_dst = TARGET / "static"
    wipe(static_dst)
    shutil.copytree(DIST / "assets", static_dst)
    print(f"  static/  ({sum(1 for _ in static_dst.rglob('*') if _.is_file())} files)")

    # 2) runtime model assets: dist/examples/assets -> examples/assets
    assets_dst = TARGET / "assets"
    wipe(assets_dst)
    shutil.copytree(DIST / "examples" / "assets", assets_dst)
    print(f"  assets/  ({sum(1 for _ in assets_dst.rglob('*') if _.is_file())} files)")

    # 3) examples/index.html with rewritten asset paths.
    html = (DIST / "examples" / "index.html").read_text()
    rewritten = html.replace('src="../assets/', 'src="./static/').replace('href="../assets/', 'href="./static/')
    (TARGET / "index.html").write_text(rewritten)
    n_rewrites = html.count('"../assets/')
    print(f"  index.html (rewrote {n_rewrites} `../assets/` -> `./static/`)")

    # Sanity check — make sure no `../assets/` URL remains in the entry HTML
    deployed_html = (TARGET / "index.html").read_text()
    if "../assets/" in deployed_html:
        raise SystemExit("unexpected ../assets/ reference still in deployed index.html")
    print("=== done ===")


if __name__ == "__main__":
    main()
