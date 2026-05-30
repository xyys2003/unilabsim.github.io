#!/usr/bin/env python3
"""Static file server for the unilab demo site, with correct caching.

`python -m http.server` sends no `Cache-Control`, so the browser won't store the
page-load prefetch of the ~31 MB core wasm (`/examples/static/*.wasm`) — it
re-downloads the whole thing again when the user hits Play. The files under
`/examples/static/` are content-hashed by vite (a new build = a new filename),
so they are safe to cache forever; marking them `immutable` lets the prefetch be
reused and the demo starts with no second download.

Run this instead of `python -m http.server`:

    python3 serve.py 8080

Model assets under `/examples/assets/` keep stable names across builds, so they
are served `no-cache` (revalidate with a cheap 304) to avoid serving stale data
after a redeploy. HTML and everything else is `no-cache` too.
"""
from __future__ import annotations

import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

SITE = Path(__file__).resolve().parent


class CachingHandler(SimpleHTTPRequestHandler):
    # Keep-alive so the many small chunk/asset requests don't pay a fresh
    # connection each.
    protocol_version = "HTTP/1.1"

    def end_headers(self) -> None:
        path = self.path.split("?", 1)[0]
        if path.startswith("/examples/static/"):
            # vite content-hashed filenames — immutable, cache for a year.
            self.send_header("Cache-Control", "public, max-age=31536000, immutable")
        else:
            # HTML + model assets (stable names) — always revalidate so a
            # redeploy is picked up; revalidation is a cheap 304.
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()


def main() -> None:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    handler = partial(CachingHandler, directory=str(SITE))
    with ThreadingHTTPServer(("0.0.0.0", port), handler) as httpd:
        print(f"serving {SITE} on http://0.0.0.0:{port}  (/examples/static immutable)")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
