const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const I18N = window.ASMS_I18N || { t: (s) => s, opp: (o) => o, date: (v) => v, lang: 'en' };
const t = (s) => I18N.t(s);
const L = (o) => I18N.opp(o);
const WA = 'https://wa.me/201013385097';
const all = window.ASMS_OPPORTUNITIES || [];
const faqItems = [
  {
    q: { en: 'What is ASMS?', ar: 'ما هي ASMS؟' },
    a: {
      en: 'ASMS (Admission Support for Medical Students) is an opportunity discovery directory with one-to-one application guidance through WhatsApp and Telegram.',
      ar: 'ASMS (دعم القبول لطلاب الطب) دليل لاكتشاف الفرص، مع إرشاد فردي للتقديم عبر واتساب وتيليجرام.',
    },
  },
  {
    q: {
      en: 'Are all opportunities verified or currently open?',
      ar: 'هل كل الفرص متحقَّق منها أو مفتوحة الآن؟',
    },
    a: {
      en: 'Directory sample entries are illustrative. Always use the official provider link to confirm the program, eligibility, fees, funding and current deadline before applying.',
      ar: 'القوائم النموذجية في الدليل توضيحية. استخدم دائمًا رابط الجهة الرسمي للتأكد من البرنامج والأهلية والرسوم والتمويل والموعد النهائي قبل التقديم.',
    },
  },
  {
    q: {
      en: 'Does ASMS guarantee acceptance or a scholarship?',
      ar: 'هل تضمن ASMS القبول أو الحصول على منحة؟',
    },
    a: {
      en: 'No. ASMS can provide guidance, but the host institution or organizer controls selection, funding and final decisions.',
      ar: 'لا. تقدّم ASMS إرشادًا فقط، لكن المؤسسة المستضيفة أو المنظّم هو من يحدد الاختيار والتمويل والقرار النهائي.',
    },
  },
  {
    q: { en: 'Is ASMS support free?', ar: 'هل دعم ASMS مجاني؟' },
    a: {
      en: 'Contact the team directly to confirm the scope and any applicable support terms before requesting a service.',
      ar: 'تواصل مع الفريق مباشرة للتأكد من نطاق الخدمة وأي شروط دعم تنطبق قبل طلب الخدمة.',
    },
  },
  {
    q: { en: 'Can international medical students apply?', ar: 'هل يمكن لطلاب الطب الدوليين التقديم؟' },
    a: {
      en: 'Eligibility varies by host. Check nationality, year of study, language, licensing, visa and document requirements on the official provider page.',
      ar: 'تختلف الأهلية حسب الجهة المستضيفة. تحقق من الجنسية والسنة الدراسية واللغة والترخيص والتأشيرة والمستندات المطلوبة على صفحة الجهة الرسمية.',
    },
  },
  {
    q: { en: 'How do I contact ASMS?', ar: 'كيف أتواصل مع ASMS؟' },
    a: {
      en: 'Message +201013385097 through WhatsApp or Telegram. Include the opportunity name and your question.',
      ar: 'راسل +201013385097 عبر واتساب أو تيليجرام، واذكر اسم الفرصة وسؤالك.',
    },
  },
];
function esc(s) {
  return String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
}
function saved() {
  try {
    return JSON.parse(localStorage.getItem('asms-saved') || '[]');
  } catch (e) {
    return [];
  }
}
function toggleSave(id) {
  let a = saved();
  a = a.includes(id) ? a.filter((x) => x !== id) : [...a, id];
  localStorage.setItem('asms-saved', JSON.stringify(a));
  return a.includes(id);
}
function card(o) {
  const v = L(o);
  const is = saved().includes(o.id);
  const alt = I18N.lang === 'ar' ? 'صورة توضيحية لفرصة ' + v.category : v.category + ' opportunity visual';
  return `<article class="opp-card"><img src="assets/images/${esc(o.image || 'students.webp')}" alt="${esc(alt)}" loading="lazy"><div class="opp-body"><span class="pill">${esc(v.category)}</span><h3>${esc(v.title)}</h3><div class="meta"><span>⌖ ${esc(v.location)}</span><span>◷ ${esc(v.duration)}</span></div><div class="meta" style="margin-top:8px"><span class="pill gray">${esc(v.funding)}</span><span>${esc(t('Deadline:'))} ${esc(v.deadline)}</span></div><div class="card-bottom"><a class="btn btn-primary" href="opportunity-detail.html?id=${encodeURIComponent(o.id)}">${esc(t('View details →'))}</a><button class="bookmark" data-save="${esc(o.id)}" aria-label="${is ? esc(t('Remove saved opportunity')) : esc(t('Save opportunity'))}" title="${esc(t('Save opportunity'))}">${is ? '♥' : '♡'}</button></div></div></article>`;
}
function bindSave(root = document) {
  $$('[data-save]', root).forEach((b) =>
    b.addEventListener('click', () => {
      const on = toggleSave(b.dataset.save);
      b.textContent = on ? '♥' : '♡';
      b.setAttribute('aria-label', on ? t('Remove saved opportunity') : t('Save opportunity'));
    }),
  );
}
function renderFeatured() {
  const el = $('#featuredCards');
  if (el) {
    el.innerHTML = all.slice(0, 3).map(card).join('');
    bindSave(el);
  }
}
let dirQ = '',
  dirActive = 'All',
  dirBound = false;
function dirChoices() {
  const isResearch = location.pathname.endsWith('research.html');
  return isResearch
    ? ['All', 'Clinical', 'Lab Research', 'Remote', 'Fully Funded', 'Epidemiology']
    : [
        'All',
        'Conferences',
        'Volunteering',
        'Hospital Electives',
        'Scientific Research',
        'Courses & Workshops',
        'Scholarships & Grants',
        'Clinical',
        'Lab Research',
        'Fully Funded',
        'Remote',
        'Hybrid',
        'Paid',
        'Free',
      ];
}
function draw() {
  const target = $('#directoryCards');
  if (!target) return;
  const isResearch = location.pathname.endsWith('research.html');
  let list = all.filter((o) => {
    const v = L(o);
    const hay = [
      o.title,
      o.organization,
      o.location,
      o.category,
      ...o.tags,
      v.title,
      v.organization,
      v.location,
      v.category,
      ...v.tags,
    ]
      .join(' ')
      .toLowerCase();
    const cat = location.pathname.endsWith('conferences.html')
      ? 'Conferences'
      : location.pathname.endsWith('volunteering.html')
        ? 'Volunteering'
        : location.pathname.endsWith('electives.html')
          ? 'Hospital Electives'
          : location.pathname.endsWith('courses.html')
            ? 'Courses & Workshops'
            : location.pathname.endsWith('scholarships.html')
              ? 'Scholarships & Grants'
              : null;
    return (
      (!cat || o.category === cat) &&
      (!isResearch || o.category === 'Scientific Research') &&
      hay.includes(dirQ) &&
      (dirActive === 'All' ||
        o.category === dirActive ||
        o.tags.includes(dirActive) ||
        o.funding.toLowerCase().includes(dirActive.toLowerCase()) ||
        o.tags.some((tag) => tag.toLowerCase() === dirActive.toLowerCase()))
    );
  });
  const sort = $('#sortSelect')?.value;
  if (sort === 'closing') list.sort((a, b) => a.deadline.localeCompare(b.deadline));
  else list.sort((a, b) => b.date.localeCompare(a.date));
  target.innerHTML = list.map(card).join('');
  $('#directoryEmpty').hidden = !!list.length;
  bindSave(target);
}
function renderDirectory() {
  const target = $('#directoryCards');
  if (!target) return;
  const search = $('#directorySearch');
  const chips = $('#filterChips');
  if (!dirBound) {
    dirQ = (new URLSearchParams(location.search).get('q') || '').toLowerCase();
    if (search) search.value = dirQ;
  }
  if (chips)
    chips.innerHTML = dirChoices()
      .map(
        (x) =>
          `<button class="filter-chip ${x === dirActive ? 'active' : ''}" data-filter="${esc(x)}">${esc(t(x))}</button>`,
      )
      .join('');
  if (!dirBound) {
    dirBound = true;
    search?.addEventListener('input', () => {
      dirQ = search.value.toLowerCase();
      draw();
    });
    $('#sortSelect')?.addEventListener('change', draw);
    chips?.addEventListener('click', (e) => {
      const b = e.target.closest('[data-filter]');
      if (!b) return;
      dirActive = b.dataset.filter;
      $$('.filter-chip', chips).forEach((x) => x.classList.toggle('active', x === b));
      draw();
    });
  }
  draw();
}
let tabsBound = false;
function renderDetail() {
  const id = new URLSearchParams(location.search).get('id') || all[0]?.id;
  const o = all.find((x) => x.id === id);
  const header = $('#detailHeader');
  if (!header) return;
  if (!o) {
    header.innerHTML = `<h1>${esc(t('Opportunity not found'))}</h1><p><a href="opportunities.html">${esc(t('Return to directory'))}</a></p>`;
    return;
  }
  const v = L(o);
  document.title = v.title + ' | ASMS';
  header.innerHTML = `<span class="pill">${esc(v.category)}</span><h1>${esc(v.title)}</h1><p>${esc(v.organization)} · ${esc(v.location)}</p><div class="detail-facts"><span class="pill gray">${esc(t('Duration:'))} ${esc(v.duration)}</span><span class="pill">${esc(v.funding)}</span><span class="pill gold">${esc(t('Deadline:'))} ${esc(v.deadline)}</span></div><a class="btn btn-primary" href="${esc(o.official)}" target="_blank" rel="noopener">${esc(t('Apply on official website ↗'))}</a>`;
  $('#detailImage').src = 'assets/images/' + (o.image || 'students.webp');
  $('#detailImage').alt = v.title + ' — ' + t('opportunity visual');
  $('#tab-overview').innerHTML =
    `<h2>${esc(t('About the Opportunity'))}</h2><p>${esc(v.overview)}</p><p><strong>${esc(t('Organization:'))}</strong> ${esc(v.organization)}<br><strong>${esc(t('Location:'))}</strong> ${esc(v.location)}<br><strong>${esc(t('Duration:'))}</strong> ${esc(v.duration)}</p>`;
  $('#tab-requirements').innerHTML =
    '<h2>' +
    esc(t('Eligibility & Requirements')) +
    '</h2><ul class="checklist">' +
    v.requirements.map((x) => '<li>' + esc(x) + '</li>').join('') +
    '</ul>';
  $('#tab-benefits').innerHTML =
    '<h2>' +
    esc(t('What You May Gain')) +
    '</h2><ul class="checklist">' +
    v.benefits.map((x) => '<li>' + esc(x) + '</li>').join('') +
    '</ul>';
  $('#tab-apply').innerHTML =
    '<h2>' +
    esc(t('Application Guide')) +
    '</h2><ol class="checklist">' +
    v.steps.map((x) => '<li>' + esc(x) + '</li>').join('') +
    '</ol><p><a class="btn btn-primary" href="' +
    esc(o.official) +
    '" target="_blank" rel="noopener">' +
    esc(t('Open official application portal ↗')) +
    '</a></p><div class="notice">' +
    esc(
      t(
        'Check all details with the official provider before applying. Sample listings may not represent a live call.',
      ),
    ) +
    '</div>';
  const msg = encodeURIComponent(
    'Hello ASMS, I need support with this opportunity: ' +
      o.title +
      '. Could you help me understand the application requirements?',
  );
  $('#detailWhatsapp').href = WA + '?text=' + msg;
  if (!tabsBound) {
    tabsBound = true;
    $$('[data-tab]').forEach((b) =>
      b.addEventListener('click', () => {
        $$('[data-tab]').forEach((x) => x.classList.toggle('active', x === b));
        $$('.tab-content').forEach((x) => (x.hidden = x.id !== 'tab-' + b.dataset.tab));
      }),
    );
  }
}
function renderFaq() {
  const el = $('#faqAll') || $('#faqPreview');
  if (!el) return;
  const items = $('#faqAll') ? faqItems : faqItems.slice(0, 3);
  const lg = I18N.lang === 'ar' ? 'ar' : 'en';
  el.innerHTML = items
    .map(
      (x) =>
        `<div class="faq-item"><button class="faq-q" aria-expanded="false">${esc(x.q[lg])}<span>＋</span></button><div class="faq-a" hidden>${esc(x.a[lg])}</div></div>`,
    )
    .join('');
  $$('.faq-q', el).forEach((b) =>
    b.addEventListener('click', () => {
      const a = b.nextElementSibling;
      const open = a.hidden;
      a.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
      b.lastElementChild.textContent = open ? '−' : '＋';
    }),
  );
}

/* ---- Theme + Dropdowns ---- */
(function () {
  const STORAGE_KEY = 'asms_theme';
  const root = document.documentElement;
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'light' || saved === 'dark' ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function getPreferredTheme() {
    return getSavedTheme() || (mediaQuery.matches ? 'dark' : 'light');
  }

  function syncThemeButtons(theme) {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const val = btn.dataset.themeVal;
      if (val === 'light' || val === 'dark') {
        btn.setAttribute('aria-pressed', String(val === theme));
        btn.dataset.themeState = theme;
        return;
      }
      const isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.dataset.themeState = theme;
      const label = btn.querySelector('.theme-label');
      const icon = btn.querySelector('.theme-icon');
      if (label) label.textContent = isDark ? 'Light' : 'Dark';
      if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    });
  }

  function applyTheme(theme, persist = true) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {}
    }
    syncThemeButtons(theme);
  }

  window.ASMS_SYNC_THEME = () => syncThemeButtons(root.getAttribute('data-theme') || 'light');

  applyTheme(getPreferredTheme(), false);

  mediaQuery.addEventListener?.('change', (e) => {
    if (!getSavedTheme()) {
      applyTheme(e.matches ? 'dark' : 'light', false);
    }
  });

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-theme-toggle]');
    if (toggleBtn) {
      const val = toggleBtn.dataset.themeVal;
      if (val === 'light' || val === 'dark') {
        applyTheme(val, true);
        return;
      }
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
      return;
    }

    const trigger = e.target.closest('[data-dropdown-trigger], .dropdown-btn');
    if (trigger) {
      e.preventDefault();
      e.stopPropagation();
      const dropdown = trigger.closest('[data-dropdown], .dropdown');
      if (!dropdown) return;
      const isOpen = !dropdown.classList.contains('open');
      dropdown.classList.toggle('open', isOpen);
      dropdown.classList.toggle('is-open', isOpen);
      trigger.setAttribute('aria-expanded', String(isOpen));
      return;
    }

    if (!e.target.closest('[data-dropdown], .dropdown')) {
      document.querySelectorAll('[data-dropdown], .dropdown').forEach((dd) => {
        dd.classList.remove('open', 'is-open');
        dd.querySelector('[data-dropdown-trigger], .dropdown-btn')?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('[data-dropdown].open, [data-dropdown].is-open, .dropdown.open, .dropdown.is-open').forEach((dd) => {
      dd.classList.remove('open', 'is-open');
      dd.querySelector('[data-dropdown-trigger], .dropdown-btn')?.setAttribute('aria-expanded', 'false');
    });
  });
})();

window.ASMS_RERENDER = () => {
  renderFeatured();
  renderDirectory();
  renderDetail();
  renderFaq();
  window.ASMS_SYNC_THEME?.();
  const fm = $('#formMessage');
  if (fm && fm.textContent.trim())
    fm.textContent = t(
      'Your message is valid in this browser, but has not been sent. Please continue through WhatsApp or Telegram for a delivered inquiry.',
    );
};

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  window.ASMS_SYNC_THEME?.();
  $('#backtop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    if ($('#backtop')) $('#backtop').style.display = scrollY > 400 ? 'block' : 'none';
  });
  renderFeatured();
  renderDirectory();
  renderDetail();
  renderFaq();
  $('#supportForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    $('#formMessage').textContent = t(
      'Your message is valid in this browser, but has not been sent. Please continue through WhatsApp or Telegram for a delivered inquiry.',
    );
  });
});
