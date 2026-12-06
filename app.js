// Cambia este usuario por tu usuario real de GitHub cuando subas los repositorios
const GITHUB_BASE_URL = 'https://github.com/carlos-aguilar-dev';

const PROJECTS = [
  {
    id: 'netpulse-noc',
    num: '01',
    category: 'noc',
    categoryLabel: 'NOC & Redes',
    title: 'NetPulse NOC — Monitor de Enlaces Fibra & Microondas',
    status: 'Proyecto NOC · Arquitectura Web',
    summary:
      'Panel centralizado para visualizar el estado operativo de enlaces de clientes por fibra óptica y microondas, alertas de latencia y métricas de disponibilidad (SLA).',
    problem:
      'En operación NOC, consultar múltiples hojas o consolas retrasa la detección de caídas intermitentes en enlaces microondas y fibra.',
    features: [
      'Semáforo de nodos en tiempo real (Online, Degradado, Caído) con filtros por tecnología.',
      'Cálculo automático de disponibilidad SLA mensual y registro de pérdida de paquetes.',
      'Bitácora rápida de incidencias para escalamiento a cuadrillas de campo.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'SQL', 'Telemetría NOC'],
    repoSlug: 'netpulse-noc-monitor'
  },
  {
    id: 'mini-trackwise-capa',
    num: '02',
    category: 'software',
    categoryLabel: 'Software · Calidad',
    title: 'Mini-TrackWise — Gestor CAPA, Desviaciones & Cambios',
    status: 'Proyecto Software · Entorno Regulado',
    summary:
      'Aplicación web inspirada en flujos GMP/NOM-059 para registrar desviaciones (DEV), asignar acciones correctivas/preventivas (CAPA) y controlar fechas límite.',
    problem:
      'El seguimiento manual en hojas de cálculo dificulta rastrear responsables, vencimientos y trazabilidad de auditoría.',
    features: [
      'Flujo completo de estados: Abierto → Investigación → CAPA → Cierre.',
      'Alertas visuales por vencimiento próximo y filtro por área o severidad.',
      'Exportación estructurada de expedientes en formato CSV/impresión limpia.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage / SQL', 'GMP / NOM-059'],
    repoSlug: 'mini-trackwise-capa-manager'
  },
  {
    id: 'sitevisit-noc',
    num: '03',
    category: 'noc',
    categoryLabel: 'NOC & Automatización',
    title: 'SiteVisit Pro — Generador de Órdenes de Visita a Sitio',
    status: 'Proyecto NOC · Operación en Campo',
    summary:
      'Herramienta interactiva para estandarizar el levantamiento técnico previo y generar órdenes de visita a sitio con diagnóstico inicial para técnicos.',
    problem:
      'Las visitas a sitio sin checklist estandarizado provocan segundas vueltas por falta de datos de enlace, coordenadas o equipo requerido.',
    features: [
      'Checklist dinámico según tipo de enlace (Microondas PTP/PTMP o Fibra Óptica).',
      'Generación instantánea de resumen técnico listo para copiar a ticket o WhatsApp.',
      'Historial local de órdenes generadas con búsqueda por cliente o folio.'
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Microondas & Fibra', 'Checklist SLA'],
    repoSlug: 'sitevisit-noc-orders'
  },
  {
    id: 'sap-bi-cleaner',
    num: '04',
    category: 'software',
    categoryLabel: 'Software & Datos',
    title: 'SAP-BI Cleaner — Validador de CSV para ERP & Power BI',
    status: 'Proyecto Software · Integridad de Datos',
    summary:
      'Utilidad web que analiza archivos CSV exportados antes de cargarlos a Power BI o SAP, detectando celdas vacías, fechas inválidas y registros duplicados.',
    problem:
      'Los errores de formato en archivos planos rompen las actualizaciones de Power BI o generan rechazos en cargas administrativas.',
    features: [
      'Lectura en el navegador sin subir datos sensibles a servidores externos.',
      'Reporte visual de filas con errores (fechas, lotes, formatos numéricos).',
      'Normalización automática de espacios/acentos y descarga del CSV limpio.'
    ],
    tech: ['JavaScript ES6', 'FileReader API', 'Power BI', 'SAP S/4HANA', 'SQL'],
    repoSlug: 'sap-bi-csv-validator'
  },
  {
    id: 'gmp-audit-check',
    num: '05',
    category: 'software',
    categoryLabel: 'Software · Normativa',
    title: 'GMP Audit Check — Validador Normativo NOM-059 / NOM-072',
    status: 'Proyecto Software · Cumplimiento',
    summary:
      'Sistema interactivo de auditoría interna para validar expedientes de fabricación, protocolos de limpieza y capacitación en PNO con puntaje en vivo.',
    problem:
      'Las revisiones en papel dificultan calcular indicadores rápidos de cumplimiento por departamento antes de auditorías.',
    features: [
      'Ponderación automática de puntos críticos, mayores y menores bajo NOM-059.',
      'Panel resumen con porcentaje de cumplimiento y hallazgos pendientes.',
      'Generación de plan de acción inmediato exportable para seguimiento.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'NOM-059 / 072 / 073', 'UX Oscuro'],
    repoSlug: 'gmp-nom059-audit-check'
  },
  {
    id: 'pingtrace-diag',
    num: '06',
    category: 'noc',
    categoryLabel: 'NOC & C++ / Web',
    title: 'PingTrace Analyzer — Diagnóstico de Latencia y Topología',
    status: 'Proyecto NOC · C++ & Visualización Web',
    summary:
      'Módulo en C++ para procesar salidas de ping/traceroute y visualizar en una interfaz web saltos críticos, jitter y cuellos de botella de red.',
    problem:
      'Interpretar logs extensos de consola con saltos de red toma tiempo cuando se atiende a un cliente en vivo.',
    features: [
      'Parser de logs de latencia y detección automática de saltos con pérdida.',
      'Gráfica comparativa de RTT mínimo, promedio y máximo por nodo.',
      'Resumen ejecutivo en texto claro para documentar tickets de soporte.'
    ],
    tech: ['C++', 'JavaScript', 'HTML/CSS', 'Redes IP', 'Diagnóstico NOC'],
    repoSlug: 'pingtrace-noc-analyzer'
  }
];

let activeFilter = 'all';
let activeProjectId = PROJECTS[0].id;

/* 1. Spotlight hover + Inclinación 3D sutil (solo en dispositivos con cursor) */
function bindInteractiveCards(root = document) {
  const canHover = window.matchMedia('(hover: hover)').matches;
  const cards = root.querySelectorAll('.spotlight-card');

  cards.forEach((card) => {
    if (card.dataset.bound === 'true') return;
    card.dataset.bound = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      if (canHover && card.classList.contains('tilt-card')) {
        const rotateY = ((x / rect.width) - 0.5) * 6;
        const rotateX = ((y / rect.height) - 0.5) * -6;
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (canHover && card.classList.contains('tilt-card')) {
        card.style.transform = '';
      }
    });
  });
}

/* 2. Renderizado de la barra de 6 proyectos y detalle desplegable */
function getFilteredProjects() {
  if (activeFilter === 'all') return PROJECTS;
  return PROJECTS.filter((p) => p.category === activeFilter);
}

function renderProjects() {
  const barEl = document.getElementById('projectBar');
  const detailEl = document.getElementById('projectDetail');
  if (!barEl || !detailEl) return;

  const list = getFilteredProjects();
  if (!list.some((p) => p.id === activeProjectId)) {
    activeProjectId = list[0].id;
  }

  barEl.innerHTML = list
    .map((project) => {
      const isActive = project.id === activeProjectId;
      return `
        <button
          type="button"
          class="project-tab ${isActive ? 'active' : ''}"
          data-project-id="${project.id}"
          role="tab"
          aria-selected="${isActive}"
        >
          <div class="project-tab__meta">
            <span class="project-tab__num">PROYECTO ${project.num}</span>
            <span class="project-tab__name">${project.title.split(' — ')[0]}</span>
          </div>
          <span class="project-tab__cat">${project.categoryLabel}</span>
        </button>
      `;
    })
    .join('');

  const selected = list.find((p) => p.id === activeProjectId) || list[0];
  const githubUrl = `${GITHUB_BASE_URL}/${selected.repoSlug}`;

  detailEl.innerHTML = `
    <div>
      <div class="detail-header">
        <span class="detail-badge">${selected.categoryLabel}</span>
        <span class="detail-status">${selected.status}</span>
      </div>

      <h3 class="detail-title">${selected.title}</h3>
      <p class="detail-summary">${selected.summary}</p>
    </div>

    <div class="detail-columns">
      <div class="detail-box">
        <h4>Problema que resuelve</h4>
        <p>${selected.problem}</p>
      </div>
      <div class="detail-box">
        <h4>Funcionalidades clave</h4>
        <ul>
          ${selected.features.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="detail-footer">
      <div class="detail-tags">
        ${selected.tech.map((t) => `<span class="tech-tag">${t}</span>`).join('')}
      </div>
      <a
        href="${githubUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="btn btn--primary btn--sm"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
        </svg>
        <span>Ver en GitHub ↗</span>
      </a>
    </div>
  `;

  barEl.querySelectorAll('.project-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProjectId = btn.dataset.projectId;
      renderProjects();
    });
  });
}

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderProjects();
    });
  });
}

/* 3. Navegación móvil y enlace activo al hacer scroll */
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* 4. Animación de entrada al hacer scroll */
function initRevealObserver() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* 5. Copiar correo + Formulario de contacto */
function initContactActions() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyStatus = document.getElementById('copyStatus');

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = '¡Copiado!';
        setTimeout(() => {
          copyStatus.textContent = 'Copiar';
        }, 2000);
      } catch {
        copyStatus.textContent = email;
      }
    });
  }

  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (form && feedback) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) return;

      const subject = encodeURIComponent(`Contacto desde CV Web — ${name}`);
      const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`);
      window.location.href = `mailto:Carlos.daguilar1121@gmail.com?subject=${subject}&body=${body}`;

      feedback.textContent = 'Listo: se abrió tu cliente de correo para enviar el mensaje a Carlos.';
      form.reset();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  bindInteractiveCards();
  initProjectFilters();
  renderProjects();
  initNavigation();
  initRevealObserver();
  initContactActions();
});
