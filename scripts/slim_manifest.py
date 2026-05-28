"""Trim examples/assets/online-assets-manifest.json so it only references the
files / directories / examples that still exist after slim_unilab_assets.py.

The manifest is what the online-assets vite plugin walks to prefetch a scene's
transitive dep tree. Leaving entries that point at deleted dirs causes 404
network noise (harmless but ugly in devtools).

Manifest shape (per the plugin):
  {
    "directories": [str, ...],        # under assets/
    "files":       [str, ...],        # under assets/
    "example_entries": { "<key>": "<entry_path>", ... },
    "scene_deps":      { "<key>": [str, ...], ... },
  }
"""
from __future__ import annotations

import json
from pathlib import Path

MANIFEST = Path("/home/zhaoxiang/unilabsim.github.io/examples/assets/online-assets-manifest.json")
ASSETS = MANIFEST.parent


def main() -> None:
    data = json.loads(MANIFEST.read_text())

    keep_unilab = lambda key: key.startswith("unilab/")  # noqa: E731

    # 1) directories: keep only those that still exist on disk.
    dirs = data.get("directories", [])
    dirs_kept = [d for d in dirs if (ASSETS / d).is_dir()]
    print(f"directories: {len(dirs)} -> {len(dirs_kept)}")
    data["directories"] = dirs_kept

    # 2) files: entries are { "path": "...", "size": N } dicts. Keep only
    #    those whose path still exists.
    files = data.get("files", [])
    files_kept = [f for f in files if (ASSETS / f["path"]).is_file()]
    print(f"files: {len(files)} -> {len(files_kept)}")
    data["files"] = files_kept

    # 3) example_entries: keep only `unilab/<name>` keys.
    entries = data.get("example_entries", {})
    entries_kept = {k: v for k, v in entries.items() if keep_unilab(k)}
    print(f"example_entries: {len(entries)} -> {len(entries_kept)}")
    data["example_entries"] = entries_kept

    # 4) scene_deps: keep only `unilab/<name>` keys; drop dep paths that
    #    refer to files no longer on disk.
    deps = data.get("scene_deps", {})
    deps_kept: dict[str, list[str]] = {}
    for key, paths in deps.items():
        if not keep_unilab(key):
            continue
        live = [p for p in paths if (ASSETS / p).exists()]
        deps_kept[key] = live
    print(f"scene_deps: {len(deps)} -> {len(deps_kept)}")
    data["scene_deps"] = deps_kept

    MANIFEST.write_text(json.dumps(data, indent=2))
    print(f"wrote {MANIFEST}")


if __name__ == "__main__":
    main()
