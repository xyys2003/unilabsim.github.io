// Roving iframe controller.
//
// The DEMOS section has N empty slot <div>s, one per task card. We have
// ONE live motrixsim iframe (#motrix-roving, position: fixed). On every
// scroll frame we find the slot whose vertical center is closest to the
// viewport center, snap the iframe over its bounding box, and — when the
// "leader" changes — swap the iframe's URL hash so its main.ts reuses the
// running RenderApp (the in-place scene switch from MR !1471) instead of
// reloading the wasm module.
//
// Result: at any moment exactly one wasm context + one GPU context is
// alive, so the visible scene runs at full framerate regardless of how
// many slots the page has.
//
// When no slot intersects the viewport at all (page scrolled away from
// the DEMOS section), the iframe is faded out and posted `visible:false`
// to pause its renderLoop.
(function () {
    "use strict";

    var SWITCH_DELAY_MS = 250; // debounce hash changes during rapid scroll
    var FOLLOW_MARGIN = 80; // px around the viewport to still consider "visible"

    function debounce(fn, ms) {
        var timer = null;
        return function () {
            var args = arguments;
            var self = this;
            if (timer !== null) clearTimeout(timer);
            timer = setTimeout(function () {
                timer = null;
                fn.apply(self, args);
            }, ms);
        };
    }

    function findLeader(slots) {
        // Slot whose visible vertical-center distance to the viewport center
        // is smallest, among slots that intersect the viewport (with a margin).
        var vh = window.innerHeight;
        var viewportTop = -FOLLOW_MARGIN;
        var viewportBottom = vh + FOLLOW_MARGIN;
        var center = vh / 2;
        var best = null;
        var bestDist = Infinity;
        for (var i = 0; i < slots.length; i++) {
            var slot = slots[i];
            var r = slot.getBoundingClientRect();
            if (r.bottom < viewportTop || r.top > viewportBottom) continue;
            var slotCenter = (r.top + r.bottom) / 2;
            var dist = Math.abs(slotCenter - center);
            if (dist < bestDist) {
                bestDist = dist;
                best = slot;
            }
        }
        return best;
    }

    function positionIframe(iframe, slot) {
        var r = slot.getBoundingClientRect();
        iframe.style.top = r.top + "px";
        iframe.style.left = r.left + "px";
        iframe.style.width = r.width + "px";
        iframe.style.height = r.height + "px";
    }

    function sendVisibility(iframe, visible) {
        var win = iframe.contentWindow;
        if (win === null) return;
        try {
            win.postMessage({ type: "motrixsim:visibility", visible: visible }, "*");
        } catch (_) {
            /* mid-navigation */
        }
    }

    function setLeader(iframe, slot) {
        var key = slot.getAttribute("data-motrix-key");
        if (key === null) return;
        // Hash form `#unilab/<key>` triggers the in-place scene switch in the
        // iframe's main.ts. We hit `contentWindow.location` directly so the
        // navigation stays in the iframe, not the host page.
        var win = iframe.contentWindow;
        if (win === null) return;
        try {
            var current = win.location.hash.replace(/^#/, "");
            if (current === key) return;
            win.location.hash = "#" + key;
        } catch (_) {
            // Cross-origin guard — shouldn't happen on same-origin pages but
            // fall back to setting src.
            iframe.src = "./examples/?embed=1#" + key;
        }
    }

    function init() {
        var iframe = document.getElementById("motrix-roving");
        var slots = document.querySelectorAll(".iframe-slot[data-motrix-key]");
        if (iframe === null || slots.length === 0) {
            console.log("[motrix-roving] no iframe/slots; aborting");
            return;
        }
        console.log("[motrix-roving] init: " + slots.length + " slot(s)");

        var currentLeader = null;
        var dirty = true;
        var visible = false;

        // Hash change is throttled — sending hash changes faster than the
        // scene-switch reload time piles up cancelled switches and stutters.
        var changeLeader = debounce(function (slot) {
            setLeader(iframe, slot);
        }, SWITCH_DELAY_MS);

        function frame() {
            if (!dirty) {
                requestAnimationFrame(frame);
                return;
            }
            dirty = false;

            var leader = findLeader(slots);
            if (leader === null) {
                if (visible) {
                    visible = false;
                    iframe.style.opacity = "0";
                    iframe.style.pointerEvents = "none";
                    sendVisibility(iframe, false);
                }
            } else {
                if (!visible) {
                    visible = true;
                    iframe.style.opacity = "1";
                    iframe.style.pointerEvents = "auto";
                    sendVisibility(iframe, true);
                }
                positionIframe(iframe, leader);
                if (leader !== currentLeader) {
                    currentLeader = leader;
                    console.log(
                        "[motrix-roving] leader -> " + leader.getAttribute("data-motrix-key"),
                    );
                    changeLeader(leader);
                }
            }
            requestAnimationFrame(frame);
        }

        function markDirty() {
            dirty = true;
        }

        window.addEventListener("scroll", markDirty, { passive: true });
        window.addEventListener("resize", markDirty);
        // Some scroll containers might be the page itself — also listen on
        // the document body just in case.
        document.addEventListener("scroll", markDirty, { passive: true });

        requestAnimationFrame(frame);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
