// Coordinate render-loop visibility for embedded motrixsim demos.
//
// The DEMOS section embeds ~16 motrixsim-web iframes. By default each iframe
// runs its own physics + WebGPU loop on every animation frame — when all of
// them are alive at once the GPU and main thread are saturated and the
// aggregate framerate drops to a couple of FPS.
//
// Each motrixsim iframe (see web/motrixsim-web/examples/main.ts) listens for
// `{ type: "motrixsim:visibility", visible: <bool> }` messages and calls
// `RenderLoopHandle.pause()` / `.resume()` on its live loop. Pausing keeps
// the wasm + scene state intact — resume is instantaneous, no reload — so we
// can aggressively pause every off-screen iframe without hurting UX.
//
// We use IntersectionObserver with a generous `rootMargin` so a scene starts
// running a viewport-height before it scrolls into view, masking the resume
// latency. Iframes that don't speak the motrixsim message contract simply
// ignore the postMessage call, so this script is safe over the placeholders
// that still embed external MuJoCo demos or no iframe at all.
(function () {
    "use strict";

    function sendVisibility(iframe, visible) {
        var win = iframe.contentWindow;
        if (win === null) return;
        try {
            win.postMessage({ type: "motrixsim:visibility", visible: visible }, "*");
        } catch (_) {
            // contentWindow may be momentarily unavailable while the iframe
            // is mid-navigation; nothing to do.
        }
    }

    function init() {
        var iframes = document.querySelectorAll("iframe[data-iframe-id]");
        if (iframes.length === 0 || typeof IntersectionObserver === "undefined") return;

        // Track the last known visibility so we don't spam identical messages
        // on every observer callback (rootMargin + threshold can fire often
        // during fast scrolls).
        var lastVisible = new WeakMap();

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    var iframe = entry.target;
                    var visible = entry.isIntersecting;
                    if (lastVisible.get(iframe) === visible) return;
                    lastVisible.set(iframe, visible);
                    sendVisibility(iframe, visible);
                });
            },
            {
                // Tight margin: an iframe only runs when its bounding box
                // intersects the viewport itself (with a small ~80 px
                // overshoot so the resume fires before pixels actually
                // appear). With a generous margin (e.g. one viewport) up to
                // 5 iframes are alive at once and the GPU is the bottleneck
                // — we saw ~2-3 fps in that mode. Tight margin keeps it to
                // 1-2 alive at any time, so the visible scene gets full GPU.
                rootMargin: "80px 0px 80px 0px",
                threshold: 0,
            },
        );

        iframes.forEach(function (iframe) {
            observer.observe(iframe);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
