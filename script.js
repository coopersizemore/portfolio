(() => {
  "use strict";

  document.documentElement.classList.add("js");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Email is assembled at runtime so it never appears as plain text in the HTML,
  // which keeps it away from most spam scrapers.
  const email = ["coopergrayson04", "gmail.com"].join("@");
  document.querySelectorAll("[data-email]").forEach((a) => (a.href = "mailto:" + email));

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // --- Typed hero name -----------------------------------------------------
  const nameEl = document.querySelector("[data-type]");
  if (nameEl) {
    const full = nameEl.dataset.type;
    const cursor = '<span class="cursor" aria-hidden="true">_</span>';
    nameEl.setAttribute("aria-label", full);

    if (reduceMotion) {
      nameEl.innerHTML = full + cursor;
    } else {
      let i = 0;
      nameEl.innerHTML = cursor;
      const tick = () => {
        i++;
        nameEl.innerHTML = full.slice(0, i) + cursor;
        if (i < full.length) setTimeout(tick, 55 + Math.random() * 70);
      };
      setTimeout(tick, 450);
    }
  }

  // --- Nav border on scroll + active link ---------------------------------
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const links = [...document.querySelectorAll(".nav__links a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const sectionObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObs.observe(s));

  // --- Reveal on scroll ----------------------------------------------------
  const revealObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  // --- Code rain (hero only, subtle) --------------------------------------
  const canvas = document.querySelector(".hero__rain");
  if (!canvas || reduceMotion) return;

  const ctx = canvas.getContext("2d");
  const glyphs = "01アイウエオカキクケコサシスセソタチツテト{}[]<>/=+*#$ABCDEF";
  const size = 18;
  const density = 0.3; // share of columns with a stream at any time
  let cols = 0;
  let streams = [];
  let running = true;
  let last = 0;

  const newStream = (initial) => ({
    active: Math.random() < density,
    y: initial ? Math.random() * -40 : Math.random() * -20,
    speed: 0.25 + Math.random() * 0.25,
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(canvas.offsetWidth / size);
    streams = Array.from({ length: cols }, () => newStream(true));
  };

  const draw = (t) => {
    if (!running) return;
    requestAnimationFrame(draw);
    if (t - last < 80) return; // ~12fps keeps it calm and cheap
    last = t;

    ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
    ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
    ctx.font = `${size}px "JetBrains Mono", monospace`;

    for (let i = 0; i < cols; i++) {
      const s = streams[i];
      if (s.active) {
        const prev = Math.floor(s.y);
        s.y += s.speed;
        // draw only when the stream enters a new row, so glyphs don't smear
        if (Math.floor(s.y) !== prev && s.y > 0) {
          const ch = glyphs[(Math.random() * glyphs.length) | 0];
          ctx.fillStyle = Math.random() > 0.97 ? "#d6ffe0" : "#39ff6a";
          ctx.fillText(ch, i * size, Math.floor(s.y) * size);
        }
      }
      if (s.y * size > canvas.offsetHeight || (!s.active && Math.random() > 0.995)) {
        streams[i] = newStream(false);
      }
    }
  };

  resize();
  window.addEventListener("resize", resize);

  // Pause when the hero is off screen
  new IntersectionObserver(([e]) => {
    const wasRunning = running;
    running = e.isIntersecting;
    if (running && !wasRunning) requestAnimationFrame(draw);
  }).observe(canvas);

  requestAnimationFrame(draw);
})();
