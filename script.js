/* ========================================== SECTION: DOM Elements & State ========================================== */
const slides = Array.from(document.querySelectorAll('.slide'));
const deck = document.getElementById('deck');
const progressFill = document.getElementById('progressFill');
const slideCounter = document.getElementById('slideCounter');
const dotsContainer = document.getElementById('dotsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const overviewModal = document.getElementById('overviewModal');
const overviewGrid = document.getElementById('overviewGrid');
const demoToast = document.getElementById('demoToast');

let currentIndex = 0;

/* ========================================== SECTION: Initialization ========================================== */
const overviewTitle = document.getElementById('overviewTitle');
if (overviewTitle) {
  overviewTitle.textContent = `جميع شرائح العرض (${String(slides.length).padStart(2, '0')})`;
}

// Build navigation dots & overview cards
slides.forEach((slide, idx) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (idx === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `الشريحة ${idx + 1}: ${slide.dataset.title || ''}`);
  dot.onclick = () => goToSlide(idx + 1);
  dotsContainer.appendChild(dot);

  const item = document.createElement('button');
  item.className = 'overview-item' + (idx === 0 ? ' active' : '');
  item.innerHTML = `<span>شريحة ${String(idx + 1).padStart(2, '0')}</span><strong>${slide.dataset.title || ''}</strong>`;
  item.onclick = () => {
    toggleOverview(false);
    goToSlide(idx + 1);
  };
  overviewGrid.appendChild(item);
});

/* ========================================== SECTION: Navigation ========================================== */
function renderSlideState(newIndex) {
  slides.forEach((s, i) => s.classList.toggle('active', i === newIndex));
  currentIndex = newIndex;

  const isDark = slides[newIndex].dataset.dark === 'true';
  deck.classList.toggle('is-dark-slide', isDark);

  const total = slides.length;
  const pct = ((newIndex + 1) / total) * 100;
  progressFill.style.width = `${pct}%`;
  slideCounter.textContent = `${String(newIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

  prevBtn.disabled = newIndex === 0;
  nextBtn.disabled = newIndex === total - 1;

  Array.from(dotsContainer.children).forEach((d, i) => d.classList.toggle('active', i === newIndex));
  Array.from(overviewGrid.children).forEach((o, i) => o.classList.toggle('active', i === newIndex));

  history.replaceState(null, '', `#slide-${newIndex + 1}`);
  if (newIndex === 4 && typeof drawCycleConnectors === 'function') {
    requestAnimationFrame(drawCycleConnectors);
  }
  if (newIndex !== 4 && typeof stopCycleAuto === 'function') stopCycleAuto();
}

function navigateWithTransition(updateDOM, direction) {
  if (!document.startViewTransition) {
    updateDOM();
    return;
  }
  try {
    document.startViewTransition({
      update: updateDOM,
      types: [direction]
    });
  } catch {
    // Fallback for browsers supporting startViewTransition(fn) without types object
    document.startViewTransition(updateDOM);
  }
}

function goToSlide(slideNumber) {
  const targetIndex = Math.max(0, Math.min(slides.length - 1, slideNumber - 1));
  if (targetIndex === currentIndex) return;
  const direction = targetIndex > currentIndex ? 'forward' : 'backward';
  navigateWithTransition(() => renderSlideState(targetIndex), direction);
}

function nextSlide() {
  if (currentIndex < slides.length - 1) goToSlide(currentIndex + 2);
}

function prevSlide() {
  if (currentIndex > 0) goToSlide(currentIndex);
}

/* ========================================== SECTION: Overview & Fullscreen Controls ========================================== */
function toggleOverview(force) {
  const willOpen = typeof force === 'boolean' ? force : !overviewModal.classList.contains('open');
  overviewModal.classList.toggle('open', willOpen);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

/* ========================================== SECTION: Main Functions ========================================== */
// Interactive Objectives Focus (Slide 4)
function toggleObjectiveFocus(card) {
  const wasFocused = card.classList.contains('is-focused');
  document.querySelectorAll('.obj-card').forEach(c => c.classList.remove('is-focused'));
  if (!wasFocused) card.classList.add('is-focused');
}

// Interactive Circular Excellence Cycle (Slide 5)
const cycleStages = [
  {
    title: 'تخطيط المستهدفات',
    desc: 'تحديد الأهداف الاستراتيجية وربطها بمعايير الجائزة',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>'
  },
  {
    title: 'إدارة الممكنات',
    desc: 'تنظيم وتوثيق الممكنات المؤسسية',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/><line x1="3" y1="13" x2="21" y2="13"/></svg>'
  },
  {
    title: 'ربط المؤشرات',
    desc: 'ربط النقاط الاسترشادية بالإدارات والمؤشرات',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 12l3-3 3 2 4-4"/><path d="M12 16v4M8 20h8"/></svg>'
  },
  {
    title: 'إدارة الشواهد',
    desc: 'جمع وتنظيم الشواهد والوثائق الداعمة',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>'
  },
  {
    title: 'التقييم الذاتي',
    desc: 'تقييم شامل وفق معايير RADAR',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>'
  },
  {
    title: 'التقارير',
    desc: 'تقارير تفاعلية ولوحات متابعة',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="9" y1="17" x2="9" y2="14"/><line x1="12" y1="17" x2="12" y2="11"/><line x1="15" y1="17" x2="15" y2="13"/></svg>'
  },
  {
    title: 'التحسين المستمر',
    desc: 'مشاريع تحسين ومتابعة الأداء — لتعود الدورة بفاعلية أكبر إلى تخطيط المستهدفات',
    icon: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>'
  }
];

let activeCycleIndex = 0;
let cycleAutoTimer = null;
const cycleProgressRing = document.getElementById('cycleProgressRing');

// Fallback for browsers that do not support CSS attr(value type(<number>))
if (cycleProgressRing && !CSS.supports('width: attr(value type(<number>))')) {
  const ringObserver = new MutationObserver(() => {
    cycleProgressRing.style.setProperty('--value', cycleProgressRing.getAttribute('value'));
  });
  ringObserver.observe(cycleProgressRing, {
    attributes: true,
    attributeFilter: ['value']
  });
  cycleProgressRing.style.setProperty('--value', cycleProgressRing.getAttribute('value'));
}

function drawCycleConnectors() {
  const container = document.getElementById('cycleConstellation');
  const svg = document.getElementById('cycleFlowSvg');
  if (!container || !svg || container.offsetParent === null) return;

  const cards = Array.from(container.querySelectorAll('.cycle-stage-card'));
  if (cards.length !== 7) return;

  const cRect = container.getBoundingClientRect();
  if (cRect.width === 0 || cRect.height === 0) return;

  const box = (el) => {
    const r = el.getBoundingClientRect();
    return {
      l: r.left - cRect.left,
      r: r.right - cRect.left,
      t: r.top - cRect.top,
      b: r.bottom - cRect.top,
      cx: r.left - cRect.left + r.width / 2,
      cy: r.top - cRect.top + r.height / 2
    };
  };

  const b = cards.map(box);
  const hubWrap = container.querySelector('.progress-ring-wrapper');
  const h = hubWrap ? box(hubWrap) : null;

  svg.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);

  // 6 clockwise progressive segments (1->2, 2->3, 3->4, 4->5, 5->6, 6->7)
  const segments = [
    `M ${b[0].cx} ${b[0].b} L ${b[1].cx} ${b[1].t}`,
    `M ${b[1].cx} ${b[1].b} L ${b[2].cx} ${b[2].t}`,
    `M ${b[2].l} ${b[2].cy} L ${b[3].r} ${b[3].cy}`,
    `M ${b[3].l} ${b[3].cy} L ${b[4].r} ${b[4].cy}`,
    `M ${b[4].cx} ${b[4].t} L ${b[5].cx} ${b[5].b}`,
    `M ${b[5].cx} ${b[5].t} L ${b[6].cx} ${b[6].b}`
  ];

  // Top closing loop arc from Stage 7 (left) back to Stage 1 (right)
  const topRef = h ? Math.min(b[6].t, b[0].t, h.t) : Math.min(b[6].t, b[0].t);
  const topY = topRef - 32;
  const loopPath = `M ${b[6].cx} ${b[6].t} L ${b[6].cx} ${topY + 14} Q ${b[6].cx} ${topY} ${b[6].cx + 22} ${topY} H ${b[0].cx - 22} Q ${b[0].cx} ${topY} ${b[0].cx} ${topY + 14} L ${b[0].cx} ${b[0].t}`;

  // Active radial spoke from center dial edge cleanly to active card border
  let spokeMarkup = '';
  if (h) {
    const target = b[activeCycleIndex];
    const dx = target.cx - h.cx;
    const dy = target.cy - h.cy;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const hubRadius = (h.r - h.l) / 2;
    const sx = h.cx + ux * hubRadius;
    const sy = h.cy + uy * hubRadius;

    // Intersect ray from hub center with target card bounding box so line stops cleanly at card border
    const halfW = (target.r - target.l) / 2;
    const halfH = (target.b - target.t) / 2;
    const tx = Math.abs(ux) > 1e-4 ? (dist - halfW / Math.abs(ux)) : -Infinity;
    const ty = Math.abs(uy) > 1e-4 ? (dist - halfH / Math.abs(uy)) : -Infinity;
    const hitDist = Math.max(hubRadius + 4, Math.max(tx, ty));
    const ex = h.cx + ux * hitDist;
    const ey = h.cy + uy * hitDist;

    spokeMarkup = `<path class="cycle-spoke" d="M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}" /><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="#72a546" /><circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="4" fill="#72a546" />`;
  }

  const segMarkup = segments.map((d, i) => {
    const isReached = i < activeCycleIndex;
    const cls = isReached ? 'cycle-seg-active' : 'cycle-seg-base';
    const marker = isReached ? 'url(#cycleArrowGreen)' : 'url(#cycleArrowGray)';
    return `<path class="${cls}" d="${d}" marker-end="${marker}" />`;
  }).join('');

  const midX = (b[6].cx + b[0].cx) / 2;
  const loopBadge = `<rect x="${midX - 66}" y="${topY - 12}" width="132" height="24" rx="12" fill="#ffffff" stroke="rgba(114,165,70,0.4)" stroke-width="1" />
    <text x="${midX}" y="${topY + 4}" fill="#72a546" font-family="IBM Plex Sans Arabic, sans-serif" font-size="11.5" font-weight="700" text-anchor="middle">دورة تحسين مستمرة</text>`;

  svg.innerHTML = `
    <defs>
      <marker id="cycleArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#72a546"/>
      </marker>
      <marker id="cycleArrowGray" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#4e4e4d" opacity="0.45"/>
      </marker>
    </defs>
    ${segMarkup}
    <path class="cycle-seg-loop" d="${loopPath}" marker-end="url(#cycleArrowGreen)" />
    ${loopBadge}
    ${spokeMarkup}
  `;
}

if (typeof ResizeObserver !== 'undefined') {
  const cycleContainer = document.getElementById('cycleConstellation');
  if (cycleContainer) {
    new ResizeObserver(() => drawCycleConnectors()).observe(cycleContainer);
  }
}

function setCycleStage(index) {
  const total = cycleStages.length;
  activeCycleIndex = ((index % total) + total) % total;
  const stage = cycleStages[activeCycleIndex];

  // Update Constellation Stage Cards
  document.querySelectorAll('.cycle-stage-card').forEach((btn, i) => {
    btn.classList.toggle('is-active', i === activeCycleIndex);
    btn.classList.toggle('is-passed', i < activeCycleIndex);
    btn.setAttribute('aria-pressed', String(i === activeCycleIndex));
  });

  // Update Semantic Progress Ring & Center Hub
  const numStr = String(activeCycleIndex + 1).padStart(2, '0');
  const pct = Math.round(((activeCycleIndex + 1) / total) * 100);
  if (cycleProgressRing) {
    cycleProgressRing.setAttribute('value', String(pct));
    cycleProgressRing.setAttribute('aria-valuetext', `المرحلة ${numStr} من 07 (${pct}%)`);
  }

  const hubIcon = document.getElementById('cycleHubIcon');
  const hubStep = document.getElementById('cycleHubStep');
  const hubPct = document.getElementById('cycleHubPct');
  const hubTitle = document.getElementById('cycleHubTitle');
  const hubDesc = document.getElementById('cycleHubDesc');
  const hubDots = document.getElementById('cycleHubDots');

  if (hubIcon) hubIcon.innerHTML = stage.icon;
  if (hubStep) hubStep.textContent = `المرحلة ${numStr} من 07`;
  if (hubPct) hubPct.textContent = `${pct}%`;
  if (hubTitle) hubTitle.textContent = stage.title;
  if (hubDesc) hubDesc.textContent = stage.desc;
  if (hubDots) {
    Array.from(hubDots.children).forEach((dot, i) => {
      dot.classList.toggle('is-active', i === activeCycleIndex);
      dot.classList.toggle('is-passed', i < activeCycleIndex);
    });
  }

  drawCycleConnectors();
}

function stepCycle(delta) {
  setCycleStage(activeCycleIndex + delta);
}

function stopCycleAuto() {
  if (cycleAutoTimer) {
    clearInterval(cycleAutoTimer);
    cycleAutoTimer = null;
  }
  const btn = document.getElementById('cycleAutoBtn');
  if (btn) {
    btn.classList.remove('is-playing');
    btn.textContent = '▶ تشغيل تلقائي';
  }
}

function toggleCycleAuto() {
  if (cycleAutoTimer) {
    stopCycleAuto();
    return;
  }
  const btn = document.getElementById('cycleAutoBtn');
  if (btn) {
    btn.classList.add('is-playing');
    btn.textContent = '⏸ إيقاف';
  }
  cycleAutoTimer = setInterval(() => stepCycle(1), 2600);
}

setCycleStage(0);

// Interactive Summary Workflow Step Highlight (Slide 6)
function toggleSummaryStep(card) {
  const wasActive = card.classList.contains('is-active');
  document.querySelectorAll('.sf-step').forEach(c => c.classList.remove('is-active'));
  if (!wasActive) card.classList.add('is-active');
}

// Interactive Swimlane Filter & Step Selection (Slide 7)
function filterLane(lane, btn) {
  document.querySelectorAll('.lane-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.swimlane').forEach(el => {
    if (lane === 'all') {
      el.classList.remove('is-dimmed');
    } else {
      el.classList.toggle('is-dimmed', el.dataset.lane !== lane);
    }
  });
}

function toggleFlowStep(node) {
  const wasSelected = node.classList.contains('is-selected');
  document.querySelectorAll('.fc-node').forEach(n => n.classList.remove('is-selected'));
  if (!wasSelected) node.classList.add('is-selected');
}

/* ========================================== SECTION: Modals & Dialogs ========================================== */
// System Screenshot Zoom Dialog (Slide 8)
const systemZoomDialog = document.getElementById('systemZoomDialog');
function openSystemZoom() {
  if (systemZoomDialog && !systemZoomDialog.open) {
    systemZoomDialog.showModal();
  }
}

// Fallback for browsers without <dialog closedby> support (e.g., Safari)
if (systemZoomDialog && !('closedBy' in HTMLDialogElement.prototype)) {
  systemZoomDialog.addEventListener('click', (event) => {
    if (event.target !== systemZoomDialog) return;
    const rect = systemZoomDialog.getBoundingClientRect();
    const isDialogContent = (
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width
    );
    if (isDialogContent) return;
    systemZoomDialog.close();
  });
}

/* ========================================== SECTION: Event Listeners ========================================== */
// Keyboard navigation (RTL-aware: ArrowLeft = Next, ArrowRight = Prev)
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (systemZoomDialog && systemZoomDialog.open) return;

  if (e.key === 'Escape' && overviewModal.classList.contains('open')) {
    toggleOverview(false);
    return;
  }
  if (e.key === 'g' || e.key === 'G' || e.key === 'ل') {
    toggleOverview();
    return;
  }
  if (e.key === 'f' || e.key === 'F' || e.key === 'ب') {
    toggleFullscreen();
    return;
  }
  if (overviewModal.classList.contains('open')) return;

  if (e.key === 'ArrowLeft' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    nextSlide();
  } else if (e.key === 'ArrowRight' || e.key === 'PageUp') {
    e.preventDefault();
    prevSlide();
  } else if (e.key === 'Home') {
    e.preventDefault();
    goToSlide(1);
  } else if (e.key === 'End') {
    e.preventDefault();
    goToSlide(slides.length);
  }
});

// Touch swipe navigation
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) < 50) return;
  // In RTL, swipe right-to-left (dx < 0) or left-to-right (dx > 0)
  if (dx > 50) nextSlide();
  else prevSlide();
}, { passive: true });

// Copy Contact Email (Slide 10)
const copyTimers = new WeakMap();
let lastCopyMessage = '';

function legacyCopyText(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');
  let message = ok ? 'تم النسخ' : 'تعذّر النسخ';
  if (message === lastCopyMessage) message += '\u00A0';
  lastCopyMessage = message;
  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    tip.textContent = message;
  });
  copyTimers.set(button, setTimeout(() => {
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    tip.textContent = '';
  }, 2000));
}

async function copyElementText(button, target) {
  const text = target.matches('input, textarea') ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, legacyCopyText(text));
  }
}

if ('CommandEvent' in window) {
  document.addEventListener('command', (event) => {
    if (event.command.startsWith('--copy')) {
      copyElementText(event.source, event.target);
    }
  }, true);
} else {
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command^="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute('commandfor'));
    if (target) copyElementText(button, target);
  });
}

/* ========================================== SECTION: Slide State Restoration ========================================== */
// Restore slide from URL hash
const hashMatch = location.hash.match(/^#slide-(\d+)$/);
if (hashMatch) {
  const initial = Math.max(0, Math.min(slides.length - 1, parseInt(hashMatch[1], 10) - 1));
  renderSlideState(initial);
} else {
  renderSlideState(0);
}
