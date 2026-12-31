(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Theme: dark by default; the visitor's choice is remembered. */
  function setUpTheme() {
    var button = document.getElementById('theme');

    function apply(theme) {
      root.dataset.theme = theme;
      button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme');
    }

    apply(root.dataset.theme);
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
      apply(next);
    });
  }

  /* Mobile menu: closes on link, Escape, outside click, focus leaving, or widening. */
  function setUpMenu() {
    var header = document.querySelector('.site-header');
    var button = document.getElementById('menu');
    var nav = document.getElementById('nav');

    function isOpen() { return nav.classList.contains('open'); }
    function set(open) {
      nav.classList.toggle('open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    button.addEventListener('click', function () {
      set(!isOpen());
      if (isOpen()) nav.querySelector('a').focus();
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) set(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) { set(false); button.focus(); }
    });
    document.addEventListener('click', function (event) {
      if (isOpen() && !header.contains(event.target)) set(false);
    });
    header.addEventListener('focusout', function (event) {
      if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) set(false);
    });
    window.matchMedia('(min-width: 60.01rem)').addEventListener('change', function () { set(false); });
  }

  /* Mark the section being read in the navigation. */
  function setUpCurrentSection() {
    var links = Array.prototype.slice.call(document.querySelectorAll('#nav a[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        links.forEach(function (link) {
          if (link.hash !== '#' + entry.target.id) return;
          if (entry.isIntersecting) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -64% 0px' });

    links.forEach(function (link) {
      var section = document.getElementById(link.hash.slice(1));
      if (section) observer.observe(section);
    });
  }

  /* GPU pool illustration. Plays only while on screen; never autoplays with reduced motion. */
  function setUpPool() {
    var pool = document.getElementById('gpu-pool');
    if (!pool) return;

    var STEPS = [
      { nodes: 'off', title: 'No jobs, no GPU nodes', text: 'The pool sits at zero until something needs it.' },
      { nodes: 'off', title: 'A training job is created', text: 'That event triggers the autoscaler. A scheduled run every five minutes does too.' },
      { nodes: 'ready', title: 'GPU nodes are added', text: 'The pool scales up so the job can be placed.' },
      { nodes: 'busy', title: 'The job runs', text: 'Every node in the pool is in use.' },
      { nodes: 'ready', title: 'The job ends, then a safety check', text: 'Before removing anything, the autoscaler checks that nothing is still using the pool.' },
      { nodes: 'off', title: 'The pool returns to zero', text: 'Nothing is in use, so the nodes are removed.' }
    ];
    var INTERVAL = 3200;

    var buttons = pool.querySelectorAll('.pool-steps button');
    var nodes = pool.querySelectorAll('.pool-nodes li');
    var play = document.getElementById('pool-play');
    var status = document.getElementById('pool-status');
    var current = 0;
    var timer = null;
    var wantsPlay = !reduceMotion.matches;
    var visible = false;

    function show(index) {
      current = (index + STEPS.length) % STEPS.length;
      var step = STEPS[current];
      pool.dataset.step = current; /* the drawing follows this in style.css */
      buttons.forEach(function (button, i) {
        if (i === current) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
      nodes.forEach(function (node) {
        node.dataset.state = step.nodes;
        node.querySelector('span').textContent = step.nodes;
      });
      status.querySelector('strong').textContent = step.title;
      status.querySelector('span').textContent = step.text;
    }
    function sync() {
      clearInterval(timer);
      timer = wantsPlay && visible ? setInterval(function () { show(current + 1); }, INTERVAL) : null;
      play.textContent = wantsPlay ? 'Pause' : 'Play';
      pool.toggleAttribute('data-playing', wantsPlay && visible);
      /* Announce steps only when the visitor is driving, not during autoplay. */
      status.setAttribute('aria-live', wantsPlay ? 'off' : 'polite');
    }
    function goTo(index) { wantsPlay = false; sync(); show(index); }

    play.addEventListener('click', function () { wantsPlay = !wantsPlay; sync(); });
    document.getElementById('pool-prev').addEventListener('click', function () { goTo(current - 1); });
    document.getElementById('pool-next').addEventListener('click', function () { goTo(current + 1); });
    buttons.forEach(function (button, i) {
      button.addEventListener('click', function () { goTo(i); });
    });
    reduceMotion.addEventListener('change', function (event) {
      if (event.matches) { wantsPlay = false; sync(); }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[entries.length - 1].isIntersecting;
        sync();
      }, { threshold: 0.35 }).observe(pool);
    } else {
      visible = true;
    }
    /* With reduced motion, start on the step where the nodes are in use. */
    show(reduceMotion.matches ? 3 : 0);
    sync();
  }

  /* Thin line at the top showing how far down the page the visitor is. */
  function setUpProgress() {
    var bar = document.querySelector('.page-progress');
    function update() {
      var room = root.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (room > 0 ? Math.min(window.scrollY / room, 1) : 0) + ')';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* Line figures (Hairline). Loaded only when one is about to come into view. */
  function setUpFigures() {
    var slots = document.querySelectorAll('[data-figure]');
    if (!slots.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      observer.disconnect();
      var script = document.createElement('script');
      script.src = 'vendor/hairline.js';
      script.onload = function () {
        slots.forEach(function (slot) { window.Hairline[slot.dataset.figure](slot); });
      };
      document.head.appendChild(script);
    }, { rootMargin: '600px' });
    slots.forEach(function (slot) { observer.observe(slot); });
  }

  /* On phones the smaller project cards start folded, so the page is quicker to scan. */
  function setUpProjects() {
    var phone = window.matchMedia('(max-width: 40rem)');
    var lists = document.querySelectorAll('.project:not(.wide) .project-work');
    function sync() { lists.forEach(function (list) { list.open = !phone.matches; }); }
    phone.addEventListener('change', sync);
    sync();
  }

  /* Print every fold-out row, then restore what the visitor had open. */
  function setUpPrint() {
    var closed = [];
    window.addEventListener('beforeprint', function () {
      closed = Array.prototype.slice.call(document.querySelectorAll('details:not([open])'));
      closed.forEach(function (row) { row.open = true; });
    });
    window.addEventListener('afterprint', function () {
      closed.forEach(function (row) { row.open = false; });
    });
  }

  setUpTheme();
  setUpProgress();
  setUpMenu();
  setUpCurrentSection();
  setUpPool();
  setUpFigures();
  setUpProjects();
  setUpPrint();
})();
