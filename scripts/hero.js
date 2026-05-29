/*
 * UniLab hero canvas
 *
 * The interactive constellation layer is disabled. The hero keeps its CSS
 * atmosphere while this canvas stays transparent.
 */

(() => {
  'use strict';

  const canvas = document.getElementById('heroCanvas');
  const hero = document.getElementById('hero');
  const hud = document.getElementById('heroHud');
  if (!canvas || !hero) return;

  const ctx = canvas.getContext('2d', { alpha: true });

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
  }

  if (hud) {
    hud.textContent = '';
    hud.classList.remove('is-visible');
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
})();
