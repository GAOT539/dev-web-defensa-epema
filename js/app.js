/* =========================================================
   MOTOR PRINCIPAL DE LA PRESENTACIÓN WEB INTERACTIVA
   Navegación 1–20, Respaldo Técnico, Slide 3 interactiva y Videos
   ========================================================= */
(function () {
  const TOTAL_SLIDES = 21;
  let currentSlide = 1;

  // Render initial 20 slides
  const stage = document.getElementById('slides-stage');
  stage.innerHTML = window.DefensaSlides.renderAll();

  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressFill = document.getElementById('progress-fill');
  const slideCounter = document.getElementById('slide-counter');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');

  // --- Animaciones de barras y contadores KPI ---
  function animateBarsInside(container) {
    const fills = container.querySelectorAll('.bar-fill[data-width]');
    fills.forEach(el => {
      el.style.transition = 'none';
      el.style.width = '0%';
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fills.forEach(el => {
          el.style.transition = 'width 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
          el.style.width = el.getAttribute('data-width');
        });
      });
    });
  }

  function animateCountersInside(container) {
    const nums = container.querySelectorAll('[data-count-target]');
    nums.forEach(el => {
      const target = parseFloat(el.getAttribute('data-count-target'));
      const suffix = el.getAttribute('data-count-suffix') || '';
      const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
      const duration = 700;
      const start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = (target * eased).toFixed(decimals).replace('.', ',');
        el.textContent = val + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  // --- Pausar videos al salir de una slide ---
  function pauseAllVideos() {
    document.querySelectorAll('video').forEach(v => {
      try { v.pause(); } catch (_) {}
    });
  }

  // --- Navegación principal (1 a 20) ---
  function goToSlide(num) {
    const target = Math.max(1, Math.min(TOTAL_SLIDES, num));
    pauseAllVideos();
    slides.forEach(s => s.classList.remove('active'));
    const activeEl = slides[target - 1];
    activeEl.classList.add('active');
    currentSlide = target;

    slideCounter.textContent = `${String(currentSlide).padStart(2, '0')} / ${TOTAL_SLIDES}`;
    progressFill.style.width = `${(currentSlide / TOTAL_SLIDES) * 100}%`;
    btnPrev.disabled = currentSlide === 1;
    btnNext.disabled = currentSlide === TOTAL_SLIDES;

    if (activeEl.querySelector('[data-animate-bars]')) {
      animateBarsInside(activeEl);
    }
    if (activeEl.querySelector('[data-count-target]')) {
      animateCountersInside(activeEl);
    }
  }

  btnPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
  btnNext.addEventListener('click', () => goToSlide(currentSlide + 1));

  const startBtn = document.getElementById('btn-start-defense');
  if (startBtn) startBtn.addEventListener('click', () => goToSlide(2));

  // --- Interacción Slide 3 (Problema radial: iluminar línea y mostrar impacto) ---
  const impactBar = document.getElementById('problem-impact-bar');
  document.querySelectorAll('[data-problem-line]').forEach(card => {
    const lineId = card.getAttribute('data-problem-line');
    const impactText = card.getAttribute('data-impact');
    const pathEl = document.getElementById(lineId);
    const activate = () => {
      document.querySelectorAll('.problem-path').forEach(p => p.classList.remove('lit'));
      if (pathEl) pathEl.classList.add('lit');
      if (impactBar) {
        impactBar.innerHTML = `<span><strong>⚠ ${impactText}</strong></span><span style="font-family:var(--font-mono);font-weight:800;color:var(--gold-600);white-space:nowrap;">Tabla 20 · EP-EMA</span>`;
      }
    };
    card.addEventListener('mouseenter', activate);
    card.addEventListener('click', activate);
  });

  // --- Interacción Hover en Diagrama Hexagonal (Slide 7) ---
  document.querySelectorAll('.hex-trigger').forEach(card => {
    const layer = card.getAttribute('data-hex-layer');
    const poly = document.getElementById(layer === 'outer' ? 'hex-outer' : 'hex-mid');
    card.addEventListener('mouseenter', () => poly && poly.classList.add('lit'));
    card.addEventListener('mouseleave', () => poly && poly.classList.remove('lit'));
  });

  // --- Selector de 3 vistas en Slide 12 ---
  document.querySelectorAll('[data-s12-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-s12-view');
      document.querySelectorAll('[data-s12-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const combo = document.getElementById('s12-combo-view');
      const single = document.getElementById('s12-single-view');
      if (mode === 'combo') {
        combo.style.display = 'grid';
        single.style.display = 'none';
      } else {
        const map = {
          lista: 'assets/img/interfaces/02a-vista-lista.png',
          croquis: 'assets/img/interfaces/02b-vista-croquis.png',
          cuadricula: 'assets/img/interfaces/02c-vista-cuadricula.png'
        };
        combo.style.display = 'none';
        single.src = map[mode];
        single.setAttribute('data-zoom', map[mode]);
        single.style.display = 'block';
      }
    });
  });

  // --- Conmutador Captura HD ↔ Video Demo (Slides 11–18) ---
  function setFrameMode(container, mode) {
    const capPanel = container.querySelector('[data-panel="capture"]');
    const vidPanel = container.querySelector('[data-panel="video"]');
    const vidBar = container.querySelector('[data-video-bar]');
    const videoEl = vidPanel.querySelector('video');
    const fallbackEl = vidPanel.querySelector('.video-fallback');

    container.querySelectorAll('.mode-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-mode') === mode);
    });

    if (mode === 'capture') {
      try { videoEl.pause(); } catch (_) {}
      capPanel.style.display = 'flex';
      vidPanel.style.display = 'none';
      vidBar.style.display = 'none';
    } else {
      capPanel.style.display = 'none';
      vidPanel.style.display = 'flex';
      if (videoEl.dataset.missing === '1') {
        videoEl.style.display = 'none';
        fallbackEl.style.display = 'flex';
        vidBar.style.display = 'none';
      } else {
        videoEl.style.display = 'block';
        fallbackEl.style.display = 'none';
        vidBar.style.display = 'flex';
        videoEl.play().catch(() => {});
      }
    }
  }

  document.querySelectorAll('[data-video-container]').forEach(container => {
    const videoEl = container.querySelector('video');
    const fallbackEl = container.querySelector('.video-fallback');
    const vidBar = container.querySelector('[data-video-bar]');
    const srcEl = videoEl.querySelector('source');

    const markMissing = () => {
      videoEl.dataset.missing = '1';
      if (container.querySelector('[data-panel="video"]').style.display !== 'none') {
        videoEl.style.display = 'none';
        fallbackEl.style.display = 'flex';
        vidBar.style.display = 'none';
      }
    };
    videoEl.addEventListener('error', markMissing);
    if (srcEl) srcEl.addEventListener('error', markMissing);

    container.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => setFrameMode(container, btn.getAttribute('data-mode')));
    });

    const backBtn = container.querySelector('[data-back-capture]');
    if (backBtn) backBtn.addEventListener('click', () => setFrameMode(container, 'capture'));

    container.querySelectorAll('.speed-btn[data-speed]').forEach(sbtn => {
      sbtn.addEventListener('click', () => {
        const rate = parseFloat(sbtn.getAttribute('data-speed'));
        videoEl.playbackRate = rate;
        container.querySelectorAll('.speed-btn[data-speed]').forEach(b => b.classList.remove('active'));
        sbtn.classList.add('active');
      });
    });

    const restartBtn = container.querySelector('[data-restart]');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        videoEl.currentTime = 0;
        videoEl.play().catch(() => {});
      });
    }
  });

  // --- Modal de Detalle / Respaldo ---
  const annexModal = document.getElementById('annex-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalTabs = document.getElementById('modal-tabs');
  const modalBody = document.getElementById('modal-body');

  function openAnnex(id) {
    const annex = window.DefensaAnnexes.ANNEXES[id];
    if (!annex) return;
    closeDrawer();
    closePalette();

    modalEyebrow.textContent = annex.eyebrow;
    modalTitle.textContent = annex.title;
    modalBody.innerHTML = annex.render();

    if (annex.group && window.DefensaAnnexes.GROUPS[annex.group]) {
      const grp = window.DefensaAnnexes.GROUPS[annex.group];
      modalTabs.style.display = 'flex';
      modalTabs.innerHTML = grp.map(item => `
        <button class="modal-tab ${item.id === id ? 'active' : ''}" data-open-annex="${item.id}">${item.label}</button>
      `).join('');
    } else {
      modalTabs.style.display = 'none';
      modalTabs.innerHTML = '';
    }

    annexModal.classList.add('open');
    annexModal.setAttribute('aria-hidden', 'false');

    if (modalBody.querySelector('[data-animate-bars]')) {
      animateBarsInside(modalBody);
    }

    modalBody.querySelectorAll('[data-survey-toggle]').forEach(card => {
      card.addEventListener('click', () => card.classList.toggle('open'));
    });

    const rulesFilter = modalBody.querySelector('[data-rules-filter]');
    if (rulesFilter) {
      rulesFilter.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          const cat = pill.getAttribute('data-cat');
          rulesFilter.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          modalBody.querySelectorAll('[data-rule-cat]').forEach(card => {
            card.style.display = (cat === 'all' || card.getAttribute('data-rule-cat') === cat) ? 'flex' : 'none';
          });
        });
      });
    }

    const a31Tabs = modalBody.querySelector('[data-a31-tabs]');
    if (a31Tabs) {
      a31Tabs.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          const tab = pill.getAttribute('data-tab');
          a31Tabs.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          document.getElementById('a31-perf').style.display = tab === 'perf' ? 'flex' : 'none';
          document.getElementById('a31-tests').style.display = tab === 'tests' ? 'block' : 'none';
          if (tab === 'perf') animateBarsInside(document.getElementById('a31-perf'));
        });
      });
    }

    const a32Filter = modalBody.querySelector('[data-a32-filter]');
    if (a32Filter) {
      a32Filter.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          const req = pill.getAttribute('data-req');
          a32Filter.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const grid = document.getElementById('a32-grid');
          grid.style.gridTemplateColumns = req === 'all' ? '1.5fr 1fr' : '1fr';
          modalBody.querySelectorAll('[data-req-box]').forEach(box => {
            box.style.display = (req === 'all' || box.getAttribute('data-req-box') === req) ? 'flex' : 'none';
          });
        });
      });
    }
  }

  function closeAnnex() {
    annexModal.classList.remove('open');
    annexModal.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('btn-close-annex').addEventListener('click', closeAnnex);
  annexModal.addEventListener('click', e => {
    if (e.target === annexModal) closeAnnex();
  });

  // --- Delegación global de clics ---
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');

  document.addEventListener('click', e => {
    const annexTrigger = e.target.closest('[data-open-annex]');
    if (annexTrigger) {
      e.stopPropagation();
      openAnnex(annexTrigger.getAttribute('data-open-annex'));
      return;
    }

    const slideTrigger = e.target.closest('[data-goto-slide]');
    if (slideTrigger) {
      const target = parseInt(slideTrigger.getAttribute('data-goto-slide'), 10);
      closeAnnex();
      goToSlide(target);
      return;
    }

    const zoomTrigger = e.target.closest('[data-zoom]');
    if (zoomTrigger) {
      lightboxImg.src = zoomTrigger.getAttribute('data-zoom');
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    }
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  });

  // --- Cajón Rápido de Respaldo (Tecla A) — Sin etiquetas "Anexo N" ---
  const drawer = document.getElementById('annex-drawer');
  const drawerList = document.getElementById('drawer-list');
  drawerList.innerHTML = Object.entries(window.DefensaAnnexes.ANNEXES).map(([id, a]) => `
    <button class="drawer-item" data-open-annex="${id}">
      <span class="drawer-num">${a.icon || '📄'}</span>
      <div>
        <div style="font-size:13.5px;font-weight:700;color:var(--navy-900);">${a.title}</div>
        <div style="font-size:11px;color:var(--text-muted);">${a.eyebrow}</div>
      </div>
    </button>
  `).join('');

  function openDrawer() { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
  function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
  document.getElementById('btn-open-drawer').addEventListener('click', openDrawer);
  document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });

  // --- Selector Rápido de Demos Video (Dock Slide 20) ---
  const demoModal = document.getElementById('demo-launcher-modal');
  const demoBody = document.getElementById('demo-launcher-body');
  const DEMOS = [
    { slide: 11, label: 'Demo 01 · Toma de Listas y 3 Vistas Sincronizadas', file: 'demo-01-listas-3vistas.mp4' },
    { slide: 13, label: 'Demo 02 · Registro de Observaciones, Citaciones y Permisos', file: 'demo-02-observaciones-permisos.mp4' },
    { slide: 14, label: 'Demo 03 · Reportes Operativos Bimodales (PDF y Excel)', file: 'demo-03-reportes-bimodales.mp4' },
    { slide: 16, label: 'Demo 04 · Catastro y Planificador Espacial de 27 Naves', file: 'demo-04-catastro-planificador.mp4' },
    { slide: 17, label: 'Demo 05 · Control de Supervisores, Permisos y Feriados', file: 'demo-05-control-supervisores.mp4' },
    { slide: 18, label: 'Demo 06 · Ingesta Heurística y Reconciliación en 4 Pasos', file: 'demo-06-ingesta-heuristica.mp4' }
  ];
  demoBody.innerHTML = DEMOS.map(d => `
    <button class="drawer-item" data-launch-demo="${d.slide}">
      <span class="drawer-num">▶</span>
      <div>
        <div style="font-size:14px;font-weight:700;color:var(--navy-900);">${d.label}</div>
        <div style="font-size:11.5px;color:var(--text-muted);font-family:var(--font-mono);">assets/videos/${d.file}</div>
      </div>
    </button>
  `).join('');

  demoBody.querySelectorAll('[data-launch-demo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const sNum = parseInt(btn.getAttribute('data-launch-demo'), 10);
      demoModal.classList.remove('open');
      goToSlide(sNum);
      const activeContainer = slides[sNum - 1].querySelector('[data-video-container]');
      if (activeContainer) setFrameMode(activeContainer, 'video');
    });
  });

  const btnOpenDemos = document.getElementById('btn-open-demos');
  if (btnOpenDemos) btnOpenDemos.addEventListener('click', () => demoModal.classList.add('open'));
  document.getElementById('btn-close-demos').addEventListener('click', () => demoModal.classList.remove('open'));
  demoModal.addEventListener('click', e => { if (e.target === demoModal) demoModal.classList.remove('open'); });

  // --- Paleta de Salto Rápido (Tecla G) ---
  const palette = document.getElementById('jump-palette');
  const paletteInput = document.getElementById('palette-input');
  const paletteResults = document.getElementById('palette-results');

  const SEARCH_INDEX = [
    ...slides.map((s, i) => ({ type: 'slide', num: i + 1, label: `${String(i + 1).padStart(2, '0')} · ${s.getAttribute('data-title')}` })),
    ...Object.entries(window.DefensaAnnexes.ANNEXES).map(([id, a]) => ({ type: 'annex', id, label: `${a.icon || '📄'} ${a.title}` }))
  ];

  function renderPalette(q) {
    const term = (q || '').trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(item => item.label.toLowerCase().includes(term)).slice(0, 12);
    paletteResults.innerHTML = matches.map((m, idx) => `
      <button class="palette-row ${idx === 0 ? 'selected' : ''}" data-ptype="${m.type}" data-pval="${m.type === 'slide' ? m.num : m.id}">
        <span>${m.label}</span>
        <span style="font-size:11px;color:var(--text-muted);">${m.type === 'slide' ? 'Diapositiva' : 'Respaldo'}</span>
      </button>
    `).join('') || '<div style="padding:12px;color:var(--text-muted);font-size:13px;">Sin coincidencias</div>';
  }

  function openPalette() {
    palette.classList.add('open');
    palette.setAttribute('aria-hidden', 'false');
    paletteInput.value = '';
    renderPalette('');
    setTimeout(() => paletteInput.focus(), 30);
  }
  function closePalette() {
    palette.classList.remove('open');
    palette.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('btn-open-palette').addEventListener('click', openPalette);
  palette.addEventListener('click', e => { if (e.target === palette) closePalette(); });
  paletteInput.addEventListener('input', () => renderPalette(paletteInput.value));
  paletteResults.addEventListener('click', e => {
    const row = e.target.closest('.palette-row');
    if (!row) return;
    closePalette();
    if (row.getAttribute('data-ptype') === 'slide') goToSlide(parseInt(row.getAttribute('data-pval'), 10));
    else openAnnex(row.getAttribute('data-pval'));
  });
  paletteInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const first = paletteResults.querySelector('.palette-row');
      if (first) first.click();
    }
  });

  // --- Temporizador de 20 minutos (Tecla T) ---
  const timerEl = document.getElementById('presenter-timer');
  const timerDisplay = document.getElementById('timer-display');
  let secondsLeft = 20 * 60;
  let timerRunning = false;
  let timerInterval = null;

  function renderTimer() {
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    timerDisplay.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    timerEl.classList.toggle('warn', secondsLeft <= 300 && secondsLeft > 120);
    timerEl.classList.toggle('danger', secondsLeft <= 120);
  }

  function toggleTimerVisibility() {
    timerEl.classList.toggle('visible');
    if (timerEl.classList.contains('visible') && !timerRunning) {
      timerRunning = true;
      timerInterval = setInterval(() => {
        if (secondsLeft > 0) { secondsLeft--; renderTimer(); }
      }, 1000);
    }
  }

  timerEl.addEventListener('click', () => {
    if (timerRunning) { clearInterval(timerInterval); timerRunning = false; }
    else {
      timerRunning = true;
      timerInterval = setInterval(() => { if (secondsLeft > 0) { secondsLeft--; renderTimer(); } }, 1000);
    }
  });
  timerEl.addEventListener('dblclick', () => { secondsLeft = 20 * 60; renderTimer(); });
  document.getElementById('btn-toggle-timer').addEventListener('click', toggleTimerVisibility);

  // --- Pantalla completa (Tecla F) ---
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  }
  document.getElementById('btn-fullscreen').addEventListener('click', toggleFullscreen);

  // --- Atajos de teclado globales ---
  document.addEventListener('keydown', e => {
    const typing = document.activeElement === paletteInput;
    if (e.key === 'Escape') {
      closeAnnex();
      closeDrawer();
      closePalette();
      demoModal.classList.remove('open');
      lightbox.classList.remove('open');
      return;
    }
    if (typing) return;

    const modalOpen = annexModal.classList.contains('open') || drawer.classList.contains('open') || palette.classList.contains('open') || demoModal.classList.contains('open') || lightbox.classList.contains('open');

    if (e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
      return;
    }
    if (e.key === 'g' || e.key === 'G') {
      e.preventDefault();
      palette.classList.contains('open') ? closePalette() : openPalette();
      return;
    }
    if (e.key === 't' || e.key === 'T') {
      e.preventDefault();
      toggleTimerVisibility();
      return;
    }
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      applyFontScale(fontScale + 0.05);
      return;
    }
    if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      applyFontScale(fontScale - 0.05);
      return;
    }
    if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
      return;
    }
    if (e.key === 'v' || e.key === 'V') {
      const container = slides[currentSlide - 1].querySelector('[data-video-container]');
      if (container) {
        const isCap = container.querySelector('[data-panel="capture"]').style.display !== 'none';
        setFrameMode(container, isCap ? 'video' : 'capture');
      }
      return;
    }

    if (modalOpen) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(currentSlide + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentSlide - 1);
    }
  });

  
  // --- Control dinámico de tamaño de letra (A- / A+ y teclas + / -) ---
  const DEFAULT_FONT_SCALE = 1.12;
  const MIN_FONT_SCALE = 0.85;
  const MAX_FONT_SCALE = 1.40;
  let fontScale = DEFAULT_FONT_SCALE;
  try {
    const saved = parseFloat(localStorage.getItem('defensa_font_scale'));
    if (!isNaN(saved) && saved >= MIN_FONT_SCALE && saved <= MAX_FONT_SCALE) fontScale = saved;
  } catch (_) {}

  const fontLabel = document.getElementById('font-scale-label');
  function applyFontScale(val) {
    fontScale = Math.round(Math.max(MIN_FONT_SCALE, Math.min(MAX_FONT_SCALE, val)) * 100) / 100;
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    if (fontLabel) fontLabel.textContent = `${Math.round(fontScale * 100)}%`;
    try { localStorage.setItem('defensa_font_scale', String(fontScale)); } catch (_) {}
  }

  const btnFontDown = document.getElementById('btn-font-down');
  const btnFontUp = document.getElementById('btn-font-up');
  if (btnFontDown) btnFontDown.addEventListener('click', () => applyFontScale(fontScale - 0.05));
  if (btnFontUp) btnFontUp.addEventListener('click', () => applyFontScale(fontScale + 0.05));
  if (fontLabel) fontLabel.addEventListener('click', () => applyFontScale(DEFAULT_FONT_SCALE));
  applyFontScale(fontScale);

  // Inicializar en Slide 1
  goToSlide(1);
})();
