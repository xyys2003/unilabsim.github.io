// Click-to-play demo controller.
//
// Each demo card holds a slot <div data-motrix-key="unilab/<key>"> containing a
// static preview <img>, a Play button, and a loading spinner. There is ONE live
// motrixsim iframe (#motrix-roving, position: fixed) — nothing loads until the
// user hits Play. On Play we snap the iframe over that card, point it at the
// demo (URL hash → in-place scene switch, reusing the running RenderApp), show
// the spinner over the preview, and reveal the live (user-controlled camera)
// demo only once the iframe posts `motrixsim:ready`. The preview stays up the
// whole time it loads. Only one wasm + GPU context is ever alive; clicking Play
// on another card switches the single iframe over to it.
(function () {
    "use strict";

    var FOLLOW_MARGIN = 120; // px around viewport before we pause an off-screen demo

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

        var current = null; // slot the iframe is assigned to
        var currentKey = null; // its data-motrix-key (= "unilab/<name>")
        var loadedKey = null; // last key the iframe reported ready for
        var srcSet = false; // has the iframe ever been pointed at a demo?
        var visible = false; // is the active slot on-screen?
        var dirty = true;

        function setState(slot, state) {
            if (slot) slot.setAttribute("data-state", state);
        }

        function position(slot) {
            var r = slot.getBoundingClientRect();
            iframe.style.top = r.top + "px";
            iframe.style.left = r.left + "px";
            iframe.style.width = r.width + "px";
            iframe.style.height = r.height + "px";
        }

        function send(type, visibleFlag) {
            var win = iframe.contentWindow;
            if (win === null) return;
            try {
                win.postMessage({ type: type, visible: visibleFlag }, "*");
            } catch (_) {
                /* mid-navigation */
            }
        }

        // Reflect the live state onto the active slot + iframe opacity. The
        // preview <img> always stays in the DOM; the iframe (z-index above it)
        // simply covers it once the new scene is actually drawing and on-screen.
        function apply() {
            if (current === null) return;
            var ready = loadedKey === currentKey;
            var show = ready && visible;
            iframe.style.opacity = show ? "1" : "0";
            iframe.style.pointerEvents = show ? "auto" : "none";
            setState(current, ready ? "playing" : "loading");
        }

        // Snap the iframe to opacity 0 *without* the CSS fade. Used when handing
        // the iframe to a new card so the outgoing demo never bleeds (fades) over
        // the incoming card's slot for ~200ms.
        function hardHide() {
            var prev = iframe.style.transition;
            iframe.style.transition = "none";
            iframe.style.opacity = "0";
            iframe.style.pointerEvents = "none";
            void iframe.offsetWidth; // flush the instant change
            iframe.style.transition = prev; // restore CSS fade for the next reveal
        }

        function play(slot) {
            if (slot === current) return;
            hardHide(); // hide the previous demo instantly before moving the iframe
            if (current !== null) setState(current, "idle"); // hand the iframe away
            current = slot;
            currentKey = slot.getAttribute("data-motrix-key");
            visible = true;
            setState(slot, "loading");
            position(slot);

            // First Play boots the iframe; later Plays do an in-place scene
            // switch (URL hash → reuse the running RenderApp). The shell drains
            // the outgoing loop's in-flight frame before relaunching, so the
            // swap is safe. loadedKey still points at the previous demo until the
            // new one reports ready — so the preview + spinner stay up meanwhile.
            var hash = currentKey; // "unilab/<name>"
            if (!srcSet) {
                iframe.src = "./examples/?embed=1#" + hash;
                srcSet = true;
            } else {
                var win = iframe.contentWindow;
                try {
                    if (win.location.hash.replace(/^#/, "") !== hash) {
                        win.location.hash = "#" + hash;
                    }
                    send("motrixsim:visibility", true);
                } catch (_) {
                    iframe.src = "./examples/?embed=1#" + hash;
                }
            }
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

        // Keep the fixed iframe glued to the active card; pause it when the card
        // scrolls out of view so an unseen demo doesn't burn the GPU.
        function frame() {
            if (dirty && current !== null) {
                dirty = false;
                var r = current.getBoundingClientRect();
                var vh = window.innerHeight;
                var onScreen = r.bottom > -FOLLOW_MARGIN && r.top < vh + FOLLOW_MARGIN;
                if (onScreen) {
                    position(current);
                    if (!visible) {
                        visible = true;
                        send("motrixsim:visibility", true);
                    }
                } else if (visible) {
                    visible = false;
                    send("motrixsim:visibility", false);
                }
                apply();
            }
            requestAnimationFrame(frame);
        }
        function markDirty() {
            dirty = true;
        }
        window.addEventListener("scroll", markDirty, { passive: true });
        window.addEventListener("resize", markDirty);
        document.addEventListener("scroll", markDirty, { passive: true });
        requestAnimationFrame(frame);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
