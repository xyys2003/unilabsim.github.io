"""Inject a preview image + Play button + loading spinner into each demo slot.

Turns the empty click-to-play slot
    <div class="iframe-slot ..." data-motrix-key="unilab/<key>" ...></div>
into
    <div ...><img class="slot-preview" ...><button class="slot-play" ...>...</button>
            <span class="slot-spinner"></span></div>

Idempotent: slots that already contain a .slot-preview are left untouched.
The roving iframe (#motrix-roving) and the controller drive the rest.
"""
from __future__ import annotations

import re
from pathlib import Path

INDEX = Path(__file__).resolve().parent.parent / "index.html"

SLOT_RE = re.compile(
    r'<div class="iframe-slot ratio-16x9" '
    r'data-iframe-id="(?P<id>[^"]+)" '
    r'data-motrix-key="unilab/(?P<key>[^"]+)" '
    r'data-motrix-title="(?P<title>[^"]*)"></div>'
)

PLAY_SVG = (
    '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">'
    '<path d="M8 5v14l11-7z" fill="currentColor"/></svg>'
)


def inner(key: str, title: str) -> str:
    return (
        f'<img class="slot-preview" src="/assets/previews/{key}.jpg" '
        f'alt="{title} preview" loading="lazy" decoding="async"/>'
        f'<button class="slot-play" type="button" aria-label="Play {title}">{PLAY_SVG}</button>'
        f'<span class="slot-spinner" aria-hidden="true"></span>'
    )


def main() -> None:
    text = INDEX.read_text()

    def repl(m: re.Match) -> str:
        key, title = m.group("key"), m.group("title")
        return (
            f'<div class="iframe-slot ratio-16x9" data-iframe-id="{m.group("id")}" '
            f'data-motrix-key="unilab/{key}" data-motrix-title="{title}">'
            f'{inner(key, title)}</div>'
        )

    new, n = SLOT_RE.subn(repl, text)
    if n == 0:
        if "slot-preview" in text:
            print("already wired (slot-preview present); skipping")
        else:
            raise SystemExit("no empty iframe-slots found to wire")
    else:
        print(f"wired {n} slot(s) with preview + play button + spinner")
    INDEX.write_text(new)


if __name__ == "__main__":
    main()
