/* =========================================================
   RENDERIZADO DE LOS 12 PANELES DE RESPALDO INTERACTIVO
   Etiquetas limpias de defensa (sin "Anexo N") y métricas destacadas
   ========================================================= */
window.DefensaAnnexes = (function () {
  const GROUPS = {
    metodologia: [
      { id: 'anexo-21', label: 'Modalidad de Campo (1/4)' },
      { id: 'anexo-22', label: 'Modalidad Aplicada (2/4)' },
      { id: 'anexo-23', label: 'Documental · 5 Fichas (3/4)' },
      { id: 'anexo-24', label: 'Resultados por Enfoque (4/4)' }
    ],
    heuristico: [
      { id: 'anexo-26', label: 'Sistema en 4 Pasos' },
      { id: 'anexo-27', label: 'Catálogo de 18 Reglas' }
    ],
    arquitectura: [
      { id: 'anexo-28', label: 'Modelos, Puertos y Servicios' },
      { id: 'anexo-29', label: 'Comparación de Arquitecturas' },
      { id: 'anexo-30', label: 'Evaluación del Stack' }
    ]
  };

  const SURVEY_ITEMS = [
    ['01', '¿Considera que le resulta fácil acceder a la información de los comerciantes catastrados cuando la necesita?', '70% percibe dificultad · 30% fácil (Tabla 7)'],
    ['02', '¿Considera que el tiempo de respuesta para obtener los datos de un comerciante al consultarlos es el adecuado?', '80% experimenta lentitud · 20% adecuado (Tabla 8)'],
    ['03', '¿La información disponible sobre los comerciantes catastrados es completa y contiene todos los datos necesarios para su gestión?', '70% percibe vacíos o datos faltantes · 30% completa (Tabla 9)'],
    ['04', '¿Considera que los datos de los comerciantes catastrados se encuentran suficientemente actualizados cuando los consulta?', '70% señala desactualización · 30% actualizados (Tabla 10)'],
    ['05', '¿Considera que el proceso para registrar los datos de un comerciante catastrado es claro y ordenado?', '70% percibe desorden · 30% claro y ordenado (Tabla 11)'],
    ['06', '¿Le resulta fácil identificar quién realizó una modificación en un registro y en qué momento exacto se hizo?', '70% manifiesta dificultad (nula trazabilidad) · 30% factible (Tabla 12)'],
    ['07', '¿Considera oportuno y adecuado el seguimiento que se da a los cambios en el estado catastral de un comerciante?', '80% percibe demoras e inconsistencias · 20% oportuno (Tabla 13)'],
    ['08', '¿Considera que se controlan y evitan de manera efectiva la duplicidad o las inconsistencias en los registros de los comerciantes?', '70% detecta duplicidad con frecuencia · 30% poco frecuente (Tabla 14)'],
    ['09', '¿Considera que trabajar sin un sistema digital para la gestión y control de los comerciantes catastrados resulta una limitante significativa?', '80% afirma que es altamente limitante · 20% no severa (Tabla 15)'],
    ['10', '¿Se siente preparado para adoptar y utilizar una herramienta digital en su trabajo diario?', '70% se siente preparado · 30% requiere capacitación previa (Tabla 16)'],
    ['11', '¿Considera necesaria e indispensable la digitalización de este proceso para mejorar la gestión municipal?', '80% respalda la digitalización · 20% no (Tabla 17)']
  ];

  const RULES = [
    { cat: 'formato', num: '01', name: 'Plantillas Excel', desc: 'Detecta Bodega (950), Puestos (278) o Genérico.' },
    { cat: 'formato', num: '02', name: 'CSV dinámico', desc: 'Autodetecta delimitadores e infiere filas sin cabecera.' },
    { cat: 'formato', num: '03', name: 'XML flexible', desc: 'Extrae bloques repetidos, etiquetas hijas y atributos.' },
    { cat: 'formato', num: '04', name: 'Mapeo semántico', desc: 'Clasifica 7 campos e ignora metadatos (MTS, VALOR).' },
    { cat: 'limpieza', num: '05', name: 'Sanitización multilínea', desc: 'Une saltos de línea y desduplica texto repetido.' },
    { cat: 'limpieza', num: '06', name: 'Filtro anti-basura', desc: 'Descarta fechas y totales protegiendo S/N.' },
    { cat: 'limpieza', num: '07', name: 'Cédula y RUC', desc: 'Quita .0/guiones y restaura cero inicial (9 o 12 dígitos).' },
    { cat: 'limpieza', num: '08', name: 'Normalización CIU', desc: 'Convierte vacíos o - a S/N y trunca .0.' },
    { cat: 'limpieza', num: '09', name: 'Inferencia de Nave', desc: 'Deduce por cabecera, puesto o archivo; preserva Ñ.' },
    { cat: 'limpieza', num: '10', name: 'Prioridad Puesto/Desc.', desc: 'Resuelve NAVE P, fallbacks y giro en puesto.' },
    { cat: 'limpieza', num: '11', name: 'Corrección de anomalías', desc: 'Limpia *MES, 0.35→035 y Ñ-Ñ-→N-Ñ-.' },
    { cat: 'limpieza', num: '12', name: 'Arrastre vertical', desc: 'Propaga ARTICULO en plantillas de Bodegas.' },
    { cat: 'desglose', num: '13', name: 'Multipuestos', desc: '5 casos exactos para separar o preservar códigos.' },
    { cat: 'desglose', num: '14', name: 'Sufijo vehículo', desc: 'Añade -VEHICULO automático según actividad.' },
    { cat: 'desglose', num: '15', name: 'Ambulantes', desc: 'Asigna puesto "0" a nulos, S/N o GeneralXX.' },
    { cat: 'desglose', num: '16', name: 'Duplicados 100%', desc: 'Omite repetidos exactos por clave compuesta.' },
    { cat: 'conciliacion', num: '17', name: 'Regla de Oro', desc: 'Diferencia sufijos (116 vs 116A) y bodegas.' },
    { cat: 'conciliacion', num: '18', name: 'Subconjuntos', desc: 'Actualiza por categoría sin alterar vacantes internas.' }
  ];

  const BLACKBOX_TESTS = [
    ['CP-01', 'Autenticación', 'Ingreso y cierre de sesión con JWT', 'Acceso según rol asignado'],
    ['CP-02', 'Autenticación', 'Recuperación y cambio de clave', 'Correo enviado y clave actualizada'],
    ['CP-03', 'Usuarios', 'Creación de usuario y asignación RBAC', 'Registro guardado y permisos activos'],
    ['CP-04', 'Catastro', 'Restricción de edición a supervisores', 'Edición manual bloqueada al supervisor'],
    ['CP-05', 'Importación', 'Lectura heurística multimodal', 'Columnas detectadas en simulación'],
    ['CP-06', 'Importación', 'Reconciliación masiva de comerciantes', 'Padrón actualizado sin duplicados'],
    ['CP-07', 'Naves', 'Gestión de naves y renombre de puestos', 'Nave y puestos sincronizados'],
    ['CP-08', 'Planificador', 'Diseño de cuadrícula y vacantes', 'Plano guardado y acta generada'],
    ['CP-09', 'Listas', 'Registro de asistencia en tres vistas', 'Estado sincronizado en tiempo real'],
    ['CP-10', 'Listas', 'Asignación de permisos y novedades', 'Novedad vinculada al comerciante'],
    ['CP-11', 'Auditoría', 'Registro de sesiones y contingencias', 'Sesión, feriados y coberturas activos'],
    ['CP-12', 'Reportes', 'Exportación bimodal de informes', 'Documentos PDF y Excel generados']
  ];

  const RFS = [
    ['RF-01', 'Autenticación JWT y clave inicial.'],
    ['RF-02', 'Recuperación de clave vía SMTP.'],
    ['RF-03', 'Gestión de usuarios y 5 roles RBAC.'],
    ['RF-04', 'Aislamiento de naves por supervisor.'],
    ['RF-05', 'Gestión de naves y puestos atómicos.'],
    ['RF-06', 'Padrón de comerciantes y giro CIU.'],
    ['RF-07', 'Importación heurística Excel/CSV/XML.'],
    ['RF-08', 'Búsqueda instantánea (< 300 ms).'],
    ['RF-09', 'Asistencia en 3 vistas sincronizadas.'],
    ['RF-10', 'Apertura diaria y días no laborables.'],
    ['RF-11', 'Contingencias y reemplazos en ronda.'],
    ['RF-12', 'Plano espacial de 27 naves y vacantes.'],
    ['RF-13', 'Reportes oficiales en PDF y Excel.'],
    ['RF-14', 'Auditoría y trazabilidad de rondas.']
  ];

  const RNFS = [
    ['RNF-01', 'Rendimiento API < 300 ms.'],
    ['RNF-02', 'Seguridad JWT, RBAC y anti-IDOR.'],
    ['RNF-03', 'Usabilidad móvil (mobile-first).'],
    ['RNF-04', 'Disponibilidad y apertura 02:00.'],
    ['RNF-05', 'Mantenibilidad hexagonal en TS.'],
    ['RNF-06', 'Integridad ACID en MySQL 8.0.'],
    ['RNF-07', 'Portabilidad web y Docker/Win.'],
    ['RNF-08', 'Auditabilidad y bitácora total.']
  ];

  const ANNEXES = {
    'anexo-21': {
      icon: '📍',
      eyebrow: 'METODOLOGÍA · 1 DE 4',
      title: 'Modalidad de Campo',
      group: 'metodologia',
      render: () => `
        <div class="stat-strip">
          <div class="stat-card gold">
            <div class="stat-big">α = 0,87</div>
            <div class="stat-meta"><div class="stat-title">Alfa de Cronbach</div><div class="stat-desc">Alta consistencia interna (&gt; 0,80)</div></div>
          </div>
          <div class="stat-card">
            <div class="stat-big">80%</div>
            <div class="stat-meta"><div class="stat-title">Lentitud y Digitalización</div><div class="stat-desc">8 de 10 supervisores lo confirman</div></div>
          </div>
          <div class="stat-card">
            <div class="stat-big">70%</div>
            <div class="stat-meta"><div class="stat-title">Duplicidad y Acceso</div><div class="stat-desc">7 de 10 listos para adoptar el sistema</div></div>
          </div>
        </div>
        <div class="grid-2" style="align-items:stretch;">
          <div class="card card-blue" style="justify-content:center;padding:24px;">
            <div class="obj-label">Enfoque Aplicado</div>
            <h3 style="font-size:1.438rem;color:#FFFFFF;">Mixto: Cuantitativo y Cualitativo</h3>
            <p style="font-size:0.906rem;color:#E2E8F0;line-height:1.5;">
              Encuesta a 10 supervisores de control y orden, entrevista estructurada al Director Comercial y observación directa en las naves.
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="card">
              <div style="font-size:0.75rem;font-weight:800;color:var(--blue-800);letter-spacing:0.06em;">LO QUE SE OBTUVO</div>
              <p style="font-size:0.875rem;line-height:1.45;"><strong>Encuesta (α = 0,87):</strong> 80% lentitud en consultas; 70% duplicidad y nulo acceso.</p>
              <p style="font-size:0.875rem;line-height:1.45;"><strong>Entrevista y observación:</strong> Asistencia en papel, traslados físicos a TICs y sin auditoría.</p>
            </div>
            <div class="card">
              <div style="font-size:0.75rem;font-weight:800;color:var(--gold-600);letter-spacing:0.06em;">CONCLUSIONES ALCANZADAS</div>
              <p style="font-size:0.875rem;line-height:1.45;"><strong style="color:var(--gold-600);">Riesgo operativo:</strong> El proceso manual fragmenta datos e impide auditar rondas.</p>
              <p style="font-size:0.875rem;line-height:1.45;"><strong style="color:var(--gold-600);">Viabilidad:</strong> 80% exige digitalizar y 70% está listo para usar el sistema.</p>
            </div>
          </div>
        </div>
      `
    },

    'anexo-22': {
      icon: '💻',
      eyebrow: 'METODOLOGÍA · 2 DE 4',
      title: 'Modalidad Aplicada',
      group: 'metodologia',
      render: () => `
        <div class="card card-navy" style="flex-direction:row;align-items:center;gap:18px;padding:16px 24px;">
          <strong style="color:var(--gold-400);font-size:1.0rem;white-space:nowrap;">Enfoque Mixto</strong>
          <span style="color:#E2E8F0;font-size:0.938rem;">Aplica la ingeniería de software para resolver un problema real y cotidiano en la EP-EMA.</span>
        </div>
        <div class="grid-3">
          <div class="card">
            <div style="font-size:1.5rem;">🔧</div>
            <h3 style="font-size:1.062rem;color:var(--navy-900);">Propósito Práctico</h3>
            <p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.5;">Reemplaza el control manual en papel por una aplicación web en red local.</p>
          </div>
          <div class="card">
            <div style="font-size:1.5rem;">🗂</div>
            <h3 style="font-size:1.062rem;color:var(--navy-900);">Solución Construida</h3>
            <p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.5;">Centraliza el catastro (2.254 registros), los planos de las 27 naves, asistencia diaria y auditoría.</p>
          </div>
          <div class="card">
            <div style="font-size:1.5rem;">✅</div>
            <h3 style="font-size:1.062rem;color:var(--navy-900);">Impacto Comprobado</h3>
            <p style="font-size:0.875rem;color:var(--text-secondary);line-height:1.5;">Despliegue real en el mercado con consultas bajo <strong>300 ms</strong> y <strong>94,29%</strong> de aceptación.</p>
          </div>
        </div>
      `
    },

    'anexo-23': {
      icon: '📖',
      eyebrow: 'METODOLOGÍA · 3 DE 4',
      title: 'Modalidad Documental — 5 Fichas Base',
      group: 'metodologia',
      render: () => `
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:24%;">Ficha / Autor</th>
                <th style="width:34%;">Título del Estudio</th>
                <th style="width:42%;">Conclusión Principal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="font-weight:700;color:var(--blue-800);">1. Jayaraman y Prasad (2024)</td>
                <td>Arquitectura hexagonal en servicios web escalables</td>
                <td>Separar núcleo y adaptadores crea sistemas más estables y adaptables.</td>
              </tr>
              <tr>
                <td style="font-weight:700;color:var(--blue-800);">2. Ortiz et al. (2022)</td>
                <td>Microservicios reutilizables en tiempo real (IoT)</td>
                <td>El desacoplamiento permite adaptar cambios sin comprometer rendimiento.</td>
              </tr>
              <tr>
                <td style="font-weight:700;color:var(--blue-800);">3. Tenecela Tocto et al. (2026)</td>
                <td>Arquitectura hexagonal en institución pública (permisos)</td>
                <td>Aporta una estructura mantenible, segura y auditable al sector público.</td>
              </tr>
              <tr>
                <td style="font-weight:700;color:var(--blue-800);">4. Muñoz Suárez (2024, UTA)</td>
                <td>Aplicación web con RV para ventas (Ambabus)</td>
                <td>Capas independientes con MySQL optimizan el mantenimiento institucional.</td>
              </tr>
              <tr>
                <td style="font-weight:700;color:var(--blue-800);">5. Hurtado Samaniego (2022, UTA)</td>
                <td>Aplicación web .NET Core (U.E. González Suárez)</td>
                <td>Arquitecturas limpias garantizan independencia tecnológica y evolución sostenible.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },

    'anexo-24': {
      icon: '📊',
      eyebrow: 'METODOLOGÍA · 4 DE 4',
      title: 'Resultados Obtenidos por Enfoque',
      group: 'metodologia',
      render: () => `
        <div class="stat-strip">
          <div class="stat-card gold">
            <div class="stat-big">α = 0,87</div>
            <div class="stat-meta"><div class="stat-title">Alfa de Cronbach</div><div class="stat-desc">Encuesta fiable en 11 ítems</div></div>
          </div>
          <div class="stat-card">
            <div class="stat-big">214,17 ms</div>
            <div class="stat-meta"><div class="stat-title">Promedio API</div><div class="stat-desc">Cumplimiento total bajo umbral 300 ms</div></div>
          </div>
          <div class="stat-card green">
            <div class="stat-big">94,29%</div>
            <div class="stat-meta"><div class="stat-title">Aceptación Global</div><div class="stat-desc">Validación con 14 funcionarios EP-EMA</div></div>
          </div>
        </div>
        <div class="grid-2">
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="background:#1E3F66;color:#FFFFFF;padding:12px 18px;font-weight:800;font-size:1.0rem;">📊 Enfoque Cuantitativo</div>
            <div style="padding:16px;display:flex;flex-direction:column;gap:10px;font-size:0.906rem;line-height:1.45;">
              <p><strong>Encuesta fiable:</strong> Alfa de Cronbach de <strong>0,87</strong> en 11 ítems.</p>
              <p><strong>Problema medido:</strong> <strong>74,29%</strong> de deficiencia; <strong>80%</strong> pide digitalizar.</p>
              <p><strong>Solución validada:</strong> Respuestas en <strong>214,17 ms</strong> y <strong>94,29%</strong> de aceptación.</p>
            </div>
          </div>
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="background:#0F1D2C;color:#FFFFFF;padding:12px 18px;font-weight:800;font-size:1.0rem;">🔎 Enfoque Cualitativo</div>
            <div style="padding:16px;display:flex;flex-direction:column;gap:10px;font-size:0.906rem;line-height:1.45;">
              <p><strong style="color:var(--gold-600);">Realidad en campo:</strong> Asistencia en papel, traslados y nula auditoría.</p>
              <p><strong style="color:var(--gold-600);">Diseño operativo:</strong> Matriz de riesgos y necesidades reales por rol.</p>
              <p><strong style="color:var(--gold-600);">Sustento teórico:</strong> Arquitectura hexagonal validada en 5 estudios base.</p>
            </div>
          </div>
        </div>
        <div class="card card-navy" style="padding:13px 20px;font-size:0.875rem;">
          <span><strong style="color:var(--gold-400);">⚡ Triangulación:</strong> Los números confirman las fallas observadas en campo y prueban el impacto del sistema.</span>
        </div>
      `
    },

    'anexo-25': {
      icon: '📋',
      eyebrow: 'INSTRUMENTO DE EVALUACIÓN DIAGNÓSTICA · ESCALA LIKERT',
      title: 'Cuestionario de Evaluación Diagnóstica (11 Ítems)',
      group: null,
      render: () => `
        <div class="stat-strip">
          <div class="stat-card gold">
            <div class="stat-big">α = 0,87</div>
            <div class="stat-meta">
              <div class="stat-title">Alfa de Cronbach (Alta Fiabilidad)</div>
              <div class="stat-desc">ΣSᵢ² = 7,28 · Varianza total Sₜ² = 34,20 (RStudio)</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-big">n = 10</div>
            <div class="stat-meta">
              <div class="stat-title">100% Supervisores</div>
              <div class="stat-desc">Censo completo de Control y Orden · EP-EMA</div>
            </div>
          </div>
          <div class="stat-card navy">
            <div class="stat-big">11 Ítems</div>
            <div class="stat-meta">
              <div class="stat-title">Escala Likert</div>
              <div class="stat-desc">Haz clic en cualquier pregunta para ver su resultado</div>
            </div>
          </div>
        </div>
        <div class="grid-2" style="gap:9px;">
          ${SURVEY_ITEMS.map(([n, q, res]) => `
            <div class="survey-card" data-survey-toggle>
              <div style="display:flex;gap:10px;align-items:flex-start;">
                <span style="font-family:var(--font-mono);font-weight:800;color:${Number(n)>=9 ? 'var(--gold-600)' : 'var(--blue-800)'};">${n}</span>
                <span style="font-size:0.8rem;line-height:1.36;color:var(--text-primary);">${q}</span>
              </div>
              <div class="survey-result">📊 ${res}</div>
            </div>
          `).join('')}
        </div>
      `
    },

    'anexo-26': {
      icon: '⚙',
      eyebrow: 'MOTOR DE INGESTA HEURÍSTICA · .xls · .xlsx · .csv · .xml',
      title: 'Sistema Heurístico en 4 Pasos',
      group: 'heuristico',
      render: () => `
        <div class="grid-2" style="align-items:stretch;">
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="card" style="padding:12px 16px;">
              <strong style="color:var(--blue-800);font-size:0.938rem;">01 · Detección Semántica</strong>
              <span style="font-size:0.844rem;color:var(--text-secondary);">Ubica encabezados; descarta títulos o pies.</span>
            </div>
            <div class="card" style="padding:12px 16px;">
              <strong style="color:var(--blue-800);font-size:0.938rem;">02 · Limpieza y Desglose</strong>
              <span style="font-size:0.844rem;color:var(--text-secondary);">Normaliza celdas combinadas, multilínea y multipuestos.</span>
            </div>
            <div class="card" style="padding:12px 16px;">
              <strong style="color:var(--gold-600);font-size:0.938rem;">03 · Filtro y Simulación</strong>
              <span style="font-size:0.844rem;color:var(--text-secondary);">Omite duplicados exactos en vista previa.</span>
            </div>
            <div class="card card-navy" style="padding:12px 16px;">
              <strong style="color:var(--gold-400);font-size:0.938rem;">04 · Reconciliación Atómica</strong>
              <span style="font-size:0.844rem;color:#CBD5E1;">Unifica bodegas o puestos preservando CIU.</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div class="card" style="padding:8px;align-items:center;">
              <img src="assets/img/anexos/bodega-n-excel.png" alt="Ejemplo real Bodega N" data-zoom="assets/img/anexos/bodega-n-excel.png" style="width:100%;max-height:260px;object-fit:contain;border-radius:8px;cursor:zoom-in;" />
            </div>
            <div class="card" style="padding:10px 14px;font-size:0.844rem;">
              <span><strong>Ejemplo real (Bodega N):</strong> Extrae cédula, nombre multilínea, giro y puesto (<code>N-N-01</code>).</span>
            </div>
            <div class="card card-blue clickable" data-open-annex="anexo-27" style="padding:12px 16px;flex-direction:row;align-items:center;justify-content:space-between;">
              <div>
                <div style="font-weight:800;font-size:0.938rem;">⚙ Motor con 18 reglas heurísticas</div>
                <div style="font-size:0.781rem;color:#DBEAFE;">Adaptabilidad ante diversas estructuras y formatos.</div>
              </div>
              <span class="action-badge" style="margin:0;">Ver 18 Reglas →</span>
            </div>
          </div>
        </div>
      `
    },

    'anexo-27': {
      icon: '🧩',
      eyebrow: 'MOTOR DE INGESTA HEURÍSTICA · PARSERS + RECONCILIACIÓN',
      title: 'Catálogo de las 18 Reglas Heurísticas',
      group: 'heuristico',
      render: () => `
        <div class="filter-bar" data-rules-filter>
          <button class="filter-pill active" data-cat="all">Todas (18)</button>
          <button class="filter-pill" data-cat="formato">1. Formato y Estructura (4)</button>
          <button class="filter-pill" data-cat="limpieza">2. Limpieza e Inferencia (8)</button>
          <button class="filter-pill" data-cat="desglose">3. Desglose y Negocio (4)</button>
          <button class="filter-pill" data-cat="conciliacion">4. Equivalencia y Conciliación (2)</button>
        </div>
        <div class="grid-2" style="gap:9px;" id="rules-grid">
          ${RULES.map(r => `
            <div class="card ${r.cat === 'conciliacion' ? 'card-navy' : ''}" data-rule-cat="${r.cat}" style="padding:10px 14px;gap:4px;">
              <div style="font-size:0.844rem;font-weight:800;color:${r.cat === 'conciliacion' ? 'var(--gold-400)' : 'var(--blue-800)'};">${r.num}. ${r.name}</div>
              <div style="font-size:0.781rem;color:${r.cat === 'conciliacion' ? '#E2E8F0' : 'var(--text-secondary)'};">${r.desc}</div>
            </div>
          `).join('')}
        </div>
        <div class="card card-blue" style="padding:11px 18px;flex-direction:row;justify-content:space-between;align-items:center;">
          <strong>Resultado garantizado</strong>
          <span style="font-size:0.844rem;">Ingesta determinista, idempotente y sin pérdida de datos.</span>
        </div>
      `
    },

    'anexo-28': {
      icon: '🔷',
      eyebrow: 'ARQUITECTURA HEXAGONAL · ESTRUCTURA DEL CÓDIGO',
      title: 'Modelos, Puertos y Servicios',
      group: 'arquitectura',
      render: () => `
        <div class="grid-3">
          <div class="card">
            <code style="color:var(--blue-800);font-weight:700;font-size:0.812rem;">src/domain/models</code>
            <h3 style="font-size:1.125rem;color:var(--navy-900);">5 Modelos Puros</h3>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Usuario y Nave:</strong> roles RBAC y 27 naves.</p>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Comerciante:</strong> padrón catastral y giro comercial.</p>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Asistencia y Auditoría:</strong> rondas diarias y trazabilidad.</p>
          </div>
          <div class="card">
            <code style="color:var(--emerald-600);font-weight:700;font-size:0.812rem;">src/domain/ports</code>
            <h3 style="font-size:1.125rem;color:var(--navy-900);">6 Puertos / Contratos</h3>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Usuario y Nave:</strong> contratos de aislamiento por nave.</p>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Comerciante e Importador:</strong> consultas y carga heurística.</p>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Asistencia y Auditoría:</strong> registros diarios y bitácora.</p>
          </div>
          <div class="card">
            <code style="color:var(--navy-900);font-weight:700;font-size:0.812rem;">src/application/services</code>
            <h3 style="font-size:1.125rem;color:var(--navy-900);">7 Servicios Casos de Uso</h3>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Auth y Usuario:</strong> sesiones JWT y claves temporales.</p>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Nave y Comerciante:</strong> puestos, planos y vacantes.</p>
            <p style="font-size:0.844rem;line-height:1.45;"><strong>Asistencia, Auditoría e Importador:</strong> operación y conciliación.</p>
          </div>
        </div>
      `
    },

    'anexo-29': {
      icon: '⚖',
      eyebrow: 'EVALUACIÓN ARQUITECTÓNICA',
      title: 'Comparación de Arquitecturas de Desarrollo Web',
      group: 'arquitectura',
      render: () => `
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Criterios</th>
                <th>Arquitectura monolítica</th>
                <th>Arquitectura en capas</th>
                <th class="th-win">Arquitectura hexagonal</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Estructura</strong></td><td>Todos los módulos se desarrollan y despliegan como una sola unidad acoplada.</td><td>Divide la aplicación en capas lógicas secuenciales.</td><td class="col-win">Núcleo independiente conectado a tecnologías externas mediante puertos y adaptadores.</td></tr>
              <tr><td><strong>Acoplamiento</strong></td><td>Alto</td><td>Medio</td><td class="col-win">Bajo</td></tr>
              <tr><td><strong>Escalabilidad</strong></td><td>Limitada</td><td>Moderada</td><td class="col-win">Alta</td></tr>
              <tr><td><strong>Mantenimiento</strong></td><td>Baja</td><td>Media</td><td class="col-win">Alta</td></tr>
              <tr><td><strong>Flexibilidad</strong></td><td>Muy baja</td><td>Moderada</td><td class="col-win">Alta</td></tr>
              <tr><td><strong>Integración externa</strong></td><td>Limitada</td><td>Media</td><td class="col-win">Alta</td></tr>
              <tr><td><strong>Pruebas</strong></td><td>Complejas</td><td>Medias</td><td class="col-win">Sencillas</td></tr>
            </tbody>
          </table>
        </div>
      `
    },

    'anexo-30': {
      icon: '📦',
      eyebrow: 'EVALUACIÓN TECNOLÓGICA',
      title: 'Evaluación del Stack (Frameworks y Bases de Datos)',
      group: 'arquitectura',
      render: () => `
        <div class="grid-2">
          <div class="card" style="gap:14px;">
            <h3 style="font-size:1.125rem;color:var(--navy-900);">📦 Frameworks Evaluados</h3>
            <div class="card card-soft-blue" style="padding:12px 16px;">
              <strong style="color:var(--blue-800);">Next.js (Elegido · 96%):</strong>
              <span style="font-size:0.844rem;">SSR/SSG nativo, interfaz y API TypeScript unificadas (v16.3.2).</span>
            </div>
            <p style="font-size:0.875rem;color:var(--text-secondary);"><strong>Angular:</strong> Tipado robusto, pero curva compleja y menos ágil.</p>
            <p style="font-size:0.875rem;color:var(--text-secondary);"><strong>Django:</strong> Potente en servidor, pero rígido para arquitectura hexagonal.</p>
          </div>
          <div class="card" style="gap:14px;">
            <h3 style="font-size:1.125rem;color:var(--navy-900);">🗄 Bases de Datos Evaluadas</h3>
            <div class="card card-soft-green" style="padding:12px 16px;">
              <strong style="color:var(--emerald-600);">MySQL (Elegida · 95%):</strong>
              <span style="font-size:0.844rem;">Integridad ACID, bajo consumo y soporte institucional (MySQL 8.0 + Prisma).</span>
            </div>
            <p style="font-size:0.875rem;color:var(--text-secondary);"><strong>PostgreSQL:</strong> Analítica avanzada, pero sobredimensionada para alcance medio.</p>
            <p style="font-size:0.875rem;color:var(--text-secondary);"><strong>MongoDB:</strong> Esquema NoSQL sin rigidez referencial para el catastro.</p>
          </div>
        </div>
      `
    },

    'anexo-31': {
      icon: '⏱',
      eyebrow: 'VALIDACIÓN TÉCNICA · RENDIMIENTO Y CAJA NEGRA',
      title: 'Rendimiento API y 12 Pruebas Funcionales',
      group: null,
      render: () => `
        <div class="stat-strip">
          <div class="stat-card">
            <div class="stat-big">214,17 ms</div>
            <div class="stat-meta"><div class="stat-title">Promedio Global API</div><div class="stat-desc">Rango óptimo de 145 ms a 265 ms</div></div>
          </div>
          <div class="stat-card gold">
            <div class="stat-big">≤ 300 ms</div>
            <div class="stat-meta"><div class="stat-title">Umbral Objetivo</div><div class="stat-desc">100% de las rutas bajo el límite máximo</div></div>
          </div>
          <div class="stat-card green">
            <div class="stat-big">12 / 12</div>
            <div class="stat-meta"><div class="stat-title">Caja Negra (100%)</div><div class="stat-desc">Todos los casos funcionales aprobados</div></div>
          </div>
        </div>

        <div class="filter-bar" data-a31-tabs>
          <button class="filter-pill active" data-tab="perf">⏱ Rendimiento API (ms)</button>
          <button class="filter-pill" data-tab="tests">✅ 12 Pruebas de Caja Negra (CP-01 – CP-12)</button>
        </div>

        <div id="a31-perf" class="chart-container" data-animate-bars>
          <div style="position:relative;display:flex;flex-direction:column;gap:11px;">
            ${[
              ['/auth/login', 145, '#104578', false],
              ['/auditoria/sesiones', 175, '#104578', false],
              ['/comerciantes', 190, '#104578', false],
              ['/naves/[id]/plano', 210, '#1E6091', false],
              ['/catastro/importar', 250, '#C88A1E', true],
              ['/asistencia/persistencia', 265, '#C88A1E', true]
            ].map(([route, ms, color, isGold]) => `
              <div class="bar-row">
                <span class="bar-label bar-label-mono">${route}</span>
                <div class="bar-track">
                  <div class="bar-fill" data-width="${Math.round((ms / 300) * 100)}%" style="background:${color};"></div>
                  <div style="position:absolute;right:0;top:0;bottom:0;border-right:2px dashed #DC5846;" title="Umbral máximo: 300 ms"></div>
                </div>
                <span class="bar-val ${isGold ? 'gold' : ''}">${ms} ms</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div id="a31-tests" class="data-table-wrap" style="display:none;">
          <table class="data-table" style="font-size:0.781rem;">
            <thead>
              <tr><th>Código</th><th>Módulo</th><th>Caso de prueba</th><th>Resultado obtenido</th><th>Estado</th></tr>
            </thead>
            <tbody>
              ${BLACKBOX_TESTS.map(([c, m, cp, res]) => `
                <tr>
                  <td style="font-family:var(--font-mono);font-weight:800;">${c}</td>
                  <td><strong>${m}</strong></td>
                  <td>${cp}</td>
                  <td>${res}</td>
                  <td><span style="background:var(--emerald-100);color:var(--emerald-600);font-weight:800;padding:2px 8px;border-radius:999px;font-size:0.719rem;">Aprobado</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `
    },

    'anexo-32': {
      icon: '📌',
      eyebrow: 'ESPECIFICACIÓN DE REQUISITOS · BACKLOG DEL SISTEMA',
      title: 'Requerimientos Funcionales y No Funcionales',
      group: null,
      render: () => `
        <div class="filter-bar" data-a32-filter>
          <button class="filter-pill active" data-req="all">Todos (22)</button>
          <button class="filter-pill" data-req="rf">Funcionales (14)</button>
          <button class="filter-pill" data-req="rnf">No Funcionales (8)</button>
        </div>
        <div class="grid-2" style="grid-template-columns:1.5fr 1fr;" id="a32-grid">
          <div class="card card-soft-blue" data-req-box="rf">
            <h3 style="font-size:1.0rem;color:var(--navy-900);">📋 14 Requerimientos Funcionales (RF-01 – RF-14)</h3>
            <div class="grid-2" style="gap:8px;font-size:0.8rem;">
              ${RFS.map(([k, v]) => `<div><strong style="color:var(--blue-800);">${k}:</strong> ${v}</div>`).join('')}
            </div>
          </div>
          <div class="card card-soft-green" data-req-box="rnf">
            <h3 style="font-size:1.0rem;color:var(--navy-900);">🛡 8 No Funcionales (RNF-01 – RNF-08)</h3>
            <div style="display:flex;flex-direction:column;gap:7px;font-size:0.8rem;">
              ${RNFS.map(([k, v]) => `<div><strong style="color:var(--emerald-600);">${k}:</strong> ${v}</div>`).join('')}
            </div>
          </div>
        </div>
      `
    }
  };

  return { ANNEXES, GROUPS };
})();
