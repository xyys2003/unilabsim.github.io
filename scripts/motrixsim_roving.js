// Click-to-play demo controller — single inline Bevy app (no iframe).
//
// Each demo card holds a slot <div data-motrix-key="unilab/<key>"> with a static
// preview <img>, a Play button, and a loading spinner. There is ONE live Bevy /
// wasm context, hosted in #motrix-stage (a plain <div> with the <canvas id=bevy>
// and the examples app's perf/error overlays).
//
// The examples app (motrixsim-web) is loaded ONCE, the first time the user hits
// Play, in "host-mount" mode (window.__motrixHostMount = true): it sizes its
// canvas to whatever box the stage occupies and switches scenes in-place over
// postMessage instead of reloading. On every Play we REPARENT #motrix-stage into
// the clicked card (position:absolute filling the slot) — moving a <canvas> in
// the DOM keeps its WebGL context, so the switch is instant with no reload — and
// post `{ type: "motrixsim:switch", example: key }`. The preview + spinner stay
// up until the app posts `motrixsim:ready`, when we reveal the live canvas.
//
// An IntersectionObserver pauses the demo when its card scrolls out of view.
(function () {
  "use strict";

  function init() {
    var stage = document.getElementById("motrix-stage");
    var slots = Array.prototype.slice.call(
      document.querySelectorAll(".iframe-slot[data-motrix-key]"),
    );
    if (stage === null || slots.length === 0) {
      console.log("[motrix] no stage/slots; aborting");
      return;
    }
    console.log(
      "[motrix] click-to-play (inline): " + slots.length + " demo(s)",
    );

    var current = null; // slot the stage currently lives in
    var currentKey = null; // its data-motrix-key (= "unilab/<name>")
    var loadedKey = null; // last key the app reported ready for
    var moduleLoaded = false; // examples app module injected yet?
    var switchTimer = null; // retries the switch post until the app is live

    function setState(slot, state) {
      if (slot) slot.setAttribute("data-state", state);
    }

    // The examples app runs in THIS document (no iframe), so we talk to it by
    // posting to our own window — its message listener is on `window` too.
    function post(msg) {
      try {
        window.postMessage(msg, "*");
      } catch (_) {
        /* never throws in practice */
      }
    }

    // Reveal the live canvas (over the preview) only once the scene is drawing.
    function reveal(ready) {
      if (ready) stage.classList.add("is-ready");
      else stage.classList.remove("is-ready");
      setState(current, ready ? "playing" : "loading");
    }

    // The hashed examples entry chunk, recorded by scripts/inject_prefetch.py
    // into window.__motrixPrefetch. Falls back to the unhashed dev name.
    function entryUrl() {
      var list = window.__motrixPrefetch || [];
      for (var i = 0; i < list.length; i++) {
        if (/\/static\/index-[^/]+\.js$/.test(list[i])) return list[i];
      }
      return "./examples/static/index.js";
    }

    function loadModule() {
      if (moduleLoaded) return;
      moduleLoaded = true;
      // Tell the examples app to host-mount: size the canvas to the card
      // slot, don't auto-run a default scene, and switch via postMessage.
      window.__motrixHostMount = true;
      // The examples app + its assets are served under /examples/. We mount
      // it inline on a page served from "/", so pin Bevy's web asset reader
      // (and the VFS manifest) to the absolute asset root — otherwise
      // textures resolve doc-relative to "/assets/..." and 404.
      window.__motrixAssetBase = "/examples/assets";
      var s = document.createElement("script");
      s.type = "module";
      s.src = entryUrl();
      s.onerror = function () {
        console.error("[motrix] failed to load examples module: " + s.src);
      };
      document.head.appendChild(s);
      console.log("[motrix] loading examples module " + s.src);
    }

    // Ask the app to switch scenes. The module may still be evaluating when
    // we first ask (its message listener isn't attached yet), so re-post on a
    // short interval until it confirms ready for this key.
    function requestSwitch(key) {
      if (switchTimer !== null) {
        clearInterval(switchTimer);
        switchTimer = null;
      }
      post({ type: "motrixsim:switch", example: key });
      switchTimer = window.setInterval(function () {
        if (loadedKey === key) {
          clearInterval(switchTimer);
          switchTimer = null;
          return;
        }
        post({ type: "motrixsim:switch", example: key });
      }, 200);
    }

    function play(slot) {
      var key = slot.getAttribute("data-motrix-key");
      if (slot === current && loadedKey === key) return; // already live here
      if (current !== null && current !== slot) {
        setState(current, "idle"); // the outgoing card falls back to its preview
        observer.unobserve(current);
      }
      current = slot;
      currentKey = key;
      loadedKey = null;
      setState(slot, "loading");
      stage.classList.remove("is-ready"); // hide until the new scene draws

      // Move the live canvas into this card (DOM move preserves the WebGL
      // context — no reload), load the app once, then switch in-place.
      slot.appendChild(stage);
      observer.observe(slot);
      loadModule();
      requestSwitch(currentKey);
    }

    // Pause/resume the active demo as its card leaves/enters the viewport.
    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].target === current) {
            post({
              type: "motrixsim:visibility",
              visible: entries[i].isIntersecting,
            });
          }
        }
      },
      { rootMargin: "120px" },
    );

    slots.forEach(function (slot) {
      setState(slot, "idle");
      var btn = slot.querySelector(".slot-play");
      if (btn !== null) {
        btn.addEventListener("click", function () {
          play(slot);
        });
      }
    });

    // Warm the demo-shared assets as soon as the page loads (during idle, so it
    // doesn't compete with first paint) — by the time the user hits Play the
    // ~54 MB of wasm is already in hand. The hashed file list is injected by
    // scripts/inject_prefetch.py (window.__motrixPrefetch).
    //
    // The two big wasm runtimes are fetched ONCE into memory and exposed as
    // Promises (window.__motrixCoreWasm / __motrixOrtWasm). The examples app
    // hands the core buffer to wasm-bindgen `init()` and the ort buffer to
    // `ort.env.wasm.wasmBinary`, so the Play-time load reuses these bytes instead
    // of fetching again. This is CACHE-INDEPENDENT — it holds one copy in memory
    // rather than relying on the HTTP cache, so it works even with DevTools
    // "Disable cache" on or a server that sends no cache headers (and a Play that
    // happens mid-download just `await`s the same in-flight Promise: still one
    // download). The smaller ES-module chunks (.js + the ort .mjs loader) can't
    // take injected bytes, so they're `modulepreload`ed for same-page import.
    (function warmShared() {
      var targets = window.__motrixPrefetch;
      if (!targets || !targets.length) return;
      function fetchBytes(href) {
        return fetch(href, { credentials: "same-origin" }).then(function (r) {
          if (!r.ok) throw new Error("warm fetch " + r.status + " " + href);
          return r.arrayBuffer();
        });
      }
      function warm() {
        var core = 0,
          ort = 0,
          mods = 0;
        targets.forEach(function (href) {
          if (/motrixsim_web_bg-[^/]+\.wasm$/.test(href)) {
            window.__motrixCoreWasm = fetchBytes(href);
            core++;
          } else if (/ort-wasm-[^/]+\.wasm$/.test(href)) {
            window.__motrixOrtWasm = fetchBytes(href);
            ort++;
          } else {
            // ES modules (entry .js chunks + the ort .mjs loader).
            var link = document.createElement("link");
            link.rel = "modulepreload";
            link.href = href;
            document.head.appendChild(link);
            mods++;
          }
        });
        console.log(
          "[motrix] warming wasm into memory (core=" +
            core +
            " ort=" +
            ort +
            ") + " +
            mods +
            " module(s)",
        );
      }
      if ("requestIdleCallback" in window)
        requestIdleCallback(warm, { timeout: 2000 });
      else setTimeout(warm, 500);
    })();

    // "scene ready" pings — reveal the live demo only when it's drawing.
    window.addEventListener("message", function (event) {
      var data = event.data;
      if (
        data === null ||
        typeof data !== "object" ||
        data.type !== "motrixsim:ready"
      ) {
        return;
      }
      loadedKey = data.example || null;
      console.log("[motrix] ready -> " + loadedKey);
      if (loadedKey === currentKey) {
        if (switchTimer !== null) {
          clearInterval(switchTimer);
          switchTimer = null;
        }
        reveal(true);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
