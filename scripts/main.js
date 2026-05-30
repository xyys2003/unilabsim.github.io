(() => {
  'use strict';

  const projectLinks = {
    paper: 'https://arxiv.org/abs/2605.30313',
    github: 'https://github.com/unilabsim/UniLab',
    docs: 'https://unilabsim.github.io/UniLab-doc/',
  };

  // ---------- project links ----------
  document.querySelectorAll('a[data-link]').forEach((a) => {
    const href = projectLinks[a.dataset.link];
    if (href) a.href = href;     // override href only when we have a mapped URL
    a.target = '_blank';         // all project links (incl. arxiv / paper) open in a new tab
    a.rel = 'noopener';
  });

  // ---------- copy BibTeX ----------
  document.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.querySelector(btn.dataset.copyTarget);
      if (!target) return;
      const codeBlocks = Array.from(target.querySelectorAll('code'));
      const text = (codeBlocks.length ? codeBlocks : [target])
        .map((el) => el.textContent.trim())
        .filter(Boolean)
        .join('\n\n');
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
      }
      btn.classList.add('is-copied');
      const label = btn.querySelector('.bibtex__copy-text');
      const prev = label ? label.textContent : null;
      if (label) label.textContent = 'Copied';
      setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label && prev !== null) label.textContent = prev;
      }, 1500);
    });
  });

  // ---------- active nav highlight ----------
  const navLinks = Array.from(document.querySelectorAll('.nav__links a[href^="#"]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    const linkById = new Map();
    const sections = [];
    navLinks.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        linkById.set(id, a);
        sections.push(el);
      }
    });

    let activeId = null;
    const setActive = (id) => {
      if (id === activeId) return;
      activeId = id;
      linkById.forEach((a, key) => a.classList.toggle('is-active', key === id));
    };

    const io = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(visible[0].target.id);
    }, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });
    sections.forEach((s) => io.observe(s));
  }

})();
