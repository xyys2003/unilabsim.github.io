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
    var warmReceived = 0; // bytes streamed across the two wasm warm fetches
    var WARM_TOTAL = 56000000; // ~core(31MB)+ort(25MB) decompressed — progress estimate
    var progressEl = null; // single moving loading bar <div class=slot-progress><i/></div>
    var progressFill = null;
    var progressShown = 0; // last displayed fraction (monotonic)
    var progressRaf = null;
    var stageFraction = 0; // post-download progress, from motrixsim:progress posts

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

    // A thin loading bar pinned to the bottom of the active card. It tracks the
    // shared wasm warm download (0–50%), then the examples app reports the
    // instantiate / scene / policy / renderer steps via motrixsim:progress; it
    // snaps to 100% on motrixsim:ready. One element, moved into the loading card.
    function showProgress(slot) {
      if (progressEl === null) {
        progressEl = document.createElement("div");
        progressEl.className = "slot-progress";
        progressFill = document.createElement("i");
        progressEl.appendChild(progressFill);
      }
      if (progressRaf !== null) {
        cancelAnimationFrame(progressRaf);
        progressRaf = null;
      }
      progressShown = 0;
      stageFraction = 0;
      progressFill.style.width = "0%";
      slot.appendChild(progressEl);
      progressRaf = requestAnimationFrame(tickProgress);
    }
    function tickProgress() {
      if (current === null || loadedKey === currentKey) {
        progressRaf = null;
        return; // stopped or this scene is ready
      }
      var dl = warmReceived / WARM_TOTAL;
      if (dl > 1) dl = 1;
      var target = Math.max(dl * 0.5, stageFraction);
      // Crawl a little past the latest concrete value so the discrete steps
      // never look frozen between posts (capped just under 100% until ready).
      var next = Math.min(progressShown + 0.0016, Math.min(0.97, target + 0.05));
      progressShown = Math.max(progressShown, target, next);
      progressFill.style.width = (progressShown * 100).toFixed(1) + "%";
      progressRaf = requestAnimationFrame(tickProgress);
    }
    function completeProgress() {
      if (progressFill) progressFill.style.width = "100%";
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
      showProgress(slot);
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
          // Stream so the loading bar can track received bytes. The reader hands
          // back DECOMPRESSED bytes (so the count is comparable to WARM_TOTAL on
          // both the plain LAN server and brotli-compressed Pages).
          if (!r.body || typeof r.body.getReader !== "function") {
            return r.arrayBuffer();
          }
          var reader = r.body.getReader();
          var chunks = [];
          var len = 0;
          return new Promise(function (resolve, reject) {
            (function pump() {
              reader.read().then(function (res) {
                if (res.done) {
                  var out = new Uint8Array(len);
                  var off = 0;
                  for (var i = 0; i < chunks.length; i++) {
                    out.set(chunks[i], off);
                    off += chunks[i].length;
                  }
                  resolve(out.buffer);
                  return;
                }
                chunks.push(res.value);
                len += res.value.length;
                warmReceived += res.value.length;
                pump();
              }, reject);
            })();
          });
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
      if (data === null || typeof data !== "object") return;
      // Per-step loading progress from the examples app (instantiate, scene,
      // policy, renderer). Advances the bar past the download (0–50%) portion.
      if (data.type === "motrixsim:progress") {
        if (typeof data.fraction === "number" && data.fraction > stageFraction) {
          stageFraction = data.fraction;
        }
        return;
      }
      if (data.type !== "motrixsim:ready") return;
      loadedKey = data.example || null;
      console.log("[motrix] ready -> " + loadedKey);
      if (loadedKey === currentKey) {
        if (switchTimer !== null) {
          clearInterval(switchTimer);
          switchTimer = null;
        }
        completeProgress();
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
