/* =========================================================
   RENDERIZADO DE LAS 20 DIAPOSITIVAS PRINCIPALES (EP-EMA)
   Sin etiquetas visibles de "Anexo N", métricas destacadas
   y botones de cumplimiento en cada objetivo
   ========================================================= */
window.DefensaSlides = (function () {
  const HEADER = (eyebrow, title) => `
    <div class="slide-header">
      <div class="slide-header-left">
        <div class="slide-eyebrow">${eyebrow}</div>
        ${title ? `<h2 class="slide-title">${title}</h2>` : ''}
      </div>
      <img src="assets/img/logo-uta.png" alt="Universidad Técnica de Ambato" class="header-logo-uta" />
    </div>
  `;

  const INTERFACES = [
    {
      num: 11,
      eyebrow: 'INTERFACES 01 · TOMA DE LISTAS',
      title: 'Panel Principal de las 27 Naves',
      url: 'http://servidor-epema:5050/listas',
      img: 'assets/img/interfaces/01-toma-listas.png',
      video: 'assets/videos/demo-01-listas-3vistas.mp4',
      badges: ['27 naves oficiales', 'Inicialización diaria 02:00 AM', 'Aislamiento multi-tenant por supervisor'],
      extraBtn: ''
    },
    {
      num: 12,
      eyebrow: 'INTERFACES 02 · CONTROL DIARIO EN CAMPO',
      title: 'Tres Vistas Sincronizadas (Lista, Croquis y Cuadrícula)',
      url: 'http://servidor-epema:5050/listas · Vista Sincronizada',
      isMultiView: true,
      img: 'assets/img/interfaces/02b-vista-croquis.png',
      video: 'assets/videos/demo-01-listas-3vistas.mp4',
      badges: ['3 vistas sincronizadas en tiempo real', 'Persistencia selectiva', 'Diseño Mobile-First'],
      extraBtn: ''
    },
    {
      num: 13,
      eyebrow: 'INTERFACES 03 · NOVEDADES Y PERMISOS',
      title: 'Registro de Observaciones, Citaciones y Notificaciones',
      url: 'http://servidor-epema:5050/listas · Ficha del Comerciante',
      img: 'assets/img/interfaces/03-observaciones.png',
      video: 'assets/videos/demo-02-observaciones-permisos.mp4',
      badges: ['Observación General, Citación y Notificación', 'Nº de documento obligatorio', 'Permisos sin solapamiento'],
      extraBtn: ''
    },
    {
      num: 14,
      eyebrow: 'INTERFACES 04 · REPORTES OPERATIVOS',
      title: 'Matriz de 5 Estados y Exportación Bimodal',
      url: 'http://servidor-epema:5050/reportes',
      img: 'assets/img/interfaces/04-reportes.png',
      video: 'assets/videos/demo-03-reportes-bimodales.mp4',
      badges: ['Estados: Presente (P), Ausente (A), Permiso (Pm), Justificado (J), Vacante (V)', 'Exportación PDF vectorial y Excel multi-hoja'],
      extraBtn: ''
    },
    {
      num: 15,
      eyebrow: 'INTERFACES 05 · CATASTRO COMERCIAL',
      title: 'Directorio Centralizado de Comerciantes',
      url: 'http://servidor-epema:5050/catastro',
      img: 'assets/img/interfaces/05-catastro.png',
      video: 'assets/videos/demo-04-catastro-planificador.mp4',
      badges: ['2.254 registros activos', 'Búsqueda instantánea (190 ms)', 'Modo Solo Lectura para Supervisores'],
      extraBtn: ''
    },
    {
      num: 16,
      eyebrow: 'INTERFACES 06 · NAVES Y PUESTOS',
      title: 'Gestión de Naves y Planificador Espacial Vectorial',
      url: 'http://servidor-epema:5050/naves',
      img: 'assets/img/interfaces/06-naves-planificador.png',
      video: 'assets/videos/demo-04-catastro-planificador.mp4',
      badges: ['Cuadrícula vectorial de 27 naves', 'Renombre atómico triple', 'Certificación oficial de vacantes'],
      extraBtn: ''
    },
    {
      num: 17,
      eyebrow: 'INTERFACES 07 · AUDITORÍA INTERNA',
      title: 'Control de Supervisores, Contingencias y Feriados',
      url: 'http://servidor-epema:5050/controlsupervisores',
      img: 'assets/img/interfaces/07-control-supervisores.png',
      video: 'assets/videos/demo-05-control-supervisores.mp4',
      badges: ['Bitácora inmutable de sesiones', 'Reemplazo temporal / Persistencia automática', 'Reglas de días no laborables'],
      extraBtn: ''
    },
    {
      num: 18,
      eyebrow: 'INTERFACES 08 · INGESTA HEURÍSTICA',
      title: 'Ingreso de Catastro e Importación Masiva',
      url: 'http://servidor-epema:5050/ingreso-catastro',
      img: 'assets/img/interfaces/08-ingreso-catastro.png',
      video: 'assets/videos/demo-06-ingesta-heuristica.mp4',
      badges: ['Formatos .xlsx, .xls, .csv y .xml', 'Simulación y reconciliación en 4 pasos', '0% duplicados exactos'],
      extraBtn: `<button class="btn-annex" data-open-annex="anexo-27">⚙ Ver 18 Reglas Heurísticas ↗</button>`
    }
  ];

  function renderInterfaceSlide(cfg) {
    const multiTabs = cfg.isMultiView ? `
      <div class="filter-bar" style="margin-right:auto;margin-left:10px;">
        <button class="filter-pill active" data-s12-view="combo">3 Vistas Juntas</button>
        <button class="filter-pill" data-s12-view="croquis">Croquis</button>
        <button class="filter-pill" data-s12-view="lista">Lista</button>
        <button class="filter-pill" data-s12-view="cuadricula">Cuadrícula</button>
      </div>
    ` : '';

    const captureContent = cfg.isMultiView ? `
      <div id="s12-combo-view" style="display:grid;grid-template-columns:0.8fr 1.65fr 0.8fr;gap:10px;width:100%;height:100%;padding:10px;background:#F8FAFC;align-items:center;">
        <img src="assets/img/interfaces/02a-vista-lista.png" alt="Vista Lista" class="iface-img" data-zoom="assets/img/interfaces/02a-vista-lista.png" style="border-radius:8px;border:1px solid #CBD5E1;max-height:100%;" />
        <img src="assets/img/interfaces/02b-vista-croquis.png" alt="Vista Croquis" class="iface-img" data-zoom="assets/img/interfaces/02b-vista-croquis.png" style="border-radius:8px;border:1px solid #CBD5E1;max-height:100%;" />
        <img src="assets/img/interfaces/02c-vista-cuadricula.png" alt="Vista Cuadrícula" class="iface-img" data-zoom="assets/img/interfaces/02c-vista-cuadricula.png" style="border-radius:8px;border:1px solid #CBD5E1;max-height:100%;" />
      </div>
      <img id="s12-single-view" src="${cfg.img}" alt="${cfg.title}" class="iface-img" data-zoom="${cfg.img}" style="display:none;" />
    ` : `<img src="${cfg.img}" alt="${cfg.title}" class="iface-img" data-zoom="${cfg.img}" />`;

    return `
      <section class="slide" data-slide="${cfg.num}" data-title="${cfg.eyebrow}">
        ${HEADER(cfg.eyebrow, cfg.title)}
        <div class="slide-body" style="justify-content:stretch;">
          <div class="browser-frame stagger-1" data-video-container data-video-src="${cfg.video}">
            <div class="browser-toolbar">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="browser-dots">
                  <span class="browser-dot" style="background:#EF4444;"></span>
                  <span class="browser-dot" style="background:#F59E0B;"></span>
                  <span class="browser-dot" style="background:#22C55E;"></span>
                </div>
                <span class="browser-url">${cfg.url}</span>
                ${multiTabs}
              </div>
              <div class="mode-switch">
                <button class="mode-btn active" data-mode="capture">🖼 Captura HD</button>
                <button class="mode-btn" data-mode="video">▶ Video Demo</button>
              </div>
            </div>
            <div class="media-viewport" data-panel="capture">
              ${captureContent}
            </div>
            <div class="media-viewport" data-panel="video" style="display:none;flex-direction:column;">
              <video class="demo-video" muted playsinline controls preload="metadata">
                <source src="${cfg.video}" type="video/mp4" />
              </video>
              <div class="video-fallback" style="display:none;">
                <div style="font-size:2.5rem;">🎬</div>
                <h3 style="font-size:1.188rem;">Video Demo pendiente de colocar</h3>
                <p style="font-size:0.844rem;color:#CBD5E1;max-width:520px;line-height:1.45;">
                  Cuando grabes el funcionamiento de este módulo, guarda el archivo exactamente en:
                </p>
                <code>${cfg.video}</code>
                <button class="btn-annex" data-back-capture style="margin-top:6px;">← Volver a Captura HD</button>
              </div>
            </div>
            <div class="video-controls-bar" data-video-bar style="display:none;">
              <span style="color:#94A3B8;">Velocidad de reproducción:</span>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="speed-btn active" data-speed="1">1x</button>
                <button class="speed-btn" data-speed="1.25">1.25x</button>
                <button class="speed-btn" data-speed="1.5">1.5x</button>
                <button class="speed-btn" data-speed="2">2x</button>
                <button class="speed-btn" data-restart>↺ Reiniciar</button>
              </div>
            </div>
          </div>
          <div class="iface-badges stagger-2">
            <div class="pill-list">
              ${cfg.badges.map(b => `<span class="info-pill">✓ ${b}</span>`).join('')}
            </div>
            ${cfg.extraBtn}
          </div>
        </div>
      </section>
    `;
  }

  function renderAll() {
    const slidesHTML = [
      /* ================= SLIDE 01: PORTADA ================= */
      `
      <section class="slide slide-dark active" data-slide="1" data-title="Portada">
        <div class="cover-top stagger-1">
          <div class="cover-faculty">
            <span class="cover-faculty-bar"></span>
            <span class="cover-faculty-text">Facultad de Ingeniería en Sistemas, Electrónica e Industrial</span>
          </div>
          <div class="uta-pill">
            <img src="assets/img/logo-uta.png" alt="Universidad Técnica de Ambato" />
          </div>
        </div>

        <div class="cover-center">
          <h1 class="cover-title stagger-2">
            APLICACIÓN WEB BASADA EN ARQUITECTURA HEXAGONAL PARA LA GESTIÓN Y CONTROL INTERNO DE LOS COMERCIANTES CATASTRADOS DE LA EMPRESA PÚBLICA MUNICIPAL MERCADO MAYORISTA AMBATO
          </h1>
          <div class="cover-accent-line stagger-3"></div>
          <div class="cover-degree stagger-4">Ingeniero en Tecnologías de la Información</div>
          <button class="btn-annex stagger-5" id="btn-start-defense" style="margin-top:6px;">Iniciar Defensa →</button>
        </div>

        <div class="cover-footer stagger-5">
          <div class="cover-authors">
            <div><strong>Autor:</strong> Gabriel Alejandro Ocampo Tixi</div>
            <div><strong>Tutor:</strong> Ing. Clay Fernando Aldás Flores, Mg.</div>
          </div>
          <div class="cover-meta-right">
            <span class="cover-location">Ambato – Ecuador</span>
            <span class="cover-year">2026</span>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 02: OBJETIVOS (CON BOTONES DE CUMPLIMIENTO) ================= */
      `
      <section class="slide" data-slide="2" data-title="01 · Objetivos de la Investigación">
        ${HEADER('01 · OBJETIVOS DE LA INVESTIGACIÓN', 'Propósito y Cumplimiento por Objetivo')}
        <div class="slide-body">
          <div class="grid-objectives">
            <div class="card card-blue obj-general-card stagger-1">
              <div class="obj-label">Objetivo General</div>
              <p class="obj-general-text">
                Desarrollar una aplicación web basada en arquitectura hexagonal para la gestión y control interno de los comerciantes catastrados de la Empresa Pública Municipal Mercado Mayorista Ambato.
              </p>
              <button class="btn-annex" data-goto-slide="19" style="margin-top:18px;width:fit-content;">Ver Validación Final (94,29%) →</button>
            </div>
            <div class="obj-list">
              <div class="obj-item stagger-2">
                <div class="obj-num">01</div>
                <div>
                  <p class="obj-text"><strong>Analizar</strong> el proceso actual de gestión de los comerciantes catastrados de la Empresa Pública Municipal Mercado Mayorista Ambato.</p>
                  <button class="btn-obj-jump" data-goto-slide="5">Ir al cumplimiento · Diagnóstico y Resultados →</button>
                </div>
              </div>
              <div class="obj-item stagger-3">
                <div class="obj-num">02</div>
                <div>
                  <p class="obj-text"><strong>Investigar</strong> la arquitectura hexagonal y sus principios fundamentales en el desarrollo de aplicaciones web.</p>
                  <button class="btn-obj-jump" data-goto-slide="7">Ir al cumplimiento · Arquitectura Hexagonal y Stack →</button>
                </div>
              </div>
              <div class="obj-item stagger-4">
                <div class="obj-num">03</div>
                <div>
                  <p class="obj-text"><strong>Implementar</strong> una aplicación web basada en arquitectura hexagonal para la gestión de los comerciantes catastrados de la Empresa Pública Municipal Mercado Mayorista Ambato.</p>
                  <button class="btn-obj-jump" data-goto-slide="9">Ir al cumplimiento · Desarrollo y Plataforma →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 03: PLANTEAMIENTO DEL PROBLEMA (MEJORADA) ================= */
      `
      <section class="slide" data-slide="3" data-title="02 · Planteamiento del Problema">
        ${HEADER('02 · PLANTEAMIENTO DEL PROBLEMA', 'Cuellos de Botella y Riesgos Operativos en la EP-EMA')}
        <div class="slide-body" style="align-items:center;">
          <div class="problem-stage">
            <svg class="problem-svg" viewBox="0 0 1000 400" preserveAspectRatio="none">
              <path id="p-line-1" class="draw-line problem-path" d="M 355 100 C 405 100, 405 200, 440 200" fill="none" stroke="#1E3F66" stroke-width="3" />
              <path id="p-line-2" class="draw-line problem-path" d="M 355 300 C 405 300, 405 200, 440 200" fill="none" stroke="#1E3F66" stroke-width="3" />
              <path id="p-line-3" class="draw-line problem-path" d="M 645 100 C 595 100, 595 200, 560 200" fill="none" stroke="#1E3F66" stroke-width="3" />
              <path id="p-line-4" class="draw-line problem-path" d="M 645 300 C 595 300, 595 200, 560 200" fill="none" stroke="#1E3F66" stroke-width="3" />
            </svg>

            <div class="problem-col">
              <div class="card problem-card stagger-2" data-problem-line="p-line-1" data-impact="Riesgo Crítico: Nula trazabilidad sobre rondas de inspección, naves sin control ante licencias y vulnerabilidad ante auditorías.">
                <div class="problem-card-head">
                  <span>🔎 Nula trazabilidad</span>
                  <span class="risk-pill risk-critico">Crítico</span>
                </div>
                <div class="problem-card-body">
                  <div class="problem-metric">0%</div>
                  <div class="problem-desc">Sin auditoría de rondas ni control de cambios sobre el padrón.</div>
                </div>
              </div>
              <div class="card problem-card stagger-3" data-problem-line="p-line-2" data-impact="Riesgo Alto: Interrupción constante del recorrido en naves, tiempos muertos de 15 a 30 min por consulta y sobrecarga en TICs.">
                <div class="problem-card-head">
                  <span>🚶 Dependencia de TICs</span>
                  <span class="risk-pill risk-alto">Alto</span>
                </div>
                <div class="problem-card-body">
                  <div class="problem-metric">15–30m</div>
                  <div class="problem-desc">Traslados físicos a la oficina técnica por cada consulta en campo.</div>
                </div>
              </div>
            </div>

            <div class="problem-center stagger-1">
              <span>Control Fragmentado en la EP-EMA</span>
              <span style="font-family:var(--font-mono);font-size:0.812rem;color:var(--gold-400);font-weight:700;">74,29% deficiencia global</span>
            </div>

            <div class="problem-col">
              <div class="card problem-card stagger-2" data-problem-line="p-line-3" data-impact="Riesgo Crítico: 70% de incidencia en duplicidad de comerciantes, pérdida del código CIU y desfase entre bodegas y puestos.">
                <div class="problem-card-head">
                  <span>📄 Duplicidad catastral</span>
                  <span class="risk-pill risk-critico">Crítico</span>
                </div>
                <div class="problem-card-body">
                  <div class="problem-metric">70%</div>
                  <div class="problem-desc">Incidencia de registros duplicados e inconsistentes entre hojas.</div>
                </div>
              </div>
              <div class="card problem-card stagger-3" data-problem-line="p-line-4" data-impact="Riesgo Alto: Pérdida o deterioro de hojas físicas de asistencia, posible alteración posterior e imposibilidad de consolidar en tiempo real.">
                <div class="problem-card-head">
                  <span>📝 Registro en papel</span>
                  <span class="risk-pill risk-alto">Alto</span>
                </div>
                <div class="problem-card-body">
                  <div class="problem-metric">100%</div>
                  <div class="problem-desc">Asistencia manual en papel sujeta a extravío y deterioro diario.</div>
                </div>
              </div>
            </div>
          </div>

          <div id="problem-impact-bar" class="problem-impact-bar stagger-4" style="width:100%;">
            <span><strong>💡 Impacto operativo (pasa el cursor por cada tarjeta):</strong> El manejo fragmentado impide auditar rondas y genera tiempos muertos críticos en las 27 naves.</span>
            <span style="font-family:var(--font-mono);font-weight:800;color:var(--blue-800);white-space:nowrap;">n = 10 supervisores</span>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 04: MODALIDAD DE LA INVESTIGACIÓN ================= */
      `
      <section class="slide" data-slide="4" data-title="03 · Modalidad de la Investigación">
        ${HEADER('03 · MODALIDAD DE LA INVESTIGACIÓN', 'Enfoque Mixto y Modalidades Aplicadas')}
        <div class="slide-body">
          <div class="stat-strip stagger-1">
            <div class="stat-card gold">
              <div class="stat-big">α = 0,87</div>
              <div class="stat-meta">
                <div class="stat-title">Alfa de Cronbach</div>
                <div class="stat-desc">Alta fiabilidad interna (umbral &gt; 0,80 · 11 ítems Likert)</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-big">n = 14</div>
              <div class="stat-meta">
                <div class="stat-title">Censo Poblacional</div>
                <div class="stat-desc">10 supervisores, 1 Director, 1 Jefe Operativo, 2 TICs</div>
              </div>
            </div>
            <div class="stat-card green">
              <div class="stat-big">5 Fichas</div>
              <div class="stat-meta">
                <div class="stat-title">Revisión Sistemática</div>
                <div class="stat-desc">Scopus, IEEE Xplore, ScienceDirect y repositorio UTA</div>
              </div>
            </div>
          </div>

          <div class="grid-2">
            <div class="card card-blue clickable stagger-2" data-open-annex="anexo-24">
              <h3 style="font-size: clamp(1.0rem,1.4vw,1.312rem);">📊 Enfoque Cuantitativo</h3>
              <p style="font-size: clamp(0.781rem,1.02vw,0.906rem);color:#E2E8F0;line-height:1.42;">
                Medición objetiva con encuesta Likert (11 ítems, <strong>α = 0,87</strong>) sobre acceso, tiempos y deficiencias.
              </p>
              <span class="action-badge">Explorar resultados por enfoque ↗</span>
            </div>
            <div class="card card-navy clickable stagger-2" data-open-annex="anexo-24">
              <h3 style="font-size: clamp(1.0rem,1.4vw,1.312rem);">💬 Enfoque Cualitativo</h3>
              <p style="font-size: clamp(0.781rem,1.02vw,0.906rem);color:#CBD5E1;line-height:1.42;">
                Entrevista directiva al Director Comercial y observación directa en campo: cuellos de botella y requisitos.
              </p>
              <span class="action-badge">Explorar resultados por enfoque ↗</span>
            </div>
          </div>

          <div class="grid-3">
            <div class="card clickable stagger-3" data-open-annex="anexo-21">
              <h3 style="font-size: clamp(0.969rem,1.25vw,1.188rem);color:var(--navy-900);">📍 De Campo</h3>
              <p style="font-size: clamp(0.781rem,1vw,0.875rem);color:var(--text-secondary);line-height:1.4;">
                Recolección directa en naves EP-EMA mediante encuesta, entrevista y ficha de observación.
              </p>
              <span class="action-badge">Ver detalle de Campo ↗</span>
            </div>
            <div class="card clickable stagger-4" data-open-annex="anexo-22">
              <h3 style="font-size: clamp(0.969rem,1.25vw,1.188rem);color:var(--navy-900);">💻 Aplicada</h3>
              <p style="font-size: clamp(0.781rem,1vw,0.875rem);color:var(--text-secondary);line-height:1.4;">
                Solución web operativa desplegada en red local para resolver un problema real y cotidiano.
              </p>
              <span class="action-badge">Ver detalle Aplicada ↗</span>
            </div>
            <div class="card clickable stagger-5" data-open-annex="anexo-23">
              <h3 style="font-size: clamp(0.969rem,1.25vw,1.188rem);color:var(--navy-900);">📖 Documental</h3>
              <p style="font-size: clamp(0.781rem,1vw,0.875rem);color:var(--text-secondary);line-height:1.4;">
                Revisión sistemática de fuentes bibliográficas sobre arquitectura hexagonal (5 fichas base).
              </p>
              <span class="action-badge">Ver 5 Fichas Base ↗</span>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 05: RESULTADOS OE1 - DEFICIENCIAS ================= */
      `
      <section class="slide" data-slide="5" data-title="04 · Resultados OE1 · Deficiencias">
        ${HEADER('04 · RESULTADOS · OBJETIVO ESPECÍFICO 1', 'Deficiencias Detectadas en el Proceso Manual')}
        <div class="slide-body">
          <div class="stat-strip stagger-1">
            <div class="stat-card gold">
              <div class="stat-big">α = 0,87</div>
              <div class="stat-meta">
                <div class="stat-title">Alfa de Cronbach (Alta Fiabilidad)</div>
                <div class="stat-desc">ΣSᵢ² = 7,28 · Sₜ² = 34,20 · 11 ítems · n = 10</div>
              </div>
            </div>
            <div class="stat-card navy">
              <div class="stat-big">74,29%</div>
              <div class="stat-meta">
                <div class="stat-title">Deficiencia Operativa Global</div>
                <div class="stat-desc">7,43 / 10 supervisores afectados vs. 25,71% conformidad</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-big">80%</div>
              <div class="stat-meta">
                <div class="stat-title">Respaldo a la Digitalización</div>
                <div class="stat-desc">Mayoría exige reemplazar el control manual en papel</div>
              </div>
            </div>
          </div>

          <div class="chart-container stagger-2" data-animate-bars>
            <div class="bar-row">
              <span class="bar-label">Lentitud en consultas (P2)</span>
              <div class="bar-track"><div class="bar-fill" data-width="80%" style="background:#104578;"></div></div>
              <span class="bar-val">80%</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Demoras en seguimiento (P7)</span>
              <div class="bar-track"><div class="bar-fill" data-width="80%" style="background:#104578;"></div></div>
              <span class="bar-val">80%</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Respaldo a digitalización (P11)</span>
              <div class="bar-track"><div class="bar-fill" data-width="80%" style="background:#C88A1E;"></div></div>
              <span class="bar-val gold">80%</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Dificultad de acceso (P1)</span>
              <div class="bar-track"><div class="bar-fill" data-width="70%" style="background:#1E6091;"></div></div>
              <span class="bar-val">70%</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Nula trazabilidad (P5–P6)</span>
              <div class="bar-track"><div class="bar-fill" data-width="70%" style="background:#1E6091;"></div></div>
              <span class="bar-val">70%</span>
            </div>
            <div class="bar-row">
              <span class="bar-label">Duplicidad e inconsistencia (P8)</span>
              <div class="bar-track"><div class="bar-fill" data-width="70%" style="background:#1E6091;"></div></div>
              <span class="bar-val">70%</span>
            </div>

            <div class="chart-footer">
              <div style="color:var(--text-secondary);">Instrumento validado en RStudio · Escala Likert aplicada al 100% de supervisores de control y orden.</div>
              <button class="btn-annex" data-open-annex="anexo-25">📋 Ver Cuestionario Completo (11 Ítems) ↗</button>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 06: RESULTADOS OE1 - SOLUCIONES ================= */
      `
      <section class="slide" data-slide="6" data-title="05 · Resultados OE1 · Soluciones">
        ${HEADER('05 · RESULTADOS · OBJETIVO ESPECÍFICO 1', 'Soluciones Implementadas y Resultados')}
        <div class="slide-body">
          <div class="data-table-wrap stagger-1">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:24%;">Deficiencia Detectada</th>
                  <th style="width:48%;">Solución Implementada</th>
                  <th style="width:28%;">Resultado Logrado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">Lentitud en consultas</td>
                  <td>Búsqueda móvil directa en campo sin traslados a TICs.</td>
                  <td style="font-weight:800;font-family:var(--font-mono);color:var(--gold-600);font-size:1.0rem;">190 ms (-99% tiempo)</td>
                </tr>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">Demoras en seguimiento</td>
                  <td>Control diario en 3 vistas, permisos y observaciones.</td>
                  <td style="font-weight:800;color:var(--blue-800);">Registro en tiempo real</td>
                </tr>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">Dificultad de acceso</td>
                  <td>Padrón centralizado en MySQL con roles multi-tenant.</td>
                  <td style="font-weight:800;font-family:var(--font-mono);color:var(--blue-800);font-size:1.0rem;">2.254 registros activos</td>
                </tr>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">Nula trazabilidad</td>
                  <td>Auditoría automática de sesiones y bitácora inmutable.</td>
                  <td style="font-weight:800;font-family:var(--font-mono);color:var(--emerald-600);font-size:1.0rem;">100% auditable</td>
                </tr>
                <tr class="row-clickable" data-open-annex="anexo-26" title="Clic para explorar el Motor Heurístico en 4 Pasos">
                  <td style="font-weight:700;color:var(--blue-800);">Duplicidad de datos</td>
                  <td>Ingesta heurística con filtro y reconciliación en 4 pasos. <span class="action-badge" style="margin-left:6px;">Ver motor heurístico ↗</span></td>
                  <td style="font-weight:800;font-family:var(--font-mono);color:var(--gold-600);font-size:1.0rem;">0% duplicados exactos</td>
                </tr>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">Digitalización</td>
                  <td>Aplicación web en red local con reportes PDF y Excel.</td>
                  <td style="font-weight:800;font-family:var(--font-mono);color:var(--blue-800);font-size:1.0rem;">94,29% aceptación</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 07: DISEÑO ARQUITECTÓNICO ================= */
      `
      <section class="slide" data-slide="7" data-title="06 · Diseño Arquitectónico">
        ${HEADER('06 · DISEÑO ARQUITECTÓNICO', 'Arquitectura Hexagonal en 4 Capas')}
        <div class="slide-body">
          <div class="hex-layout">
            <div class="hex-col stagger-1">
              <div class="hex-col-title">Adaptadores Primarios (Entrada)</div>
              <div class="card hex-trigger" data-hex-layer="outer">
                <h3 style="font-size:1.0rem;color:var(--navy-900);">Presentación (<code>src/app</code>)</h3>
                <p style="font-size:0.844rem;color:var(--text-secondary);">Vistas Next.js y exportadores bimodales PDF/Excel.</p>
              </div>
              <div class="card hex-trigger" data-hex-layer="mid">
                <h3 style="font-size:1.0rem;color:var(--navy-900);">Perímetro y APIs</h3>
                <p style="font-size:0.844rem;color:var(--text-secondary);"><strong>27 rutas REST</strong> y guardia perimetral RBAC (<code>proxy.ts</code>).</p>
              </div>
            </div>

            <div class="hex-center stagger-2">
              <svg class="hex-svg" viewBox="0 0 320 290">
                <polygon id="hex-outer" class="hex-ring" points="160,12 285,82 285,208 160,278 35,208 35,82" fill="#E8F0FA" stroke="#104578" stroke-width="3" />
                <polygon id="hex-mid" class="hex-ring" points="160,52 246,100 246,190 160,238 74,190 74,100" fill="#CFE0F5" stroke="#1E3F66" stroke-width="2.5" />
                <polygon id="hex-core" class="hex-ring" data-open-annex="anexo-28" points="160,94 208,120 208,170 160,196 112,170 112,120" fill="#104578" stroke="#C88A1E" stroke-width="3.5" />
                <line x1="18" y1="145" x2="105" y2="145" stroke="#C88A1E" stroke-width="3.5" stroke-dasharray="6 4" />
                <polygon points="109,145 97,139 97,151" fill="#C88A1E" />
                <line x1="302" y1="145" x2="215" y2="145" stroke="#C88A1E" stroke-width="3.5" stroke-dasharray="6 4" />
                <polygon points="211,145 223,139 223,151" fill="#C88A1E" />
                <text x="160" y="142" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">DOMINIO</text>
                <text x="160" y="159" text-anchor="middle" fill="#E6B555" font-size="11" font-weight="700">0 deps externas</text>
              </svg>
              <div class="card clickable" data-open-annex="anexo-28" style="text-align:center;padding:10px 18px;width:100%;">
                <div style="font-weight:800;color:var(--blue-800);font-size:0.938rem;">Núcleo: Dominio Puro</div>
                <div style="font-size:0.781rem;color:var(--text-secondary);">5 modelos · 6 puertos · 7 servicios</div>
                <span class="action-badge" style="margin:4px auto 0;">Ver estructura interna ↗</span>
              </div>
            </div>

            <div class="hex-col stagger-3">
              <div class="hex-col-title">Adaptadores Secundarios (Salida)</div>
              <div class="card hex-trigger" data-hex-layer="outer">
                <h3 style="font-size:1.0rem;color:var(--navy-900);">Persistencia (Prisma)</h3>
                <p style="font-size:0.844rem;color:var(--text-secondary);">Conexión ACID a MySQL 8.0 (<code>utf8mb4_spanish_ci</code>).</p>
              </div>
              <div class="card hex-trigger" data-hex-layer="mid">
                <h3 style="font-size:1.0rem;color:var(--navy-900);">Servicios Externos</h3>
                <p style="font-size:0.844rem;color:var(--text-secondary);">Parsers heurísticos, JWT, SMTP y logs asíncronos.</p>
              </div>
              <button class="btn-annex" data-open-annex="anexo-29" style="align-self:flex-end;">⚖ Comparar Arquitecturas ↗</button>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 08: RESULTADOS OE2 - STACK ================= */
      `
      <section class="slide" data-slide="8" data-title="07 · Resultados OE2 · Evaluación del Stack">
        ${HEADER('07 · RESULTADOS · OBJETIVO ESPECÍFICO 2', 'Evaluación Ponderada del Stack')}
        <div class="slide-body">
          <div class="stat-strip stagger-1">
            <div class="stat-card">
              <div class="stat-big">95,0%</div>
              <div class="stat-meta">
                <div class="stat-title">Stack Seleccionado</div>
                <div class="stat-desc">Promedio ponderado en 4 categorías técnicas</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-big" style="color:var(--text-muted);">64,63%</div>
              <div class="stat-meta">
                <div class="stat-title">Promedio Alternativas</div>
                <div class="stat-desc">Monolítica/Capas, Angular/Django, PG/Mongo, XP/Scrumban</div>
              </div>
            </div>
            <div class="stat-card gold">
              <div class="stat-big">+30,37</div>
              <div class="stat-meta">
                <div class="stat-title">Ventaja Técnica Global</div>
                <div class="stat-desc">Puntos porcentuales sobre las opciones contrastadas</div>
              </div>
            </div>
          </div>

          <div class="chart-container stagger-2" data-animate-bars>
            <div class="grouped-row clickable" data-open-annex="anexo-29" title="Clic para comparar arquitecturas">
              <span class="bar-label">Arquitectura Hexagonal <small style="color:var(--gold-600);">↗</small></span>
              <div class="grouped-bars">
                <div class="mini-bar-wrap">
                  <div class="mini-track"><div class="bar-fill" data-width="95%" style="background:#104578;"></div></div>
                  <span class="bar-val">95%</span>
                </div>
                <div class="mini-bar-wrap">
                  <div class="mini-track alt"><div class="bar-fill" data-width="42.5%" style="background:#B8C9DB;"></div></div>
                  <span class="bar-val" style="color:var(--text-muted);font-size:0.781rem;">42,5%</span>
                </div>
              </div>
            </div>

            <div class="grouped-row clickable" data-open-annex="anexo-30" title="Clic para ver evaluación de frameworks">
              <span class="bar-label">Next.js 16.3 + TypeScript <small style="color:var(--gold-600);">↗</small></span>
              <div class="grouped-bars">
                <div class="mini-bar-wrap">
                  <div class="mini-track"><div class="bar-fill" data-width="96%" style="background:#104578;"></div></div>
                  <span class="bar-val">96%</span>
                </div>
                <div class="mini-bar-wrap">
                  <div class="mini-track alt"><div class="bar-fill" data-width="72%" style="background:#B8C9DB;"></div></div>
                  <span class="bar-val" style="color:var(--text-muted);font-size:0.781rem;">72%</span>
                </div>
              </div>
            </div>

            <div class="grouped-row clickable" data-open-annex="anexo-30" title="Clic para ver evaluación de bases de datos">
              <span class="bar-label">MySQL 8.0 + Prisma ORM <small style="color:var(--gold-600);">↗</small></span>
              <div class="grouped-bars">
                <div class="mini-bar-wrap">
                  <div class="mini-track"><div class="bar-fill" data-width="95%" style="background:#104578;"></div></div>
                  <span class="bar-val">95%</span>
                </div>
                <div class="mini-bar-wrap">
                  <div class="mini-track alt"><div class="bar-fill" data-width="76%" style="background:#B8C9DB;"></div></div>
                  <span class="bar-val" style="color:var(--text-muted);font-size:0.781rem;">76%</span>
                </div>
              </div>
            </div>

            <div class="grouped-row">
              <span class="bar-label">Metodología Ágil Scrum</span>
              <div class="grouped-bars">
                <div class="mini-bar-wrap">
                  <div class="mini-track"><div class="bar-fill" data-width="94%" style="background:#C88A1E;"></div></div>
                  <span class="bar-val gold">94%</span>
                </div>
                <div class="mini-bar-wrap">
                  <div class="mini-track alt"><div class="bar-fill" data-width="68%" style="background:#B8C9DB;"></div></div>
                  <span class="bar-val" style="color:var(--text-muted);font-size:0.781rem;">68%</span>
                </div>
              </div>
            </div>

            <div class="chart-footer">
              <div style="font-size:0.812rem;color:var(--text-secondary);">Haz clic en las categorías para explorar las tablas comparativas detalladas.</div>
              <div style="display:flex;gap:8px;">
                <button class="btn-annex" data-open-annex="anexo-29">⚖ Comparar Arquitecturas ↗</button>
                <button class="btn-annex" data-open-annex="anexo-30">📦 Evaluar Frameworks y BD ↗</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 09: DESARROLLO DE LA PROPUESTA ================= */
      `
      <section class="slide" data-slide="9" data-title="08 · Desarrollo de la Propuesta">
        ${HEADER('08 · DESARROLLO DE LA PROPUESTA', 'Metodología Ágil Scrum y Planificación')}
        <div class="slide-body" style="gap:clamp(8px,1.2vh,13px);">
          <div class="grid-3 stagger-1">
            <div class="card card-soft-blue" style="padding:11px 16px;">
              <strong style="color:var(--blue-800);font-size:0.938rem;">Scrum · Elegida (94%)</strong>
              <span style="font-size:0.812rem;color:var(--text-secondary);">Entregas iterativas y validación modular en EP-EMA.</span>
            </div>
            <div class="card card-muted" style="padding:11px 16px;justify-content:center;">
              <strong style="color:var(--emerald-700);font-size:0.938rem;">XP · Parcial</strong>
              <span style="font-size:0.781rem;color:var(--text-secondary);">Principios técnicos de calidad de código.</span>
            </div>
            <div class="card card-muted" style="padding:11px 16px;justify-content:center;">
              <strong style="color:var(--text-secondary);font-size:0.938rem;">Scrumban</strong>
              <span style="font-size:0.781rem;color:var(--text-secondary);">Sin hitos cerrados para cronograma académico.</span>
            </div>
          </div>

          <div class="stagger-2">
            <div style="font-size:0.719rem;font-weight:800;letter-spacing:0.08em;color:var(--blue-800);margin-bottom:6px;">5 FASES DE EJECUCIÓN METODOLÓGICA</div>
            <div class="grid-5">
              <div class="card" style="padding:10px 13px;"><strong style="color:var(--blue-800);font-size:0.844rem;">1 · Alcance</strong><span style="font-size:0.75rem;color:var(--text-secondary);">Objetivos, roles y casos de uso.</span></div>
              <div class="card" style="padding:10px 13px;"><strong style="color:var(--blue-800);font-size:0.844rem;">2 · Backlog</strong><span style="font-size:0.75rem;color:var(--text-secondary);">12 Historias de usuario priorizadas.</span></div>
              <div class="card" style="padding:10px 13px;"><strong style="color:var(--blue-800);font-size:0.844rem;">3 · Planificación</strong><span style="font-size:0.75rem;color:var(--text-secondary);">4 Sprints (8 semanas efectivas).</span></div>
              <div class="card" style="padding:10px 13px;"><strong style="color:var(--blue-800);font-size:0.844rem;">4 · Desarrollo</strong><span style="font-size:0.75rem;color:var(--text-secondary);">BD, hexagonal y pantallas.</span></div>
              <div class="card" style="padding:10px 13px;"><strong style="color:var(--blue-800);font-size:0.844rem;">5 · Cierre</strong><span style="font-size:0.75rem;color:var(--text-secondary);">3 manuales y pruebas en producción.</span></div>
            </div>
          </div>

          <div class="stagger-3">
            <div style="font-size:0.719rem;font-weight:800;letter-spacing:0.08em;color:var(--emerald-600);margin-bottom:6px;">4 SPRINTS DE DESARROLLO ITERATIVO (FASE 4)</div>
            <div class="grid-4">
              <div class="card card-soft-green" style="padding:10px 14px;"><strong style="color:var(--emerald-600);font-size:0.844rem;">Sprint 1 · Seguridad</strong><span style="font-size:0.75rem;color:var(--text-secondary);">Autenticación JWT, roles RBAC y naves.</span></div>
              <div class="card card-soft-green" style="padding:10px 14px;"><strong style="color:var(--emerald-600);font-size:0.844rem;">Sprint 2 · Catastro</strong><span style="font-size:0.75rem;color:var(--text-secondary);">Importación Excel/CSV y 18 reglas.</span></div>
              <div class="card card-soft-green" style="padding:10px 14px;"><strong style="color:var(--emerald-600);font-size:0.844rem;">Sprint 3 · Asistencia</strong><span style="font-size:0.75rem;color:var(--text-secondary);">Toma de listas, 3 vistas y croquis.</span></div>
              <div class="card card-soft-green" style="padding:10px 14px;"><strong style="color:var(--emerald-600);font-size:0.844rem;">Sprint 4 · Auditoría</strong><span style="font-size:0.75rem;color:var(--text-secondary);">Trazabilidad, reportes PDF/Excel.</span></div>
            </div>
          </div>

          <div class="card clickable stagger-4" data-open-annex="anexo-32" style="flex-direction:row;align-items:center;justify-content:space-between;padding:12px 24px;background:#FFFFFF;">
            <div style="display:flex;gap:36px;font-size: clamp(0.875rem,1.15vw,1.062rem);font-weight:800;color:var(--navy-900);">
              <span>📌 14 Requerimientos Funcionales (RF-01 – RF-14)</span>
              <span>🛡 8 Requerimientos No Funcionales (RNF-01 – RNF-08)</span>
            </div>
            <span class="action-badge" style="margin:0;">Ver listado completo ↗</span>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 10: SOLUCIÓN IMPLEMENTADA ================= */
      `
      <section class="slide" data-slide="10" data-title="09 · Solución Implementada">
        ${HEADER('09 · SOLUCIÓN IMPLEMENTADA', 'Módulos Clave de la Plataforma')}
        <div class="slide-body">
          <div class="grid-2" style="gap:clamp(16px,2vw,26px);">
            <div class="card stagger-1">
              <div style="font-size:1.625rem;">🛡</div>
              <h3 style="font-size: clamp(1.062rem,1.4vw,1.375rem);color:var(--navy-900);">Seguridad</h3>
              <p style="font-size: clamp(0.844rem,1.1vw,1.0rem);color:var(--text-secondary);line-height:1.45;">
                Roles institucionales aislados (<strong>5 roles RBAC</strong>, cookies JWT HttpOnly, aislamiento multi-tenant por nave y protección anti-IDOR).
              </p>
            </div>
            <div class="card clickable stagger-2" data-open-annex="anexo-26">
              <div style="font-size:1.625rem;">📥</div>
              <h3 style="font-size: clamp(1.062rem,1.4vw,1.375rem);color:var(--navy-900);">Ingesta Heurística</h3>
              <p style="font-size: clamp(0.844rem,1.1vw,1.0rem);color:var(--text-secondary);line-height:1.45;">
                Reconciliación masiva sin duplicados para archivos <code>.xlsx</code>, <code>.xls</code>, <code>.csv</code> y <code>.xml</code> mediante <strong>18 reglas</strong>.
              </p>
              <span class="action-badge">Explorar motor y 18 reglas ↗</span>
            </div>
            <div class="card clickable stagger-3" data-goto-slide="16">
              <div style="font-size:1.625rem;">🗺</div>
              <h3 style="font-size: clamp(1.062rem,1.4vw,1.375rem);color:var(--navy-900);">Planificador Espacial</h3>
              <p style="font-size: clamp(0.844rem,1.1vw,1.0rem);color:var(--text-secondary);line-height:1.45;">
                Croquis vectorial de las <strong>27 naves</strong> con 6 herramientas espaciales, renombre atómico triple y certificación de vacantes.
              </p>
              <span class="action-badge">Ir a Interfaz 06 →</span>
            </div>
            <div class="card clickable stagger-4" data-goto-slide="11">
              <div style="font-size:1.625rem;">📋</div>
              <h3 style="font-size: clamp(1.062rem,1.4vw,1.375rem);color:var(--navy-900);">Asistencia y Auditoría</h3>
              <p style="font-size: clamp(0.844rem,1.1vw,1.0rem);color:var(--text-secondary);line-height:1.45;">
                <strong>3 vistas sincronizadas</strong>, inicialización automática 02:00 AM, auditoría de supervisores y actas PDF/Excel.
              </p>
              <span class="action-badge">Ir a Interfaz 01 →</span>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDES 11–18: INTERFACES + VIDEOS ================= */
      ...INTERFACES.map(renderInterfaceSlide),

      /* ================= SLIDE 19: VALIDACIÓN Y RESULTADOS FINALES ================= */
      `
      <section class="slide" data-slide="19" data-title="10 · Validación y Resultados Finales">
        ${HEADER('10 · VALIDACIÓN Y RESULTADOS FINALES', 'Impacto Cuantitativo y Cumplimiento de Objetivos')}
        <div class="slide-body">
          <div class="grid-4 stagger-1">
            <div class="card" style="border-top:4px solid var(--blue-800);gap:4px;">
              <div class="kpi-num" style="color:var(--blue-800);font-size:2.1rem;" data-count-target="94.29" data-count-suffix="%" data-count-decimals="2">94,29%</div>
              <strong style="font-size:0.88rem;color:var(--navy-900);">Aceptación Global (n = 14)</strong>
              <span style="font-size:0.76rem;color:var(--text-secondary);">+68,58 pts frente al 74,29% de insatisfacción manual previa.</span>
            </div>
            <div class="card clickable" data-open-annex="anexo-31" style="border-top:4px solid var(--emerald-600);gap:4px;">
              <div class="kpi-num" style="color:var(--emerald-600);font-size:2.1rem;" data-count-target="100" data-count-suffix="%" data-count-decimals="0">100%</div>
              <strong style="font-size:0.88rem;color:var(--navy-900);">Pruebas Caja Negra (12/12)</strong>
              <span style="font-size:0.76rem;color:var(--text-secondary);">14 RF, 8 RNF y 12 HU validados en producción. <span style="color:var(--gold-600);">↗</span></span>
            </div>
            <div class="card clickable" data-open-annex="anexo-31" style="border-top:4px solid var(--navy-950);gap:4px;">
              <div class="kpi-num" style="color:var(--navy-900);font-size:2.1rem;" data-count-target="190" data-count-suffix=" ms" data-count-decimals="0">190 ms</div>
              <strong style="font-size:0.88rem;color:var(--navy-900);">Consulta en Campo (-99%)</strong>
              <span style="font-size:0.76rem;color:var(--text-secondary);">Promedio API: 214,17 ms (umbral ≤ 300 ms). <span style="color:var(--gold-600);">↗</span></span>
            </div>
            <div class="card clickable" data-open-annex="anexo-26" style="border-top:4px solid var(--gold-600);gap:4px;">
              <div class="kpi-num" style="color:var(--gold-600);font-size:2.1rem;" data-count-target="0" data-count-suffix="%" data-count-decimals="0">0%</div>
              <strong style="font-size:0.88rem;color:var(--navy-900);">Duplicados Exactos</strong>
              <span style="font-size:0.76rem;color:var(--text-secondary);">2.254 registros activos conciliados en 27 naves. <span style="color:var(--gold-600);">↗</span></span>
            </div>
          </div>

          <div class="data-table-wrap stagger-2">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:28%;">Objetivo Específico</th>
                  <th style="width:58%;">Resultado Verificable Alcanzado (Tabla 47)</th>
                  <th style="width:14%;text-align:center;">Cumplimiento</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">OE1 · Analizar proceso actual</td>
                  <td>Diagnóstico situacional (α = 0,87), entrevista directiva, 4 áreas críticas y diagrama BPMN.</td>
                  <td style="text-align:center;"><span style="background:var(--emerald-100);color:var(--emerald-600);font-weight:800;padding:3px 10px;border-radius:999px;">100%</span></td>
                </tr>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">OE2 · Investigar arquitectura</td>
                  <td>Evaluación ponderada del stack (+30,37 pts): Hexagonal, Next.js 16.3, MySQL 8.0, Prisma y Scrum.</td>
                  <td style="text-align:center;"><span style="background:var(--emerald-100);color:var(--emerald-600);font-weight:800;padding:3px 10px;border-radius:999px;">100%</span></td>
                </tr>
                <tr>
                  <td style="font-weight:700;color:var(--blue-800);">OE3 · Implementar sistema web</td>
                  <td>Sistema en producción con 100% caja negra, API &lt; 300 ms, 3 manuales y 94,29% de aceptación.</td>
                  <td style="text-align:center;"><span style="background:var(--emerald-100);color:var(--emerald-600);font-weight:800;padding:3px 10px;border-radius:999px;">100%</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="display:flex;justify-content:flex-end;" class="stagger-3">
            <button class="btn-annex" data-open-annex="anexo-31">📊 Ver Rendimiento API y 12 Pruebas de Caja Negra ↗</button>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 20: CONCLUSIONES Y RECOMENDACIONES (CAP. IV PDF) ================= */
      `
      <section class="slide" data-slide="20" data-title="11 · Conclusiones y Recomendaciones">
        ${HEADER('11 · CONCLUSIONES Y RECOMENDACIONES', 'Síntesis del Capítulo IV y Proyección Institucional')}
        <div class="slide-body">
          <div class="grid-2" style="align-items:stretch;">
            <div class="card card-soft-blue stagger-1" style="gap:11px;">
              <h3 style="font-size:1.12rem;color:var(--navy-900);">✔ Conclusiones</h3>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>1. Diagnóstico validado (α = 0,87):</strong> El registro manual en papel generaba 70% de dificultad de acceso, 80% de lentitud, 70% de duplicidad y nula trazabilidad en rondas, sustentando el flujo optimizado.</p>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>2. Arquitectura hexagonal desacoplada:</strong> Las 4 capas con dominio puro (0 dependencias externas) en Next.js, TypeScript, Prisma y MySQL permitieron integrar parsers heurísticos, reportes PDF/Excel, SMTP y logs.</p>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>3. Implementación y rendimiento:</strong> Ejecutada en 5 fases y 4 sprints (14 RF, 8 RNF, 5 roles RBAC multi-tenant), logrando 100% en caja negra, respuestas &lt; 300 ms (prom. 214,17 ms) y 94,29% de aceptación.</p>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>4. Despliegue y transferencia:</strong> Operación autónoma en Windows 10 Pro con autoarranque, auditoría en tiempo real y entrega de 3 manuales oficiales (Directivos, Supervisores y TICs).</p>
            </div>

            <div class="card card-soft-green stagger-2" style="gap:11px;">
              <h3 style="font-size:1.12rem;color:var(--navy-900);">💡 Recomendaciones</h3>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>1. Uso continuo y contingencias:</strong> Mantener el control diario desde la plataforma y gestionar anticipadamente días no laborables, reemplazos temporales y persistencias automáticas.</p>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>2. Preservar el núcleo hexagonal:</strong> Al incorporar nuevos módulos, la Unidad de TICs debe respetar la separación de 4 capas y validar que el dominio mantenga cero dependencias externas.</p>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>3. Mantenimiento preventivo:</strong> Monitorear periódicamente las bitácoras en disco, mantener activa la tarea de autoarranque, realizar respaldos de MySQL y usar los 3 manuales para inducción.</p>
              <p style="font-size:0.86rem;line-height:1.42;"><strong>4. Escalamiento futuro:</strong> Aprovechar los puertos y adaptadores para integrar un adaptador de notificaciones automáticas ante inasistencias consecutivas o vencimiento de permisos.</p>
            </div>
          </div>
        </div>
      </section>
      `,

      /* ================= SLIDE 21: CIERRE + DOCK RÁPIDO ================= */
      `
      <section class="slide slide-dark" data-slide="21" data-title="Cierre · Espacio de Preguntas">
        <div class="cover-center" style="gap:16px;">
          <div class="uta-pill stagger-1">
            <img src="assets/img/logo-uta.png" alt="Universidad Técnica de Ambato" />
          </div>
          <h1 class="stagger-2" style="font-size:clamp(2.3rem,4.2vw,4rem);font-weight:800;color:#FFFFFF;letter-spacing:-0.02em;">Muchas Gracias</h1>
          <div class="cover-accent-line stagger-3" style="width:120px;"></div>
          <p class="stagger-3" style="font-size:clamp(1rem,1.45vw,1.35rem);color:#E2E8F0;">Espacio para preguntas del tribunal examinador</p>
          <p class="stagger-4" style="font-size:0.92rem;color:#94A3B8;">Gabriel Alejandro Ocampo Tixi · Ambato, Ecuador · 2026</p>
        </div>

        <div class="closing-dock stagger-5">
          <button class="dock-chip" data-open-annex="anexo-21">📍 Metodología</button>
          <button class="dock-chip" data-open-annex="anexo-25">📋 Encuesta (11 Ítems · α=0,87)</button>
          <button class="dock-chip" data-open-annex="anexo-26">⚙ Motor Heurístico (18 Reglas)</button>
          <button class="dock-chip" data-open-annex="anexo-28">🔷 Hexagonal y Stack</button>
          <button class="dock-chip" data-open-annex="anexo-31">📊 API y Caja Negra</button>
          <button class="dock-chip" data-open-annex="anexo-32">📌 Requerimientos (RF / RNF)</button>
          <button class="dock-chip" id="btn-open-demos" style="border-color:var(--gold-400);color:var(--gold-400);">🎬 Demos Video (6)</button>
        </div>
      </section>
      `
    ];

    return slidesHTML.join('\n');
  }

  return { renderAll, INTERFACES };
})();
