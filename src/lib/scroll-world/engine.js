/* ============================================================================
   scroll-world — portable scroll-scrubbed camera-flight engine
   ----------------------------------------------------------------------------
   Framework-agnostic. Vanilla JS, zero dependencies. It builds its own DOM and
   injects its own (namespaced) CSS into a container you give it, so it drops into
   plain HTML, Next.js (call from a ref/useEffect), Vue (onMounted), a server-
   rendered page, anything.

   USAGE
     mountScrollWorld(document.getElementById('world'), {
       brand: { name: 'Pearl & Co.', href: '#top' },
       diveScroll: 1.3,   // viewport-heights of scroll per dive clip
       connScroll: 0.9,   // ...per connector clip
       hint: 'scroll to fly in',
       nav: true,         // show the top section nav
       atmosphere: true,  // subtle gradient + drifting particles behind the clips
       sections: [
         { id, label, still, stillMobile, clip, clipMobile, accent,
           scroll: 1.6,   // optional per-section override of diveScroll — more scroll
                          // distance = a slower, longer dwell in this scene
           linger: 0.5,   // optional 0..1 — remaps time so the camera settles mid-scene
                          // (exactly where the copy peaks) and moves quicker at the
                          // edges. 0 = linear (default). Keep ≤ 0.6; 1 = full pause.
           eyebrow, title, body, tags:[…],
           cta:{ primary:{label,href}, secondary:{label,href} } }, // last section only
         …
       ],
       connectors: [clipUrl, …],          // length = sections.length - 1 (nulls allowed)
       connectorsMobile: [clipUrl, …],    // optional lighter connectors for phones (same length)

   MOBILE (the clipMobile/connectorsMobile variants are the opt-in mobile version;
   the rest of the phone handling below is always on)
     The engine is phone-aware out of the box: on a coarse-pointer / ≤860px viewport it
       - loads `clipMobile` / `connectorsMobile` when provided (encode these smaller +
         tighter-GOP — seek cost on a phone decoder is dominated by frames-from-keyframe,
         so a 720p, -g 4 file scrubs far smoother than the 1080p desktop master; see
         pipeline.md). Falls back to the desktop `clip` if no mobile variant is given.
       - uses `stillMobile` as the scene poster when provided (pair it with native 9:16
         clipMobile renders so the poster matches the portrait video's first frame instead
         of flashing from a landscape crop). Chosen once at mount; a desktop resize into
         phone width keeps the desktop poster (clips still switch via isMobile()).
       - coalesces seeks (never issues a new currentTime while the decoder is still
         `seeking`) so fast flicks can't pile up and freeze the video.
       - keeps the still as a live poster until the clip actually paints its first frame,
         and primes each video (muted play→pause) on first touch — this is what stops iOS
         from showing a blank scene before the first seek.
       - drops the drifting particles and ignores URL-bar-only resizes (no scroll jump).
     Nothing here is required — a config with only `clip`/`connectors` still works on
     phones; the mobile variants just make it lighter and smoother.

   THEME (CSS custom properties; set on the container or :root to override)
     --sw-bg         page background (match your scene bg for seamless posters)
     --sw-ink        primary text
     --sw-ink-soft   secondary text
     --sw-accent     default accent (each section overrides via its `accent`)
     --sw-font-display / --sw-font-body

   REQUIREMENTS ON YOUR ASSETS
     - clips encoded native-res, crf~20, -g 8, +faststart, no audio (see pipeline.md)
     - connectors' endpoints are the neighbouring dives' ACTUAL frames (see SKILL Step 5)
     - (optional) mobile variants at ~720p, -g 4 for smoother phone scrubbing
   The engine loads each clip as a Blob (always seekable) and scrubs currentTime; it does
   NOT depend on HTTP byte-range support.
   ========================================================================== */

/* Adapté pour FDA Studio : export ES module, destroy() pour React, barre du haut optionnelle.
   Source : scroll-world (cyw, MIT) — commit 71cc36d. */
export function mountScrollWorld(container, config) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Phone detection. `coarse` is captured once (input type doesn't change mid-session);
  // the ≤860px query is read live via isMobile() so a desktop resize/DevTools toggle
  // switches sources and seek behaviour without a reload.
  const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const smallMQ = window.matchMedia('(max-width: 860px)');
  const isMobile = () => coarse || smallMQ.matches;
  // (FDA) Outils de mesure, invisibles pour les visiteurs : ?mesure affiche le compteur.
  const METER = /[?&]mesure\b/.test(location.search);
  // (FDA) Ordinateur : chaque image est copiée telle quelle dans une toile à la taille du film, et
  // c'est le navigateur qui l'agrandit à l'écran (carte graphique). `?etire` remet l'ancien dessin
  // redimensionné, pour comparer les deux à la mesure.
  const STRETCH = /[?&]etire\b/.test(location.search);
  const NATIVE = !(coarse || smallMQ.matches) && !STRETCH;
  const drawStat = { n: 0, ms: 0 };
  const SECTIONS = config.sections || [];
  const CONNECTORS = config.connectors || [];
  const CONNECTORS_M = config.connectorsMobile || [];
  const DIVE_W = config.diveScroll || 1.3;
  const CONN_W = config.connScroll || 0.9;
  const CROSSFADE = (config.crossfade != null) ? config.crossfade : 0.12;  // seam dissolve width (vh)
  const N = SECTIONS.length;
  if (!N) return;

  injectCSS();
  container.classList.add('sw-root');

  // ---- build the interleaved segment chain: dive0, conn0, dive1, … diveN-1 ----
  const SEGMENTS = [];
  SECTIONS.forEach((s, i) => {
    const dive = { kind: 'dive', si: i, clip: s.clip, clipM: s.clipMobile, still: s.still, stillM: s.stillMobile,
                   accent: s.accent, w: s.scroll || DIVE_W, linger: s.linger || 0,
                   // copyAt (FDA) : position (0..1) du segment où le texte culmine — en travelling continu,
                   // la première moitié d'un segment est le trajet vers la scène, le texte arrive donc tard.
                   copyAt: (s.copyAt != null) ? s.copyAt : 0.5,
                   // remap (FDA) : table scroll→temps à pas égaux de mouvement visuel mesuré dans le film,
                   // pour que chaque pixel de scroll produise la même quantité de mouvement à l'écran.
                   remap: Array.isArray(s.remap) && s.remap.length > 1 ? s.remap : null,
                   // remapMobile (FDA) : même table mesurée sur la chaîne portrait (un autre film)
                   remapM: Array.isArray(s.remapMobile) && s.remapMobile.length > 1 ? s.remapMobile : null,
                   // frames (FDA) : séquence d'images { base, count, ext } dessinée sur un canvas
                   // (recherche vidéo asynchrone remplacée par un dessin immédiat de l'image voulue)
                   frames: s.frames || null, framesM: s.framesMobile || null };
    SEGMENTS.push(dive);
    s._seg = dive;
    // A connector is optional: if connectors[i] is falsy, the two dives simply
    // crossfade directly (no fly-over). Lets a page complete even when a
    // connector can't be generated (e.g. a content-filter false-positive).
    if (i < N - 1 && CONNECTORS[i]) {
      SEGMENTS.push({ kind: 'conn', si: i, clip: CONNECTORS[i], clipM: CONNECTORS_M[i],
                      still: SECTIONS[i + 1].still, stillM: SECTIONS[i + 1].stillMobile,
                      accent: SECTIONS[i + 1].accent, w: CONN_W });
    }
  });
  const NSEG = SEGMENTS.length;

  // ---- DOM ----
  const sky = el('div', 'sw-sky');
  if (config.atmosphere !== false) {
    sky.appendChild(el('div', 'sw-sky__grad'));
    sky.appendChild(el('div', 'sw-sky__glow'));
  }
  const particles = el('div', 'sw-particles'); sky.appendChild(particles);

  const scrollbar = el('div', 'sw-scrollbar');
  const scrollbarFill = el('span'); scrollbar.appendChild(scrollbarFill);

  const topbar = el('div', 'sw-topbar');
  if (config.brand) {
    const brand = el('a', 'sw-brand'); brand.href = (config.brand.href || '#');
    brand.appendChild(el('span', 'sw-brand__mark'));
    const nm = el('span', 'sw-brand__name'); nm.textContent = config.brand.name || ''; brand.appendChild(nm);
    topbar.appendChild(brand);
  }
  const nav = el('nav', 'sw-nav'); if (config.nav !== false) topbar.appendChild(nav);
  if (config.cta && config.cta.label) {
    const c = el('a', 'sw-topcta'); c.href = config.cta.href || '#'; c.textContent = config.cta.label;
    topbar.appendChild(c);
  }

  const stage = el('div', 'sw-stage');
  const copylayer = el('div', 'sw-copylayer');
  const route = el('div', 'sw-route');
  const hint = el('div', 'sw-hint');
  const hintText = el('span'); hintText.textContent = config.hint || 'scroll'; hint.appendChild(hintText);
  hint.appendChild(el('i'));
  const track = el('div', 'sw-track');

  [sky, scrollbar, config.topbar === false ? null : topbar, stage, copylayer, route, hint, track].forEach(n => n && container.appendChild(n));

  // segment scenes
  SEGMENTS.forEach((s, si) => {
    const scene = el('div', 'sw-scene'); scene.style.setProperty('--sw-accent', s.accent || '');
    const img = el('img', 'sw-scene__still'); img.alt = ''; img.decoding = 'async';
    // (FDA) La première affiche est l'image principale de la page (LCP) : chargée tout de suite,
    // en priorité. Les suivantes restent différées.
    if (si === 0) { img.loading = 'eager'; img.fetchPriority = 'high'; } else img.loading = 'lazy';
    const poster = (isMobile() && s.stillM) ? s.stillM : s.still;
    if (poster) img.src = poster;
    scene.appendChild(img); stage.appendChild(scene);
    s.el = scene; s.img = img; s.video = null; s.hasClip = false;
    s.loading = false; s.ready = false; s.cur = 0; s.target = 0; s.visible = false;
  });

  // per-section copy / route / nav
  const copies = [], dots = [];
  SECTIONS.forEach((s, i) => {
    const c = el('article', 'sw-copy'); c.style.setProperty('--sw-accent', s.accent || '');
    c.innerHTML =
      `<span class="sw-copy__num">${pad(i + 1)} / ${pad(N)}</span>` +
      (s.eyebrow ? `<span class="sw-copy__eyebrow">${esc(s.eyebrow)}</span>` : '') +
      (s.title ? `<h2 class="sw-copy__title">${esc(s.title)}</h2>` : '') +
      (s.body ? `<p class="sw-copy__body">${esc(s.body)}</p>` : '') +
      (s.tags && s.tags.length ? `<ul class="sw-copy__tags">${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '') +
      (s.link ? `<a class="sw-copy__link" tabindex="-1" href="${esc(s.link.href)}">${esc(s.link.label)}<span aria-hidden="true">→</span></a>` : '') +
      (s.cta ? `<div class="sw-copy__cta">${ctaBtns(s.cta)}</div>` : '');
    copylayer.appendChild(c); copies.push(c);

    const dot = el('button', 'sw-route__dot'); dot.style.setProperty('--sw-accent', s.accent || '');
    dot.setAttribute('data-index', String(i)); dot.setAttribute('aria-label', s.label || '');
    dot.innerHTML = `<span class="sw-route__label">${esc(s.label || '')}</span><i></i>`;
    dot.addEventListener('click', () => jumpTo(i)); route.appendChild(dot); dots.push(dot);

    if (config.nav !== false) {
      const b = el('button', 'sw-nav__item'); b.textContent = s.label || '';
      b.addEventListener('click', () => jumpTo(i)); nav.appendChild(b);
    }
  });

  // ---- math ----
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  // Per-section dwell: monotone remap of scroll→time so the camera settles mid-scene
  // (where the copy peaks) and moves quicker near the seams. L=0 linear, L=1 full
  // mid-scene pause. f(0)=0, f(1)=1 always, so seam frames are untouched.
  const remapTime = (tab, x) => { const n = tab.length - 1; const p = clamp(x) * n; const i = Math.min(n - 1, Math.floor(p)); return tab[i] + (tab[i + 1] - tab[i]) * (p - i); };
  const lingerEase = (x, L) => { L = clamp(L); const c = x - 0.5; return (1 - L) * x + L * (4 * c * c * c + 0.5); };
  let vh = window.innerHeight, stageX = 0, totalW = 0, activeIndex = -1, ticking = false;
  let laidOutW = window.innerWidth;   // width the current layout was computed at (see onResize)

  function layout() {
    SEGMENTS.forEach(s => { if (s.canvas) { sizeCanvas(s); const n = frameSpec(s).count; drawFrame(s, clamp(s.cur, 0, 1) * (n - 1)); } });
    vh = window.innerHeight;
    laidOutW = window.innerWidth;
    stageX = window.innerWidth > 860 ? 4 : 0;
    let off = 0;
    SEGMENTS.forEach(s => { s.start = off * vh; off += s.w; s.end = off * vh; });
    totalW = off;
    track.style.height = (totalW * vh + vh) + 'px';   // +1vh so the last flight completes
    ys = -1;   // (FDA) les repères ont bougé : la position lissée repart de la position réelle
    read();
  }

  function jumpTo(i) {
    const seg = SECTIONS[i]._seg;
    window.scrollTo({ top: seg.start + (seg.end - seg.start) * 0.5, behavior: reduce ? 'auto' : 'smooth' });
  }

  // (FDA) téléchargement avec progression, pour l'écran d'arrivée
  function fetchBlob(url, onBytes) {
    return fetch(url).then(r => {
      if (!r.ok) throw new Error('404');
      if (!r.body || !onBytes) return r.blob();
      const reader = r.body.getReader(); const chunks = []; let got = 0;
      const pump = () => reader.read().then(({ done, value }) => {
        if (done) return new Blob(chunks, { type: 'video/mp4' });
        chunks.push(value); got += value.length; onBytes(value.length); return pump();
      });
      return pump();
    });
  }
  function attachClip(s, blob) {
        const v = document.createElement('video');
        v.className = 'sw-scene__video';
        v.muted = true; v.playsInline = true; v.preload = 'auto';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.src = URL.createObjectURL(blob);
        v.addEventListener('loadedmetadata', () => { s.ready = true; read(); });
        // Reveal the video (hide the still poster) only once a real frame has
        // painted — on iOS a seeked-but-never-played muted video stays blank, so
        // hiding the still on metadata alone would flash an empty scene.
        v.addEventListener('seeked', () => { s.el.classList.add('has-clip'); }, { once: true });
        v.addEventListener('loadeddata', () => { try { v.pause(); } catch (e) {} if (userReady) primeVideo(v); });
        s.el.appendChild(v); s.video = v; s.hasClip = true;
  }
  function loadClip(s) {
    // Under prefers-reduced-motion we never load the clips at all — the stills stay up
    // and simply cross-dissolve as you scroll. No scrubbed video motion, no decode cost.
    if (reduce || s.loading || !s.clip) return;
    s.loading = true;
    // Serve the lighter mobile encode on phones when one was provided.
    const url = (isMobile() && s.clipM) ? s.clipM : s.clip;
    fetchBlob(url).then(blob => attachClip(s, blob)).catch(() => { s.loading = false; });
  }
  /**
   * (FDA) Précharge tous les segments (deux à la fois) et rapporte la progression 0..1.
   * Les tailles sont lues en HEAD pour une progression en octets ; sinon, par segment.
   */
  function preloadAll(onProgress) {
    if (reduce) { onProgress && onProgress(1); return Promise.resolve(); }
    if (SEGMENTS.some(s => s.frames)) return preloadFrames(onProgress);
    const list = SEGMENTS.filter(s => s.clip && !s.loading);
    const urls = list.map(s => (isMobile() && s.clipM) ? s.clipM : s.clip);
    list.forEach(s => { s.loading = true; });
    return Promise.all(urls.map(u => fetch(u, { method: 'HEAD' }).then(r => +r.headers.get('content-length') || 0).catch(() => 0)))
      .then(sizes => {
        const total = sizes.reduce((a, b) => a + b, 0) || list.length; let got = 0;
        const report = () => onProgress && onProgress(Math.min(1, got / total));
        let next = 0;
        const worker = () => {
          const k = next++; if (k >= list.length) return Promise.resolve();
          const perByte = sizes[k] > 0;
          return fetchBlob(urls[k], perByte ? (n) => { got += n; report(); } : null)
            .then(blob => { attachClip(list[k], blob); if (!perByte) { got += 1; report(); } })
            .catch(() => { list[k].loading = false; got += perByte ? sizes[k] : 1; report(); })
            .then(worker);
        };
        return Promise.all([worker(), worker()]).then(() => { onProgress && onProgress(1); });
      });
  }

  // ---- (FDA) séquences d'images sur canvas -------------------------------------------
  // (FDA) Téléphone : toile de densité 1,5, accordée au film 720 px. Mesuré sur iPhone : deux fois
  // moins d'images ratées qu'en 960 px sur une toile de densité 2.
  const DPR = Math.min(window.devicePixelRatio || 1, isMobile() ? 1.5 : 2);
  const FILM_WIDTH = 1920;
  function frameSpec(s) { return (isMobile() && s.framesM) ? s.framesM : s.frames; }
  function frameUrl(spec, i) { return spec.base + String(i + 1).padStart(3, '0') + '.' + (spec.ext || 'webp'); }
  // (FDA) Chargement progressif : la promesse se résout dès que le PREMIER film est en mémoire
  // (la progression affichée suit ce premier film) ; les suivants continuent en arrière-plan,
  // dans l'ordre du vol, et chacun passe en lecture image par image dès qu'il est complet.
  // Tant qu'un film n'est pas arrivé, sa scène montre son affiche fixe (fondu enchaîné).
  function preloadFrames(onProgress) {
    const list = SEGMENTS.filter(s => frameSpec(s) && !s.loading);
    list.forEach(s => { s.loading = true; s.blobs = new Array(frameSpec(s).count).fill(null); s.left = frameSpec(s).count; s.cache = new Map(); s.decoding = new Map(); s.lastDrawn = -1; });
    const jobs = []; list.forEach(s => { const spec = frameSpec(s); for (let i = 0; i < spec.count; i++) jobs.push([s, i]); });
    const lead = list[0];
    let next = 0, resolveLead;
    const leadReady = new Promise(res => { resolveLead = res; });
    if (!lead) resolveLead();
    // (FDA) Tampon d'entrée, comme un lecteur vidéo : les portes ne s'ouvrent que si, au débit
    // mesuré, chaque film sera arrivé avant que le visiteur n'atteigne sa scène. Connexion rapide :
    // entrée dès le premier film. Connexion lente : on attend plus, mais aucune scène ne reste
    // figée sur son affiche (puis ne saute quand son film arrive enfin).
    const PACE = config.bufferPace || 4.5;      // secondes passées par scène par un visiteur pressé
    // Unité de mesure : les octets quand le poids de chaque film est connu (les scènes n'ont pas
    // le même poids, du simple au triple), sinon le nombre d'images.
    const byBytes = list.length > 0 && list.every(s => frameSpec(s).bytes > 0);
    const weight = (s) => byBytes ? frameSpec(s).bytes : frameSpec(s).count;
    const total = list.reduce((t, s) => t + weight(s), 0);
    let got = 0, t0 = 0, opened = false, shown = 0, leadDone = !lead;
    const needAt = [];                           // quantité à avoir pour que le film k soit complet
    { let acc = 0; list.forEach((s, k) => { acc += weight(s); needAt[k] = acc; }); }
    // Quantité qu'il faut avoir en mémoire pour ouvrir maintenant, au débit courant.
    const required = () => {
      const first = needAt[0] || 0;
      const dt = (performance.now() - t0) / 1000;
      if (!t0 || dt < 0.8 || got <= 0) return total;            // débit pas encore mesurable
      const rate = 0.7 * got / dt;                               // par seconde, avec 30 % de marge
      let req = first;
      for (let k = 1; k < needAt.length; k++) req = Math.max(req, needAt[k] - k * PACE * rate);
      return Math.min(total, Math.ceil(req));
    };
    const checkBuffer = () => {
      if (opened) return;
      const req = required();
      // La barre ne recule jamais, même si le débit mesuré baisse en cours de route.
      shown = Math.max(shown, Math.min(1, got / Math.max(1, req)));
      if (leadDone && (got >= req - 1 || capReached())) { opened = true; onProgress && onProgress(1); resolveLead(); }
      else {
        if (leadDone) {
          // Débit pas encore mesurable (premier film arrivé en moins de 0,8 s) : on réessaie dans
          // un instant plutôt que de tout demander d'office.
          const measurable = t0 && (performance.now() - t0) >= 800 && got > 0;
          if (measurable) needMore(req); else setTimeout(checkBuffer, 250);
        }
        if (onProgress) onProgress(Math.min(0.99, shown));
      }
    };
    const finish = (s) => {
      if (!alive) return;
      const c = document.createElement('canvas'); c.className = 'sw-scene__video';
      s.el.appendChild(c); s.canvas = c; s.ctx2d = c.getContext('2d', { alpha: false });
      s.ctx2d.imageSmoothingEnabled = true; s.ctx2d.imageSmoothingQuality = 'high';
      s.hasClip = true; s.ready = true; sizeCanvas(s);
      // la première image est prête tout de suite : plus d'affiche à attendre
      decodeFrame(s, 0).then(() => { drawFrame(s, 0); s.el.classList.add('has-clip'); });
      decodeFrame(s, 1); decodeFrame(s, 2); decodeFrame(s, frameSpec(s).count - 1);
      if (s === lead) { leadDone = true; checkBuffer(); }
    };
    // (FDA) Budget de requêtes : tant que le visiteur n'a pas interagi, on ne télécharge que les
    // films nécessaires à l'ouverture des portes (le premier sur une bonne connexion). Les suivants
    // partent au premier geste (clic sur « Entrer », toucher, molette, clavier). Sans ça, la page
    // lançait ~1 200 requêtes d'office et PageSpeed (budget de 1 000 requêtes par analyse)
    // n'arrivait plus à lire robots.txt, llms.txt ni le manifeste ARD.
    const filmOf = jobs.map(([s]) => list.indexOf(s));
    // Téléphone : aucun film avant le premier geste (les scènes montrent leur image fixe jusqu'à
    // l'arrivée de leur film). Décision d'Antoine (03/12/2026) pour le Speed Index mobile, que
    // PageSpeed calcule en rejouant toutes les requêtes de la page sur une 4G lente simulée.
    let limit = isMobile() ? 0 : 1, running = 0, started = false;
    const allowed = (k) => k < jobs.length && filmOf[k] < limit;
    const worker = () => {
      if (!alive || !allowed(next)) { running--; return Promise.resolve(); }
      const k = next++;
      const [s, i] = jobs[k];
      return fetch(frameUrl(frameSpec(s), i)).then(r => r.ok ? r.blob() : null).catch(() => null)
        .then(b => {
          s.blobs[i] = b; s.left--;
          // une image en échec compte pour son poids moyen : l'écran d'arrivée ne reste jamais bloqué
          got += byBytes ? (b ? b.size : frameSpec(s).bytes / frameSpec(s).count) : 1;
          if (s.left === 0) finish(s);
          checkBuffer();
        }).then(worker);
    };
    // 10 téléchargements en parallèle : le temps de chargement suit le débit, pas la latence
    const pump = () => { if (!started) return; while (running < 10 && allowed(next)) { running++; worker(); } };
    const allowUpTo = (n) => { if (n > limit) { limit = Math.min(n, list.length); pump(); } };
    unlockFrames = () => allowUpTo(list.length);
    // Connexion lente : l'ouverture demande plus d'un film en mémoire, on autorise ceux qu'il faut.
    // Avant tout geste, jamais plus de PRE_GESTURE films (~390 requêtes) : sur une connexion
    // lente, les portes s'ouvrent quand même une fois ces films arrivés (les scènes suivantes
    // montrent leur affiche fixe le temps que leur film arrive).
    // Téléphone : aucun (voir plus haut).
    // Ordinateur : un seul film. Depuis que les portes ne l'attendent plus (03/12/2026), un second
    // film avant le clic n'apportait rien et pesait ~5 Mo de plus (Speed Index bureau).
    const PRE_GESTURE = isMobile() ? 0 : 1;
    needMore = (req) => { const k = needAt.findIndex(n => n >= req); allowUpTo(Math.min(userReady ? list.length : PRE_GESTURE, k < 0 ? list.length : k + 1)); };
    capReached = () => !userReady && limit >= Math.min(PRE_GESTURE, list.length) && list.slice(0, limit).every(s => s.left === 0);
    // Les films ne démarrent qu'une fois la première affiche réellement peinte à l'écran
    // (chargée, puis une image d'affichage, plus une courte marge ; au plus 3 s) : sinon les
    // ~1 200 photogrammes lui disputent la bande passante et l'image principale arrive en dernier.
    const first = SEGMENTS[0] && SEGMENTS[0].img;
    const loaded = (!first || first.complete) ? Promise.resolve() : new Promise(res => {
      first.addEventListener('load', res, { once: true });
      first.addEventListener('error', res, { once: true });
    });
    const painted = loaded.then(() => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(res, 400)))));
    const firstShown = Promise.race([painted, new Promise(res => setTimeout(res, 3000))]);
    // 10 téléchargements en parallèle : le temps de chargement suit le débit, pas la latence
    firstShown.then(() => { t0 = performance.now(); started = true; if (userReady) unlockFrames(); pump(); });
    return leadReady;
  }
  function sizeCanvas(s) {
    if (!s.canvas) return;
    // (FDA) Ordinateur : la toile n'est jamais plus large que le film lui-même (1 920 px). Sur un écran
    // Retina elle faisait 3 456 x 2 000 : quatre fois plus de pixels à remplir à chaque image, pour
    // une image identique (le film est simplement agrandi). Mesuré sur Mac : 16 images très en retard
    // sur 698 et des blocages de 0,3 s. Le navigateur agrandit ensuite la toile à l'écran.
    if (NATIVE) { s.canvas.style.objectFit = 'cover'; s.canvas.style.objectPosition = 'center 42%'; return; }
    const k = isMobile() ? DPR : Math.min(DPR, FILM_WIDTH / Math.max(1, window.innerWidth));
    const w = Math.round(window.innerWidth * k), h = Math.round(window.innerHeight * k);
    if (s.canvas.width !== w || s.canvas.height !== h) { s.canvas.width = w; s.canvas.height = h; s.lastDrawn = -1; }
  }
  function decodeFrame(s, i) {
    if (s.cache.has(i)) return Promise.resolve(s.cache.get(i));
    if (s.decoding.has(i)) return s.decoding.get(i);
    const b = s.blobs[i]; if (!b) return Promise.resolve(null);
    const p = createImageBitmap(b).then(bm => { s.cache.set(i, bm); s.decoding.delete(i); trimCache(s, i); return bm; })
      .catch(() => { s.decoding.delete(i); return null; });
    s.decoding.set(i, p); return p;
  }
  function trimCache(s, around) {
    const keep = isMobile() ? 16 : 40; // mémoire : ~16 × 6,5 Mo sur téléphone
    if (s.cache.size <= keep) return;
    for (const k of Array.from(s.cache.keys()).sort((a, b) => Math.abs(b - around) - Math.abs(a - around))) {
      if (s.cache.size <= keep) break;
      if (k < 3 || k >= frameSpec(s).count - 3) continue;
      try { s.cache.get(k).close(); } catch (e) {}
      s.cache.delete(k);
    }
  }
  function prefetchFrames(s, i, dir) {
    const n = frameSpec(s).count;
    const ahead = isMobile() ? 8 : 12;
    for (let d = 0; d <= ahead; d++) { const a = i + d * (dir >= 0 ? 1 : -1); if (a >= 0 && a < n) decodeFrame(s, a); }
    for (let d = 1; d <= 3; d++) { const a = i - d * (dir >= 0 ? 1 : -1); if (a >= 0 && a < n) decodeFrame(s, a); }
  }
  // (FDA) Mémoire : une scène éloignée rend ses images décodées (on garde ses 3 premières et ses
  // 3 dernières pour y revenir sans trou). Sans ça, toutes les scènes visitées gardaient leurs
  // images : ~600 Mo sur téléphone, et Safari passait son temps à faire de la place.
  function releaseFar(s) {
    if (!s.cache || s.cache.size <= 6) return;
    const n = frameSpec(s).count;
    for (const k of Array.from(s.cache.keys())) {
      if (k < 3 || k >= n - 3) continue;
      try { s.cache.get(k).close(); } catch (e) {}
      s.cache.delete(k);
    }
    s.lastDrawn = -1;
  }
  // Dessin « cover » (comme object-fit: cover, point d'ancrage légèrement au-dessus du centre)
  function drawBitmap(ctx, bm, W, H, alpha) {
    const t0 = METER ? performance.now() : 0;
    if (NATIVE) {
      // (FDA) L'image est copiée telle quelle dans une toile à sa taille ; le
      // navigateur la cadre à l'écran (object-fit: cover, ancrage 42 % comme le dessin d'origine).
      // Firefox redimensionne chaque image sur le fil principal : mesuré à 5 ms par image, contre
      // presque rien dans Chrome et Safari. Une copie sans redimensionnement coûte moins.
      const c = ctx.canvas;
      if (c.width !== bm.width || c.height !== bm.height) { c.width = bm.width; c.height = bm.height; ctx.imageSmoothingEnabled = false; }
      ctx.drawImage(bm, 0, 0);
    } else {
      const r = Math.max(W / bm.width, H / bm.height);
      const w = bm.width * r, h = bm.height * r;
      ctx.globalAlpha = alpha; ctx.drawImage(bm, (W - w) / 2, (H - h) * 0.42, w, h);
    }
    if (METER) { drawStat.n++; drawStat.ms += performance.now() - t0; }
  }
  function drawFrame(s, pos) {
    const n = frameSpec(s).count; const ctx = s.ctx2d, W = s.canvas.width, H = s.canvas.height;
    // image la plus proche, dessinée nette (pas de fondu entre deux images : un fondu lit comme du flou)
    const i = Math.max(0, Math.min(n - 1, Math.round(pos)));
    let bm = s.cache.get(i);
    if (!bm) { for (let d = 1; d <= 3 && !bm; d++) bm = s.cache.get(i - d) || s.cache.get(i + d); }
    if (!bm) return false;
    drawBitmap(ctx, bm, W, H, 1); s.lastDrawn = pos; return true;
  }

  function setStyle(el, prop, v) { el.style[prop] = typeof v === 'number' ? String(v) : v; }
  // (FDA) Position de défilement lissée : c'est elle qui pilote l'image affichée ET le passage d'une
  // scène à l'autre. Avant, chaque scène lissait son film de son côté pendant que le changement de
  // scène suivait le doigt : la scène suivante démarrait avant que la précédente ait fini (saut).
  let ys = -1;
  // Passage d'une scène à l'autre : la nouvelle apparaît en fondu PAR-DESSUS la précédente, qui
  // reste figée sur sa dernière image. (Avant, la scène du dessus était toujours opaque : le fondu
  // prévu ne se voyait jamais, c'était une coupe franche.)
  function sceneLayout(y) {
    const fade = Math.max(1, CROSSFADE * vh);
    let ci = 0;
    for (let i = 0; i < NSEG; i++) if (y >= SEGMENTS[i].start) ci = i;
    const inOp = ci > 0 ? smooth((y - SEGMENTS[ci].start) / fade) : 1;
    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      const op = i === ci ? inOp : (i === ci - 1 && inOp < 1 ? 1 : 0);
      setStyle(s.el, 'opacity', op); s.visible = op > 0.001;
      setStyle(s.el, 'zIndex', i === ci ? '120' : '110');
      const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
      if (s.canvas) {
        const tab = (isMobile() && s.remapM) ? s.remapM : s.remap;
        s.cur = tab ? remapTime(tab, local) : (s.linger ? lingerEase(local, s.linger) : local);
      } else if (s.visible) {
        const sc = reduce ? 1 : 1.03 + local * 0.14;
        setStyle(s.img, 'transform', `translateX(${stageX - 2}vw) scale(${sc.toFixed(3)})`);
      }
    }
  }
  function read() {
    const y = window.scrollY || window.pageYOffset;
    const fade = CROSSFADE * vh;
    let ci = 0;
    for (let i = 0; i < NSEG; i++) if (y >= SEGMENTS[i].start) ci = i;
    if (ys < 0 || reduce) { ys = y; sceneLayout(ys); }

    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (y > s.start - 1.6 * vh && y < s.end + 1.6 * vh) loadClip(s);
      const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
      const tab = (isMobile() && s.remapM) ? s.remapM : s.remap;
      s.target = tab ? remapTime(tab, local) : (s.linger ? lingerEase(local, s.linger) : local);
      // (FDA) scène voisine : ses premières images se préparent avant qu'on y arrive
      s.near = y > s.start - (1.6 * vh + fade) && y < s.end + 1.6 * vh + fade;
    }

    for (let i = 0; i < N; i++) {
      const seg = SECTIONS[i]._seg;
      const pr = clamp((y - seg.start) / (seg.end - seg.start), 0, 1);
      const before = y < seg.start, after = y > seg.end;
      let cop;
      if (i === 0) cop = after ? 0 : smooth(1 - pr / 0.62);            // greets on landing
      else if (i === N - 1) cop = before ? 0 : smooth((pr - 0.35) / 0.3);       // holds CTA at the end
      else { const c0 = seg.copyAt, half = Math.max(c0, 1 - c0); cop = (before || after) ? 0 : smooth(1 - Math.abs(pr - c0) / half); }
      const c = copies[i];
      setStyle(c, 'opacity', cop);
      if (cop > 0.001) setStyle(c, 'transform', reduce ? 'none' : `translateY(${((0.5 - pr) * 4).toFixed(2)}vh)`);
      setStyle(c, 'pointerEvents', cop > 0.5 ? 'auto' : 'none');
    }

    const cur = SEGMENTS[ci];
    const near = clamp(cur.kind === 'dive' ? cur.si
      : (((y - cur.start) / (cur.end - cur.start)) > 0.5 ? cur.si + 1 : cur.si), 0, N - 1);
    if (near !== activeIndex) {
      activeIndex = near;
      dots.forEach((d, k) => d.classList.toggle('is-active', k === near));
      nav.querySelectorAll('.sw-nav__item').forEach((n, k) => n.classList.toggle('is-active', k === near));
      container.style.setProperty('--sw-accent', SECTIONS[near].accent || '');
    }
    scrollbarFill.style.transform = `scaleX(${clamp(y / (totalW * vh))})`;
    hint.style.opacity = clamp(1 - y / (0.5 * vh));
    if (particles) particles.style.transform = `translate3d(0, ${-y * 0.05}px, 0)`;
    ticking = false;
  }

  // (FDA) Compteur de fluidité, affiché seulement avec ?mesure dans l'adresse : pour mesurer sur
  // un vrai téléphone (Safari iPhone ne se simule pas). Images d'écran ratées, film en retard,
  // images décodées en mémoire. Toucher le compteur le remet à zéro.
  const meter = METER ? (() => {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:8px;top:8px;z-index:2147483647;font:12px/1.4 ui-monospace,monospace;color:#fff;background:rgba(0,0,0,.72);padding:6px 8px;border-radius:8px;white-space:pre;pointer-events:auto';
    document.body.appendChild(el);
    const m = { frames: 0, slow: 0, worst: 0, late: 0, last: 0 };
    el.addEventListener('click', () => { m.frames = m.slow = m.worst = m.late = 0; drawStat.n = 0; drawStat.ms = 0; });
    let shown = 0;
    return (now) => {
      if (m.last) { const dt = now - m.last; m.frames++; if (dt > 25) m.slow++; if (dt > m.worst) m.worst = dt; }
      m.last = now;
      for (const s of SEGMENTS) {
        if (!s.canvas || !s.visible) continue;
        const n = frameSpec(s).count;
        if (Math.abs(Math.round(Math.max(0, Math.min(1, s.cur)) * (n - 1)) - Math.round(s.lastDrawn)) > 3) m.late++;
      }
      if (now - shown < 500) return; shown = now;
      const mem = SEGMENTS.reduce((t, s) => t + (s.cache ? s.cache.size : 0), 0);
      el.textContent = `images ${m.frames}  ratées ${m.slow} (${m.frames ? (100 * m.slow / m.frames).toFixed(1) : 0} %)\npire ${Math.round(m.worst)} ms  film en retard ${m.late}\nen mémoire ${mem} images\ndessin ${drawStat.n ? (drawStat.ms / drawStat.n).toFixed(1) : '0'} ms${NATIVE ? '  · natif' : ''}`;
    };
  })() : null;

  function raf(now) {
    if (meter) meter(now || performance.now());
    // (FDA) un pas de recherche d'au moins une image (24 i/s) : inutile de demander deux fois la même
    const eps = isMobile() ? 0.045 : 0.03;
    {
      const y = window.scrollY || window.pageYOffset;
      const before = ys;
      if (ys < 0 || reduce || Math.abs(y - ys) < 0.5) ys = y; else ys += (y - ys) * (isMobile() ? 0.3 : 0.22);
      if (ys !== before) sceneLayout(ys);
    }
    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (s.canvas) {
        if (!s.visible && !s.near) { releaseFar(s); continue; }
        const n = frameSpec(s).count; const pos = clamp(s.cur, 0, 1) * (n - 1);
        // (FDA) on décode autour de la destination (là où le scroll va), pas autour de la position
        // lissée : sur un saut (point de la route, flick rapide), la file de décodage n'est plus
        // inondée des images du trajet, et l'image d'arrivée est prête tout de suite.
        const tpos = clamp(s.target, 0, 1) * (n - 1);
        if (s.decoding.size < 20) prefetchFrames(s, Math.round(tpos), s.target - (s.prevTarget || 0));
        else decodeFrame(s, Math.round(tpos));
        s.prevTarget = s.target;
        if (Math.abs(tpos - pos) > 2) decodeFrame(s, Math.round(pos));
        if (Math.round(pos) !== Math.round(s.lastDrawn)) drawFrame(s, pos);
        continue;
      }
      if (!s.hasClip || !s.ready || !s.video) continue;
      // Never queue a seek while the decoder is still resolving the last one.
      // On phones a fast flick would otherwise pile up seeks and freeze the clip;
      // cur keeps lerping, so we snap to the latest target the moment it's free.
      if (s.video.seeking) continue;
      if (!s.visible && Math.abs(s.cur - s.target) < 0.002) continue;
      s.cur += (s.target - s.cur) * (reduce ? 1 : (isMobile() ? 0.22 : 0.16));
      const dur = s.video.duration || 1;
      const t = clamp(s.cur, 0, 0.999) * dur;
      if (Math.abs(s.video.currentTime - t) > eps) { try { s.video.currentTime = t; } catch (e) {} }
    }
    if (alive) requestAnimationFrame(raf);
  }

  // iOS needs a user gesture before a muted video will decode/paint reliably. On the
  // first touch we prime every loaded clip (muted play→pause) so the first seek is
  // instant instead of showing a blank frame. `userReady` also makes freshly-loaded
  // clips prime themselves (see loadClip).
  let userReady = false;
  function primeVideo(v) {
    if (!isMobile() || !v) return;
    try { const p = v.play(); if (p && p.then) p.then(() => { try { v.pause(); } catch (e) {} }).catch(() => {}); }
    catch (e) {}
  }
  function onFirstGesture() {
    if (userReady) return;
    userReady = true;
    SEGMENTS.forEach(s => primeVideo(s.video));
    unlockFrames();
  }
  window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
  window.addEventListener('touchstart', onFirstGesture, { once: true, passive: true });
  window.addEventListener('wheel', onFirstGesture, { once: true, passive: true });
  window.addEventListener('keydown', onFirstGesture, { once: true });
  let alive = true;
  // (FDA) Préchargement par étapes (voir preloadFrames) : débloqué au premier geste du visiteur.
  let unlockFrames = () => {};
  let needMore = () => {};
  let capReached = () => false;

  // Particles are a per-frame cost we can't afford alongside video scrubbing on a phone.
  seedParticles(particles, reduce || coarse);
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(read); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  // Mobile browsers fire `resize` every time the URL bar slides in/out. Re-running
  // layout() there rebuilds the track height and yanks the scroll position, so on
  // touch we ignore height-only changes and only relayout when the width actually
  // changes (rotation still comes through orientationchange). layout() records the
  // width it laid out at.
  function onResize() {
    if (coarse && window.innerWidth === laidOutW) return;
    layout();
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', layout);
  window.addEventListener('load', layout);
  layout();
  requestAnimationFrame(raf);

  return {
    /** Fin de la piste en pixels (début de la page après le monde). */
    end: () => totalW * vh + vh,
    /** Précharge tous les films ; `onProgress` reçoit 0..1. */
    preload: preloadAll,
    /** Progression (0..1) du vol de la section i à la position de scroll actuelle. */
    progress: (i) => { const seg = SECTIONS[i] && SECTIONS[i]._seg; if (!seg) return 0; const y = window.scrollY || window.pageYOffset; return clamp((y - seg.start) / (seg.end - seg.start), 0, 1); },
    /** (FDA) Défile jusqu'au milieu du vol de la section i (liens « Expertises » de la navigation). */
    jumpTo: (i) => { if (SECTIONS[i] && SECTIONS[i]._seg) jumpTo(i); },
    /** Temps du film (0..1) effectivement affiché pour la section i (après remap et lissage). */
    time: (i) => { const seg = SECTIONS[i] && SECTIONS[i]._seg; return seg ? clamp(seg.cur || 0, 0, 1) : 0; },
    destroy() {
      alive = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', layout);
      window.removeEventListener('load', layout);
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('wheel', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      SEGMENTS.forEach(s => { if (s.video) { try { URL.revokeObjectURL(s.video.src); } catch (e) {} } if (s.cache) { s.cache.forEach(bm => { try { bm.close(); } catch (e) {} }); s.cache.clear(); } s.blobs = null; });
      container.replaceChildren();
      container.classList.remove('sw-root');
    },
  };

  // ---- helpers ----
  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function ctaBtns(cta) {
    let h = '';
    if (cta.primary) h += `<a class="sw-btn sw-btn--primary" href="${esc(cta.primary.href || '#')}">${esc(cta.primary.label)}</a>`;
    if (cta.secondary) h += `<a class="sw-btn sw-btn--ghost" href="${esc(cta.secondary.href || '#')}">${esc(cta.secondary.label)}</a>`;
    return h;
  }
}

function seedParticles(host, reduce) {
  if (!host || reduce) return;
  const kinds = ['dot', 'dot', 'ring'];
  const seeds = [7, 23, 41, 58, 71, 88, 12, 34, 52, 66, 83, 95, 18, 29, 47, 63, 77, 91, 5, 38, 55, 69, 82, 97];
  for (let k = 0; k < 20; k++) {
    const s = document.createElement('span');
    s.className = 'sw-pt sw-pt--' + kinds[k % kinds.length];
    s.style.left = seeds[k % seeds.length] + 'vw';
    s.style.top = ((seeds[(k * 3) % seeds.length] * 1.3) % 100) + 'vh';
    s.style.setProperty('--sw-sc', (0.5 + ((seeds[(k * 5) % seeds.length] % 60) / 60) * 1.1).toFixed(2));
    const dur = 14 + (seeds[(k * 7) % seeds.length] % 22);
    s.style.animationDuration = dur + 's';
    s.style.animationDelay = (-(seeds[(k * 2) % seeds.length] % dur)) + 's';
    host.appendChild(s);
  }
}

function injectCSS() {
  if (document.getElementById('sw-css')) return;
  const css = `
  .sw-root{--sw-bg:#F5EDE0;--sw-ink:#241d2b;--sw-ink-soft:#6a6072;--sw-accent:#8a7bb5;
    --sw-font-display:ui-rounded,"SF Pro Rounded","Segoe UI",system-ui,sans-serif;
    --sw-font-body:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,sans-serif;
    color:var(--sw-ink);font-family:var(--sw-font-body);}
  html,body{margin:0;background:var(--sw-bg,#F5EDE0);overflow-x:hidden;}
  .sw-sky{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:var(--sw-bg);}
  .sw-sky__grad{position:absolute;inset:-10%;background:linear-gradient(178deg,color-mix(in srgb,var(--sw-accent) 12%,var(--sw-bg)) 0%,var(--sw-bg) 55%,color-mix(in srgb,var(--sw-accent) 6%,var(--sw-bg)) 100%);}
  .sw-sky__glow{position:absolute;inset:0;background:radial-gradient(60% 42% at 74% 16%,color-mix(in srgb,var(--sw-accent) 22%,transparent),transparent 70%),radial-gradient(46% 34% at 50% 50%,color-mix(in srgb,#fff 45%,transparent),transparent 70%);}
  .sw-particles{position:absolute;inset:-6% -2%;will-change:transform;}
  .sw-pt{position:absolute;width:13px;height:13px;transform:scale(var(--sw-sc,1));opacity:0;animation:sw-drift linear infinite;}
  .sw-pt::before{content:"";position:absolute;inset:0;border-radius:50%;}
  .sw-pt--dot::before{background:radial-gradient(circle at 34% 30%,color-mix(in srgb,var(--sw-accent) 60%,#000),#000 82%);}
  .sw-pt--ring::before{background:transparent;border:2px solid color-mix(in srgb,var(--sw-accent) 55%,transparent);}
  @keyframes sw-drift{0%{opacity:0;transform:scale(var(--sw-sc)) translate(0,12vh) rotate(0)}12%{opacity:.5}88%{opacity:.45}100%{opacity:0;transform:scale(var(--sw-sc)) translate(4vw,-22vh) rotate(210deg)}}
  .sw-scrollbar{position:fixed;top:0;left:0;right:0;height:3px;z-index:60;background:color-mix(in srgb,var(--sw-accent) 14%,transparent);}
  .sw-scrollbar span{display:block;height:100%;width:100%;transform-origin:0 50%;transform:scaleX(0);background:var(--sw-accent);}
  .sw-topbar{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:clamp(14px,2.4vw,26px) clamp(18px,5vw,64px);}
  .sw-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--sw-ink);}
  .sw-brand__mark{width:24px;height:28px;border-radius:7px 7px 10px 10px;background:linear-gradient(160deg,var(--sw-accent),color-mix(in srgb,var(--sw-accent) 60%,#000));box-shadow:0 6px 14px color-mix(in srgb,var(--sw-accent) 40%,transparent);}
  .sw-brand__name{font-family:var(--sw-font-display);font-weight:700;font-size:1.1rem;}
  .sw-nav{display:flex;gap:4px;padding:5px;background:color-mix(in srgb,#fff 55%,transparent);backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--sw-accent) 16%,transparent);border-radius:999px;}
  .sw-nav__item{font:inherit;font-size:.82rem;color:var(--sw-ink-soft);border:0;background:transparent;cursor:pointer;padding:7px 14px;border-radius:999px;transition:color .25s,background .25s;}
  .sw-nav__item:hover{color:var(--sw-ink);} .sw-nav__item.is-active{color:#fff;background:var(--sw-accent);}
  .sw-topcta{text-decoration:none;font-weight:600;font-size:.9rem;color:#fff;background:var(--sw-ink);padding:10px 20px;border-radius:999px;white-space:nowrap;}
  .sw-stage{position:fixed;inset:0;z-index:10;pointer-events:none;}
  .sw-scene{position:absolute;inset:0;opacity:0;overflow:hidden;will-change:opacity;}
  .sw-scene__video,.sw-scene__still{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 42%;}
  .sw-scene__still{will-change:transform;} .sw-scene.has-clip .sw-scene__still{opacity:0;} .sw-scene__video{z-index:1;}
  .sw-copylayer{position:fixed;inset:0;z-index:20;pointer-events:none;}
  .sw-copylayer::before{content:"";position:absolute;inset:0;width:min(58vw,780px);background:linear-gradient(90deg,var(--sw-bg) 0%,color-mix(in srgb,var(--sw-bg) 82%,transparent) 34%,color-mix(in srgb,var(--sw-bg) 40%,transparent) 62%,transparent 100%);}
  .sw-copy{position:absolute;left:clamp(18px,5vw,64px);top:50%;transform:translateY(-50%);width:min(42vw,460px);opacity:0;will-change:opacity,transform;}
  .sw-copy__num{font-family:ui-monospace,Menlo,monospace;font-size:.74rem;letter-spacing:.12em;color:var(--sw-ink-soft);}
  .sw-copy__eyebrow{display:block;margin-top:18px;font-family:var(--sw-font-display);font-weight:700;font-size:.8rem;letter-spacing:.16em;text-transform:uppercase;color:var(--sw-accent);}
  .sw-copy__title{font-family:var(--sw-font-display);font-weight:700;color:var(--sw-ink);font-size:clamp(2rem,4.4vw,3.5rem);line-height:1.03;margin:12px 0 0;letter-spacing:-.01em;text-shadow:0 2px 20px color-mix(in srgb,var(--sw-bg) 70%,transparent);}
  .sw-copy__body{margin-top:18px;font-size:clamp(1rem,1.25vw,1.14rem);line-height:1.55;color:color-mix(in srgb,var(--sw-ink) 78%,var(--sw-ink-soft));max-width:40ch;text-shadow:0 1px 12px color-mix(in srgb,var(--sw-bg) 90%,transparent);}
  .sw-copy__tags{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 0;padding:0;}
  .sw-copy__tags li{font-size:.82rem;font-weight:600;color:color-mix(in srgb,var(--sw-accent) 70%,#000);padding:7px 14px;border-radius:999px;background:color-mix(in srgb,var(--sw-accent) 14%,#fff);border:1px solid color-mix(in srgb,var(--sw-accent) 30%,transparent);}
  .sw-copy__cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;pointer-events:auto;}
  .sw-btn{text-decoration:none;font-weight:600;font-size:.95rem;padding:13px 24px;border-radius:999px;transition:transform .2s;}
  .sw-btn--primary{color:#fff;background:var(--sw-ink);} .sw-btn--primary:hover{transform:translateY(-2px);}
  .sw-btn--ghost{color:var(--sw-ink);border:1.5px solid color-mix(in srgb,var(--sw-ink) 25%,transparent);} .sw-btn--ghost:hover{transform:translateY(-2px);}
  .sw-route{position:fixed;right:clamp(14px,2.4vw,30px);top:50%;z-index:40;transform:translateY(-50%);display:flex;flex-direction:column;gap:22px;padding:18px 10px;}
  .sw-route::before{content:"";position:absolute;left:50%;top:22px;bottom:22px;width:2px;transform:translateX(-50%);background:var(--sw-accent);opacity:.28;}
  .sw-route__dot{position:relative;border:0;background:transparent;cursor:pointer;width:14px;height:14px;display:grid;place-items:center;}
  .sw-route__dot i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--sw-accent) 40%,transparent);transition:transform .3s,background .3s,box-shadow .3s;}
  .sw-route__dot:hover i{transform:scale(1.25);background:var(--sw-accent);}
  .sw-route__dot.is-active i{background:var(--sw-accent);transform:scale(1.4);box-shadow:0 0 0 5px color-mix(in srgb,var(--sw-accent) 22%,transparent);}
  .sw-route__label{position:absolute;right:24px;top:50%;transform:translateY(-50%) translateX(6px);white-space:nowrap;font-size:.78rem;font-weight:600;color:var(--sw-ink);background:color-mix(in srgb,#fff 85%,transparent);backdrop-filter:blur(6px);padding:5px 11px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;border:1px solid color-mix(in srgb,var(--sw-accent) 14%,transparent);}
  .sw-route__dot:hover .sw-route__label,.sw-route__dot.is-active .sw-route__label{opacity:1;transform:translateY(-50%) translateX(0);}
  .sw-hint{position:fixed;left:50%;bottom:26px;z-index:30;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;font-size:.76rem;letter-spacing:.14em;text-transform:uppercase;color:var(--sw-ink-soft);transition:opacity .3s;}
  .sw-hint i{width:22px;height:34px;border-radius:12px;border:2px solid color-mix(in srgb,var(--sw-ink) 28%,transparent);position:relative;}
  .sw-hint i::after{content:"";position:absolute;left:50%;top:7px;width:4px;height:7px;border-radius:2px;background:var(--sw-accent);transform:translateX(-50%);animation:sw-wheel 1.7s ease-in-out infinite;}
  @keyframes sw-wheel{0%{opacity:0;top:6px}40%{opacity:1}100%{opacity:0;top:17px}}
  .sw-track{position:relative;z-index:1;width:100%;pointer-events:none;}
  @media (max-width:860px){
    .sw-nav{display:none;}
    .sw-copylayer::before{width:100%;height:60%;top:auto;bottom:0;background:linear-gradient(0deg,var(--sw-bg) 8%,color-mix(in srgb,var(--sw-bg) 70%,transparent) 46%,transparent 100%);}
    /* Anchor copy to the bottom, clear of the home indicator / collapsing URL bar.
       dvh + env() are progressive: browsers that lack them keep the vh fallback line. */
    .sw-copy{left:clamp(18px,5vw,64px);right:clamp(18px,5vw,64px);top:auto;bottom:clamp(64px,14vh,120px);transform:none;width:auto;max-width:560px;}
    .sw-copy{bottom:calc(clamp(56px,12dvh,110px) + env(safe-area-inset-bottom));}
    .sw-copy__title{font-size:clamp(1.9rem,7.5vw,2.7rem);}
    .sw-copy__body{max-width:none;font-size:clamp(.98rem,3.6vw,1.1rem);} .sw-scene__video,.sw-scene__still{object-position:center 46%;}
    .sw-hint{bottom:calc(20px + env(safe-area-inset-bottom));}
    .sw-route{gap:16px;right:6px;} .sw-route__label{display:none;}
  }
  /* Portrait phones crop a 16:9 clip hard; keep the framing centred so the focal
     subject (which the camera dives toward) stays in view. */
  @media (max-width:860px) and (orientation:portrait){
    .sw-scene__video,.sw-scene__still{object-position:center 44%;}
  }
  /* Touch: give the route dots a finger-sized hit area without growing the visible dot. */
  @media (hover:none) and (pointer:coarse){
    .sw-route{padding:14px 6px;}
    .sw-route__dot{width:28px;height:28px;}
    .sw-btn{padding:15px 26px;}
  }
  @media (prefers-reduced-motion:reduce){ .sw-hint i::after{animation:none;} .sw-pt{display:none;} }
  `;
  // Wrap in a cascade layer so the page's own theme tokens (unlayered
  // :root / .sw-root { --sw-bg / --sw-ink / --sw-accent … }) always win over
  // these defaults, regardless of injection order. Enables clean dark themes.
  const style = document.createElement('style'); style.id = 'sw-css';
  style.textContent = '@layer sw {\n' + css + '\n}';
  document.head.appendChild(style);
}


