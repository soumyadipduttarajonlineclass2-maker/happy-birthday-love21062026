/* ==========================================================================
   HAPPY BIRTHDAY, MY LOVE — SCRIPT
   Organized by section. Search "SECTION:" to jump around.
   Search "EDIT ME" to find every spot meant for your own content.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     SECTION: LOADING SCREEN
     ------------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 500);
  });
  // Fallback in case the load event already fired or media is slow
  setTimeout(() => loader.classList.add('is-hidden'), 3000);

  /* ------------------------------------------------------------------------
     SECTION: SCROLL PROGRESS — heartbeat thread / top bar
     ------------------------------------------------------------------------ */
  const heartbeatThread = document.getElementById('heartbeatThread');
  const topProgress = document.getElementById('topProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    heartbeatThread.style.setProperty('--progress', pct + '%');
    topProgress.style.setProperty('--progress', pct + '%');
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* ------------------------------------------------------------------------
     SECTION: SMOOTH SCROLL — "Begin the Journey" button
     ------------------------------------------------------------------------ */
  document.getElementById('beginJourneyBtn').addEventListener('click', () => {
    document.getElementById('story').scrollIntoView({ behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     SECTION: BACKGROUND MUSIC TOGGLE
     ------------------------------------------------------------------------ */
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('musicToggle');
  let musicPlaying = false;

  musicToggle.addEventListener('click', () => {
    if (!musicPlaying) {
      bgMusic.volume = 0.6;
      bgMusic.play().catch(() => {
        // No audio file added yet, or browser blocked playback — fail silently
      });
      musicPlaying = true;
    } else {
      bgMusic.pause();
      musicPlaying = false;
    }
    musicToggle.classList.toggle('is-playing', musicPlaying);
    musicToggle.setAttribute('aria-pressed', String(musicPlaying));
    musicToggle.setAttribute('aria-label', musicPlaying ? 'Pause background music' : 'Play background music');
  });

  /* Used later by the "Open My Heart" envelope to softly lower the volume */
  function duckMusicVolume() {
    if (musicPlaying) {
      bgMusic.volume = 0.18;
    }
  }
  function restoreMusicVolume() {
    if (musicPlaying) {
      bgMusic.volume = 0.6;
    }
  }

  /* ------------------------------------------------------------------------
     SECTION: HERO HEART PARTICLES (canvas)
     ------------------------------------------------------------------------ */
  (function heartParticles() {
    const canvas = document.getElementById('heart-canvas');
    const ctx = canvas.getContext('2d');
    const hero = document.getElementById('hero');
    let particles = [];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }
    function makeParticle() {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 100,
        size: 8 + Math.random() * 14,
        speed: 0.4 + Math.random() * 0.9,
        drift: (Math.random() - 0.5) * 0.6,
        opacity: 0.15 + Math.random() * 0.4,
        sway: Math.random() * Math.PI * 2
      };
    }
    function drawHeart(x, y, size, opacity) {
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#E3A6AE';
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(x, y + topCurveHeight);
      ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
      ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.4, x, y + size);
      ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.4, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
      ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
      ctx.fill();
      ctx.restore();
    }
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y -= p.speed;
        p.sway += 0.02;
        p.x += Math.sin(p.sway) * p.drift;
        drawHeart(p.x, p.y, p.size, p.opacity);
        if (p.y < -40) {
          Object.assign(p, makeParticle(), { y: canvas.height + 20 });
        }
      });
      requestAnimationFrame(animate);
    }
    resize();
    window.addEventListener('resize', resize);
    const count = window.innerWidth < 600 ? 16 : 28;
    for (let i = 0; i < count; i++) particles.push(makeParticle());
    if (!prefersReduced) animate();
  })();

  /* ------------------------------------------------------------------------
     SECTION: REVEAL ON SCROLL (Intersection Observer)
     Any element with class "reveal" fades/slides in once visible.
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     SECTION: PHOTO GALLERY — generate 30 items + lightbox
     EDIT ME: change GALLERY_COUNT or the alt text below to match
     your own photos once you've swapped the image files in
     assets/images/.
     ------------------------------------------------------------------------ */
  const GALLERY_COUNT = 30;
  const galleryEl = document.getElementById('masonryGallery');
  const galleryAlts = []; // EDIT ME: optionally add a custom alt string per photo, by index

  const galleryImages = [];
  for (let i = 1; i <= GALLERY_COUNT; i++) {
    const num = String(i).padStart(2, '0');
    const src = `assets/images/memory-${num}.jpg`; // EDIT ME: point this at your real photo file
    const alt = galleryAlts[i - 1] || `A favorite memory together, photo ${i}`;
    galleryImages.push({ src, alt });

    const item = document.createElement('div');
    item.className = 'masonry-item';
    item.innerHTML = `
      <img src="${src}" alt="${alt}" loading="lazy" data-index="${i - 1}">
      <span class="zoom-hint">Tap to enlarge ⤢</span>
    `;
    galleryEl.appendChild(item);
  }

  // Lightbox logic
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let currentImageIndex = 0;

  function openLightbox(index) {
    currentImageIndex = index;
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function renderLightbox() {
    const img = galleryImages[currentImageIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function showNext() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    renderLightbox();
  }
  function showPrev() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    renderLightbox();
  }

  galleryEl.addEventListener('click', (e) => {
    const img = e.target.closest('img');
    if (img) openLightbox(Number(img.dataset.index));
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxNext').addEventListener('click', showNext);
  document.getElementById('lightboxPrev').addEventListener('click', showPrev);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });

  /* ------------------------------------------------------------------------
     SECTION: VIDEO MODAL
     EDIT ME: video sources/captions live in index.html on each
     .video-card (look for data-video attributes).
     ------------------------------------------------------------------------ */
  const videoModal = document.getElementById('videoModal');
  const videoPlayer = document.getElementById('videoModalPlayer');

  function openVideo(src) {
    videoPlayer.src = src;
    videoModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    videoPlayer.play().catch(() => {});
  }
  function closeVideo() {
    videoModal.classList.remove('is-open');
    document.body.style.overflow = '';
    videoPlayer.pause();
    videoPlayer.removeAttribute('src');
    videoPlayer.load();
  }
  document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', () => openVideo(card.dataset.video));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVideo(card.dataset.video);
      }
    });
  });
  document.getElementById('videoModalClose').addEventListener('click', closeVideo);
  videoModal.addEventListener('click', (e) => { if (e.target === videoModal) closeVideo(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal.classList.contains('is-open')) closeVideo();
  });

  /* ------------------------------------------------------------------------
     SECTION: 20 REASONS I LOVE YOU — flip cards
     EDIT ME: change the text in this REASONS array. Keep it at 20
     items, or add/remove freely — the grid adjusts automatically.
     ------------------------------------------------------------------------ */
 const REASONS = [
  "Prothom video call er din tomar hashi dekhe mone hoyechilo, ei manush ta amar jibon ta bodle debe.",
  "Distance thakleo tumi shobshomoy amake tomar kache feel korate paro.",
  "Tomar ghum ghum voice ta amar shokal er shobcheye priyo sound.",
  "Jokhon amar din ta kharap jay, tomar ekta call e shob halka hoye jay.",
  "Tomar sathe kotha bolte bolte shomoy kothay ure jay bujhtei pari na.",
  "Tomar hashi ta dekhar jonno ami jekono kichu korte pari.",
  "Tomar sathe share kora prothom biryani lunch ta ekhono amar favorite memory.",
  "Tumi amar ordinary din gulokeo special kore dite paro.",
  "Tomar chokh du'to te ami shanti khuje pai, even screen er opareo.",
  "Jokhon tumi bolo 'khayecho?', tokhon mone hoy keu amar jonno chinta korche.",
  "Tomar sathe future niye shopno dekhte amar khub bhalo lage.",
  "Tomar patience amar jonne ekta gift.",
  "Tomar sathe spontaneous date gulo amar shobcheye cherished memory.",
  "Tomar sathe jhogra holeo, diner sheshe tomakei chai.",
  "Tumi amar nijer upor bishash ta fire ene dao jokhon ami nijeke niye doubt kori.",
  "Tomar sathe late-night call gulo amar diner best part.",
  "Tumi amar kotha gulo mon diye shono, even jokhon segulo meaningless mone hoy.",
  "Hajar mile dure thekeo tumi amar shobcheye kacher manush.",
  "Protidin notun kore tomar preme porar ekta karon khuje pai.",
  "Karon tumi tumi — ar amar kache tar cheye beshi perfect kichu nei. ❤️"
];

  const reasonsGrid = document.getElementById('reasonsGrid');
  REASONS.forEach((reason, i) => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.innerHTML = `
      <div class="flip-card-inner" tabindex="0" role="button"
           aria-label="Reveal reason ${i + 1} of ${REASONS.length}">
        <div class="flip-face flip-front">
          <span class="num">${i + 1}</span>
          <span class="hint">tap to reveal</span>
        </div>
        <div class="flip-face flip-back">${reason}</div>
      </div>
    `;
    const flip = () => card.classList.toggle('is-flipped');
    card.querySelector('.flip-card-inner').addEventListener('click', flip);
    card.querySelector('.flip-card-inner').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
    reasonsGrid.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     SECTION: HIDDEN LOVE NOTE — envelope open + multi-page letter modal
     EDIT ME: list your handwritten page images here, in order. Add or
     remove entries freely — the modal's prev/next/counter adapt
     automatically to however many pages you include.
     ------------------------------------------------------------------------ */
  const NOTE_PAGES = [
    { src: 'assets/images/love-note-1.jpeg', alt: 'Handwritten letter, page 1' },
    { src: 'assets/images/love-note-2.jpeg', alt: 'Handwritten letter, page 2' },
    { src: 'assets/images/love-note-3.jpeg', alt: 'Handwritten letter, page 3' }
  ];

  const envelope = document.getElementById('envelope');
  const openHeartBtn = document.getElementById('openHeartBtn');
  const readLetterBtn = document.getElementById('readLetterBtn');
  const envelopeLetterPeek = document.getElementById('envelopeLetterPeek');

  openHeartBtn.addEventListener('click', () => {
    envelope.classList.add('is-open');
    duckMusicVolume();
    openHeartBtn.textContent = 'My Heart Is Open ❤️';
    openHeartBtn.disabled = true;
    envelopeLetterPeek.removeAttribute('tabindex'); // now reachable by keyboard
    readLetterBtn.classList.add('is-shown');
    // Restore music volume after a while, in case they keep scrolling
    setTimeout(restoreMusicVolume, 12000);
  });

  // Note modal logic (mirrors the photo lightbox, but for letter pages)
  const noteModal = document.getElementById('noteModal');
  const noteModalImg = document.getElementById('noteModalImg');
  const noteModalCounter = document.getElementById('noteModalCounter');
  let currentPageIndex = 0;

  function openNoteModal(index) {
    currentPageIndex = index;
    renderNotePage();
    noteModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function renderNotePage() {
    const page = NOTE_PAGES[currentPageIndex];
    noteModalImg.src = page.src;
    noteModalImg.alt = page.alt;
    noteModalCounter.textContent = `Page ${currentPageIndex + 1} of ${NOTE_PAGES.length}`;
  }
  function closeNoteModal() {
    noteModal.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function nextNotePage() {
    currentPageIndex = (currentPageIndex + 1) % NOTE_PAGES.length;
    renderNotePage();
  }
  function prevNotePage() {
    currentPageIndex = (currentPageIndex - 1 + NOTE_PAGES.length) % NOTE_PAGES.length;
    renderNotePage();
  }

  envelopeLetterPeek.addEventListener('click', () => openNoteModal(0));
  readLetterBtn.addEventListener('click', () => openNoteModal(0));
  document.getElementById('noteModalClose').addEventListener('click', closeNoteModal);
  document.getElementById('noteModalNext').addEventListener('click', nextNotePage);
  document.getElementById('noteModalPrev').addEventListener('click', prevNotePage);
  noteModal.addEventListener('click', (e) => { if (e.target === noteModal) closeNoteModal(); });
  document.addEventListener('keydown', (e) => {
    if (!noteModal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeNoteModal();
    if (e.key === 'ArrowRight') nextNotePage();
    if (e.key === 'ArrowLeft') prevNotePage();
  });

  /* ------------------------------------------------------------------------
     SECTION: BIRTHDAY LETTER — typewriter effect
     EDIT ME: replace this letter text with your own words. Keep
     blank lines (\n\n) wherever you want a paragraph break.
     ------------------------------------------------------------------------ */
  const LETTER_TEXT = `Happy birthday to the person who turned my ordinary life into something worth writing about.

I don't think I've ever told you this plainly enough: you make everything feel lighter. The bad days are shorter when you're in them, and the good days are better because I get to share them with you.

Today isn't really about cake or candles — it's about celebrating the fact that you exist, exactly as you are, and that somehow, impossibly, I get to love you.

So here's to Our First year of inside jokes, late-night video calls , and falling for you in new ways I didn't know were possible.

I love you more than this letter could ever say.`;

  const typewriterEl = document.getElementById('typewriterText');
  let typewriterStarted = false;

  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    let i = 0;
    typewriterEl.innerHTML = '<span class="cursor">&nbsp;</span>';
    const speed = 22;
    function type() {
      if (i < LETTER_TEXT.length) {
        typewriterEl.innerHTML = LETTER_TEXT.slice(0, i + 1).replace(/\n/g, '<br>') + '<span class="cursor">&nbsp;</span>';
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }

  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startTypewriter();
        letterObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  letterObserver.observe(document.getElementById('letter'));

  /* ------------------------------------------------------------------------
     SECTION: COUNTDOWN — "Until We Meet Again"
     EDIT ME: set COUNTDOWN_TARGET to the date/time you'll next be
     together, e.g. new Date('2026-08-15T18:00:00')
     ------------------------------------------------------------------------ */
  const COUNTDOWN_TARGET = new Date('2026-07-05T18:00:00');

  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');
  const countdownGrid = document.getElementById('countdownGrid');
  const countdownDone = document.getElementById('countdownDone');

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const now = new Date();
    const diff = COUNTDOWN_TARGET - now;
    if (diff <= 0) {
      countdownGrid.style.display = 'none';
      countdownDone.style.display = 'block';
      clearInterval(countdownInterval);
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  }
  updateCountdown();
  const countdownInterval = setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     SECTION: MEMORY JAR — random message picker
     EDIT ME: edit/add/remove strings in this array. As many as you like.
     ------------------------------------------------------------------------ */
  const JAR_MESSAGES = [
  "Tomar message ta amar diner favorite notification. ❤️",
  "Joto janmo hok, prottek bar tomakei choose korbo.",
  "Tumi jekhanei thako, amar kache setai home.",
  "Tomar sathe kotha bollei amar shob tension halka hoye jay.",
  "Protidin ektu ektu kore aro beshi tomar preme pori.",
  "Tomar sathe chupchap thakao amar favorite moment.",
  "Tomake bhalobasha amar jiboner shobcheye easy decision.",
  "Tomake niye kokhono second thought aseni, ar ashbeo na.",
  "Tomar call ashle amar mon ta ekdom khushi hoye jay.",
  "Tumi amar jiboner shobcheye shundor coincidence.",
  "Tomar bhalobashar khomota ta amar khub bhalo lage.",
  "Tumi amar aaj, kal, ar shob agami diner golpo.",
  "Tomake niye prottek memory amar kache special.",
  "Tomar sathe ordinary din gulo o festival er moto lage.",
  "Distance thakleo tumi amar shobcheye safe place. 💕"
];
  let lastJarIndex = -1;
  const jarBtn = document.getElementById('jarBtn');
  const jarMessage = document.getElementById('jarMessage');

  jarBtn.addEventListener('click', () => {
    let idx;
    do {
      idx = Math.floor(Math.random() * JAR_MESSAGES.length);
    } while (idx === lastJarIndex && JAR_MESSAGES.length > 1);
    lastJarIndex = idx;

    jarMessage.classList.remove('is-visible');
    setTimeout(() => {
      jarMessage.textContent = `"${JAR_MESSAGES[idx]}"`;
      jarMessage.classList.add('is-visible');
    }, 200);
  });

  /* ------------------------------------------------------------------------
     SECTION: FINAL SURPRISE — floating background photos + fade-in
     EDIT ME: change which memory photos float here by editing the
     "indices" array (these refer to memory-01.svg .. memory-30.svg).
     ------------------------------------------------------------------------ */
  const finalPhotos = document.getElementById('finalPhotos');
  const floatIndices = [3, 7, 12, 18, 22, 27]; // EDIT ME: pick favorite photo numbers
  const positions = [
    { top: '8%', left: '6%', rot: '-8deg' },
    { top: '14%', left: '78%', rot: '6deg' },
    { top: '64%', left: '4%', rot: '5deg' },
    { top: '70%', left: '80%', rot: '-5deg' },
    { top: '36%', left: '88%', rot: '9deg' },
    { top: '40%', left: '2%', rot: '-7deg' }
  ];
  floatIndices.forEach((num, i) => {
    const img = document.createElement('img');
    img.className = 'final-photo';
    img.src = `assets/images/memory-${String(num).padStart(2, '0')}.jpg`;
    img.alt = '';
    img.loading = 'lazy';
    const pos = positions[i] || positions[0];
    img.style.top = pos.top;
    img.style.left = pos.left;
    img.style.setProperty('--rot', pos.rot);
    img.style.animationDelay = `${i * 0.8}s`;
    finalPhotos.appendChild(img);
  });

  const finalContent = document.getElementById('finalContent');
  const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        finalContent.classList.add('is-visible');
        finalObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  finalObserver.observe(document.getElementById('final'));

  /* ------------------------------------------------------------------------
     SECTION: FINAL HEART BUTTON — confetti + reveal + collage
     EDIT ME: the collage pulls from the same memory photos array;
     change "collageIndices" to pick your favorites.
     ------------------------------------------------------------------------ */
  const finalHeartBtn = document.getElementById('finalHeartBtn');
  const finalReveal = document.getElementById('finalReveal');
  const finalCollage = document.getElementById('finalCollage');
  const collageIndices = [2, 11, 15, 19, 24, 29 ];
  let collageBuilt = false;

  finalHeartBtn.addEventListener('click', () => {
    fireConfetti();
    finalReveal.classList.add('is-shown');
    finalHeartBtn.disabled = true;
    finalHeartBtn.style.opacity = '0.5';

    if (!collageBuilt) {
      collageBuilt = true;
      collageIndices.forEach(num => {
        const img = document.createElement('img');
        img.src = `assets/images/memory-${String(num).padStart(2, '0')}.jpg`;
        img.alt = 'A favorite memory together';
        img.loading = 'lazy';
        finalCollage.appendChild(img);
      });
    }

    finalReveal.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  /* ------------------------------------------------------------------------
     SECTION: CONFETTI (lightweight, no dependencies)
     ------------------------------------------------------------------------ */
  function fireConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#E3A6AE', '#C9A66B', '#F3D7DA', '#E8C9A0', '#FBF4EE'];
    const pieces = [];
    const count = window.innerWidth < 600 ? 90 : 160;

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.3,
        size: 6 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: 2 + Math.random() * 3,
        speedX: (Math.random() - 0.5) * 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        shape: Math.random() > 0.5 ? 'heart' : 'square'
      });
    }

    let frame = 0;
    const maxFrames = 260;

    function drawPiece(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'square') {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        const s = p.size / 2;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(0, 0, -s, 0, -s, s * 0.3);
        ctx.bezierCurveTo(-s, s * 0.7, 0, s, 0, s * 1.3);
        ctx.bezierCurveTo(0, s, s, s * 0.7, s, s * 0.3);
        ctx.bezierCurveTo(s, 0, 0, 0, 0, s * 0.3);
        ctx.fill();
      }
      ctx.restore();
    }

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        drawPiece(p);
      });
      frame++;
      if (frame < maxFrames) {
        requestAnimationFrame(loop);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    loop();
  }

  window.addEventListener('resize', () => {
    const canvas = document.getElementById('confetti-canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

});
