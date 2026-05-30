// Click-to-play demo controller.
//
// Each demo card holds a slot <div data-motrix-key="unilab/<key>"> with a static
// preview <img>, a Play button, and a loading spinner. There is ONE live
// motrixsim iframe (#motrix-roving) — nothing loads until the user hits Play.
//
// On Play we REPARENT that single iframe into the clicked card (it sits
// position:absolute filling the slot) and point its src at the demo. Living
// inside the card means the iframe scrolls *natively* with the page — no
// position:fixed + per-scroll JS repositioning, so no scroll lag. Moving an
// iframe in the DOM reloads it, which is exactly what we want per play (fresh
// wasm context, one at a time); the preview + spinner cover the load, and the
// live (user-controlled camera) demo is revealed only on `motrixsim:ready`.
//
// An IntersectionObserver pauses the demo when its card scrolls out of view.
(function () {
    "use strict";

    function init() {
        var iframe = document.getElementById("motrix-roving");
        var slots = Array.prototype.slice.call(
            document.querySelectorAll(".iframe-slot[data-motrix-key]")
        );
        if (iframe === null || slots.length === 0) {
            console.log("[motrix] no iframe/slots; aborting");
            return;
        }
        console.log("[motrix] click-to-play: " + slots.length + " demo(s)");

        var current = null; // slot the iframe currently lives in
        var currentKey = null; // its data-motrix-key (= "unilab/<name>")
        var loadedKey = null; // last key the iframe reported ready for

        function setState(slot, state) {
            if (slot) slot.setAttribute("data-state", state);
        }

        function send(visible) {
            var win = iframe.contentWindow;
            if (win === null) return;
            try {
                win.postMessage({ type: "motrixsim:visibility", visible: visible }, "*");
            } catch (_) {
                /* mid-navigation */
            }
        }

        // Reveal the iframe (over the preview) only once the new scene is drawing.
        function apply() {
            if (current === null) return;
            var ready = loadedKey === currentKey;
            iframe.style.opacity = ready ? "1" : "0";
            iframe.style.pointerEvents = ready ? "auto" : "none";
            setState(current, ready ? "playing" : "loading");
        }

        // Pause/resume the active demo as its card leaves/enters the viewport.
        var observer = new IntersectionObserver(
            function (entries) {
                for (var i = 0; i < entries.length; i++) {
                    if (entries[i].target === current) send(entries[i].isIntersecting);
                }
            },
            { rootMargin: "120px" }
        );

        function play(slot) {
            if (slot === current) return;
            if (current !== null) {
                setState(current, "idle"); // the outgoing card falls back to its preview
                observer.unobserve(current);
            }
            current = slot;
            currentKey = slot.getAttribute("data-motrix-key");
            loadedKey = null;
            setState(slot, "loading");

            // Hide first, then move the iframe into this card and (re)load the
            // demo. Reparenting reloads the iframe, so the previous demo can't
            // bleed through; the preview + spinner stay up until ready.
            iframe.style.opacity = "0";
            iframe.style.pointerEvents = "none";
            slot.appendChild(iframe);
            iframe.src = "./examples/?embed=1#" + currentKey;
            observer.observe(slot);
            apply();
        }

        slots.forEach(function (slot) {
            setState(slot, "idle");
            var btn = slot.querySelector(".slot-play");
            if (btn !== null) {
                btn.addEventListener("click", function () {
                    play(slot);
                });
            }
        });

        // Warm the demo-shared wasm + JS into the HTTP cache as soon as the page
        // loads (during idle, so it doesn't compete with first paint) — by the
        // time the user scrolls down and hits Play, the ~54 MB of wasm is already
        // cached instead of a cold pull. The hashed file list is injected by
        // scripts/inject_prefetch.py (window.__motrixPrefetch); same-origin cache
        // is reused by the iframe.
        (function prefetchShared() {
            var targets = window.__motrixPrefetch;
            if (!targets || !targets.length) return;
            function warm() {
                targets.forEach(function (href) {
                    var link = document.createElement("link");
                    link.rel = "prefetch";
                    link.href = href;
                    // The wasm runtimes (motrixsim core + onnxruntime) are loaded
                    // via fetch()/instantiateStreaming, so mark them as `fetch`
                    // destination. Everything prefetched is same-origin (served
                    // from this site), so DON'T set crossOrigin — an anonymous
                    // (credentials-omitted) prefetch would not match the demo's
                    // same-origin (credentials-included) fetch and the cached
                    // entry would be ignored, re-downloading ~24 MB.
                    if (/\.wasm$/.test(href)) link.as = "fetch";
                    document.head.appendChild(link);
                });
                console.log("[motrix] prefetching " + targets.length + " shared file(s)");
            }
            if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout: 2000 });
            else setTimeout(warm, 500);
        })();

        // "scene ready" pings — reveal the live demo only when it's drawing.
        window.addEventListener("message", function (event) {
            var data = event.data;
            if (data === null || typeof data !== "object" || data.type !== "motrixsim:ready") {
                return;
            }
            loadedKey = data.example || null;
            console.log("[motrix] ready -> " + loadedKey);
            apply();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
