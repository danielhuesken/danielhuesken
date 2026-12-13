import { initWebMCP } from './src/webmcp.js';

initWebMCP();

// Cookieless Matomo Analytics (Site ID 2)
const _paq = (window._paq = window._paq || []);
try {
  if (localStorage.getItem('matomo-user-opt-out') === 'true') {
    _paq.push(['optUserOut']);
  }
} catch (e) {}
_paq.push(['disableCookies']);
_paq.push(['disableBrowserFeatureDetection']);
_paq.push(['trackPageView']);
_paq.push(['enableLinkTracking']);
(function () {
  const u = '//stats.huesken.it/';
  _paq.push(['setTrackerUrl', u + 'matomo.php']);
  _paq.push(['setSiteId', '2']);
  const d = document;
  const g = d.createElement('script');
  const s = d.getElementsByTagName('script')[0];
  g.async = true;
  g.src = u + 'matomo.js';
  s.parentNode.insertBefore(g, s);
})();

// Dark / Light mode toggle
const themeToggle = document.getElementById('theme-toggle');
function syncThemeToggleLabel() {
  if (!themeToggle) return;
  const isDark = document.documentElement.classList.contains('dark');
  themeToggle.setAttribute(
    'aria-label',
    isDark ? 'Zu hellem Farbschema wechseln' : 'Zu dunklem Farbschema wechseln',
  );
}
syncThemeToggleLabel();

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.contains('dark');
    const next = isDark ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    document.documentElement.classList.toggle('light', next === 'light');
    try {
      localStorage.setItem('color-theme', next);
    } catch (e) {}
    syncThemeToggleLabel();
    _paq.push(['trackEvent', 'UI', 'theme_toggle', next]);
  });
}

// Mobile navigation toggle
const toggleMenuBtn = document.getElementById('toggle-menu');
const mobileNav = document.getElementById('mobile-nav');
if (toggleMenuBtn && mobileNav) {
  const closeMobileNav = (restoreFocus = false) => {
    toggleMenuBtn.setAttribute('aria-expanded', 'false');
    toggleMenuBtn.setAttribute('aria-label', 'Menü öffnen');
    mobileNav.classList.add('hidden');
    if (restoreFocus) toggleMenuBtn.focus();
  };

  toggleMenuBtn.addEventListener('click', () => {
    const expanded = toggleMenuBtn.getAttribute('aria-expanded') === 'true';
    const nextExpanded = !expanded;
    toggleMenuBtn.setAttribute('aria-expanded', String(nextExpanded));
    toggleMenuBtn.setAttribute('aria-label', nextExpanded ? 'Menü schließen' : 'Menü öffnen');
    mobileNav.classList.toggle('hidden');
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMobileNav(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggleMenuBtn.getAttribute('aria-expanded') === 'true') {
      closeMobileNav(true);
    }
  });
}

// Copy profile URL button
const copyBtn = document.getElementById('copy-profile-url');
const copyLabel = document.getElementById('copy-profile-label');
if (copyBtn && copyLabel) {
  copyBtn.addEventListener('click', async () => {
    const url = 'https://me.danielhuesken.de/';
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Daniel Hüsken - Zentrales Profil',
          url,
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      copyLabel.textContent = 'Kopiert';
      setTimeout(() => {
        copyLabel.textContent = 'URL teilen';
      }, 2000);
    } catch (e) {
      // ignore cancelled share/clipboard
    }
  });
}

// Interactive QR code switcher
const QR_MAP = {
  vcard: {
    src: '/images/qr/qr-vcard.svg',
    alt: 'QR-Code für Kontakt-Visitenkarte von Daniel Hüsken',
    caption: 'Kontaktdaten direkt ins Adressbuch übernehmen (vCard).',
    href: '/vcard/daniel-huesken.vcf',
    download: 'Daniel-Huesken.vcf',
    external: false,
    title: 'Visitenkarte (.vcf) herunterladen',
  },
  whatsapp: {
    src: '/images/qr/qr-whatsapp.svg',
    alt: 'QR-Code für WhatsApp-Chat mit Daniel Hüsken',
    caption: 'Direkt einen WhatsApp-Chat starten (+49 5971 8631521).',
    href: 'https://wa.me/4959718631521',
    download: null,
    external: true,
    title: 'WhatsApp-Chat öffnen',
  },
  signal: {
    src: '/images/qr/qr-signal.svg',
    alt: 'QR-Code für Signal-Kontakt mit Daniel Hüsken',
    caption: 'Direkt über Signal schreiben (@danielhuesken.112).',
    href: 'https://signal.me/#p/danielhuesken.112',
    download: null,
    external: true,
    title: 'Signal-Kontakt öffnen',
  },
  calendar: {
    src: '/images/qr/qr-calendar.svg',
    alt: 'QR-Code für Online-Terminbuchung bei Daniel Hüsken',
    caption: 'Unverbindlichen Gesprächstermin im Kalender auswählen.',
    href: 'https://calendar.app.google/dGmAdvLSdPtE5fFo7',
    download: null,
    external: true,
    title: 'Online-Terminbuchung öffnen',
  },
  url: {
    src: '/images/qr/qr-url.svg',
    alt: 'QR-Code für https://me.danielhuesken.de/',
    caption: 'Diese Profilseite (me.danielhuesken.de) öffnen oder teilen.',
    href: 'https://me.danielhuesken.de/',
    download: null,
    external: false,
    title: 'Profil-URL öffnen',
  },
};

const qrTabs = Array.from(document.querySelectorAll('.qr-tab'));
const qrPanel = document.getElementById('qr-tabpanel');
const qrLink = document.getElementById('qr-preview-link');
const qrImg = document.getElementById('qr-preview-img');
const qrCaption = document.getElementById('qr-preview-caption');

function activateQrTab(tab, moveFocus = false) {
  const key = tab.getAttribute('data-qr-tab');
  const entry = QR_MAP[key];
  if (!entry) return;

  qrTabs.forEach((btn) => {
    const active = btn === tab;
    btn.setAttribute('aria-selected', String(active));
    btn.setAttribute('tabindex', active ? '0' : '-1');
    btn.classList.toggle('bg-blue-600', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('border-blue-600', active);
    btn.classList.toggle('bg-zinc-100', !active);
    btn.classList.toggle('dark:bg-zinc-900', !active);
    btn.classList.toggle('text-zinc-700', !active);
    btn.classList.toggle('dark:text-zinc-200', !active);
    btn.classList.toggle('border-zinc-200/80', !active);
    btn.classList.toggle('dark:border-zinc-800', !active);
  });

  if (qrPanel && tab.id) {
    qrPanel.setAttribute('aria-labelledby', tab.id);
  }

  if (qrLink) {
    qrLink.href = entry.href;
    qrLink.title = entry.title;
    if (entry.download) {
      qrLink.setAttribute('download', entry.download);
    } else {
      qrLink.removeAttribute('download');
    }
    if (entry.external) {
      qrLink.setAttribute('target', '_blank');
      qrLink.setAttribute('rel', 'noopener noreferrer');
    } else {
      qrLink.removeAttribute('target');
      qrLink.removeAttribute('rel');
    }
  }

  qrImg.src = entry.src;
  qrImg.alt = entry.alt;
  qrCaption.textContent = entry.caption;
  if (moveFocus) tab.focus();
  _paq.push(['trackEvent', 'QR', 'switch', key]);
}

if (qrTabs.length && qrImg && qrCaption) {
  qrTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateQrTab(tab, false));

    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % qrTabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + qrTabs.length) % qrTabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = qrTabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        activateQrTab(qrTabs[nextIndex], true);
      }
    });
  });
}
