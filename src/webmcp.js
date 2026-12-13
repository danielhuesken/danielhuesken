/**
 * WebMCP (Web Model Context Protocol) for me.danielhuesken.de
 */

const PROFILE_DATA = {
  person: {
    name: 'Daniel Hüsken',
    alternateName: 'Daniel Huesken',
    canonicalUri: 'https://me.danielhuesken.de/#person',
    location: 'Konrad-Adenauer-Ring 104, 48429 Rheine, Deutschland',
    employer: {
      name: 'TrendEye GmbH',
      role: 'IT-Administrator & Entwickler (MLOps)',
      url: 'https://trendeye.de',
      since: '2026-09-01',
    },
    previousEmployer: {
      name: 'Syde GmbH (vormals Inpsyde)',
      period: '2012-12 bis 2026-08',
      roles: [
        'Programmierung & Support',
        'Entwickler im Produktteam',
        'Leitung Produktteam (12 Mitarbeitende, >4 Jahre, Umsatz- & Personalverantwortung)',
        'Team Lead Product Owner e-commerce solutions',
        'WordPress Engineer (Squad Products)',
      ],
      highlights: [
        'WooCommerce-Zahlungs-Plugins für namhafte Unternehmen',
        'MultilingualPress (MLP) & BackWPup',
        'Internationales Enterprise-B2B-Umfeld (Remote)',
      ],
    },
    careerHistory: [
      { period: '2026-09 bis heute', company: 'TrendEye GmbH', role: 'IT-Administrator & Entwickler (MLOps)' },
      { period: '2012-12 bis 2026-08', company: 'Syde GmbH (vormals Inpsyde)', role: 'WordPress Engineer / Team Lead Product Owner / Produktteam-Leitung (12 MA)' },
      { period: '2007-04 bis 2012-11', company: 'Hövermann IT-Gruppe / SoftChip EDV-Systeme GmbH', role: 'IT-Systemtechniker & Support (SAP Business One, Handwerkersoftware, AGFEO)' },
      { period: '2005-01 bis 2005-06', company: 'ATRIOS GmbH', role: 'IT-Systemtechniker & PHP-Entwicklung' },
      { period: '1999-11 bis 2004-06', company: 'TACOS GmbH', role: 'Service-Techniker & Anwendungsberater (CAD unter Windows/UNIX, Netzwerk & Mailserver)' },
      { period: '1999-07 bis 1999-10', company: 'BOG Informationstechnologie & Services GmbH', role: 'Kundendiensttechniker (SNI-Systemlösungen)' },
      { period: '1998-10 bis 1999-06', company: 'Computer Corner Rheine', role: 'Techniker für Computer- & Netzwerksysteme (Windows NT, Novell NetWare)' },
      { period: '1994-08 bis 1998-05', company: 'Ratiodata EDV-Services GmbH', role: 'Ausbildung Kommunikationselektroniker (IHK zu Münster) & Systemtechnik' },
    ],
    openSource: {
      project: 'BackWPup',
      description: 'Erfinder und ursprünglicher Entwickler des WordPress-Backup-Plugins im Jahr 2009 (später verkauft, heute bei WP Media)',
    },
    volunteering: [
      {
        name: 'Freiwillige Feuerwehr Rheine',
        role: 'Aktiver Feuerwehrmann (Unterbrandmeister)',
        url: 'https://feuerwehr-rheine.de/',
      },
      {
        name: 'WordPress Meetup Münster / Osnabrück',
        role: 'Mitgründer & Mitorganisator',
        url: 'https://wpmeetup-msos.de/',
      },
    ],
    skills: {
      aiAndMlops: [
        'Agentic AI',
        'Model Context Protocol (MCP)',
        'MLOps & KI-Kontrolle',
        'EU AI Act (Art. 4)',
        'KI-Strategie (IHK)',
        'Python Data Science & ML',
        'Prompt- & RAG-Systeme',
        'Automatisierung (n8n, APIs)',
      ],
      webAndDevelopment: [
        'PHP (ZCE)',
        'JavaScript / TypeScript',
        'Python',
        'Rust, C/C++ & C#',
        'Node.js',
        'WordPress & WooCommerce (inkl. Payment-Plugins, MultilingualPress & Gutenberg Blocks)',
        'BigCommerce',
        'Teamleitung & Product Ownership (e-Commerce)',
        'React, Next.js & Vue.js',
        'React Native, Web Components & Electron',
        'REST-APIs',
        'Vite & Tailwind CSS',
        'Git & CI/CD',
      ],
      itSecurityAndPrivacy: [
        'Linux (LPIC-1), UNIX & Windows Server (MCSA)',
        'Docker & Kubernetes',
        'Proxmox VE',
        'PostgreSQL HA & MySQL',
        'Prometheus & Grafana',
        'SAP Business One (SAP B1)',
        'Google Workspace & Apps Script',
        'Netzwerk- & TK-Technik',
        'IT- & Web-Security',
        'IT-Forensik',
        'Backup-Architekturen',
        'DSGVO & Datenschutz',
      ],
      insuranceAndFireService: [
        'Versicherungsvermittlung (§ 34d GewO)',
        'ETF-Altersvorsorge & Nettopolicen',
        'Einkommens- & Gewerbeschutz',
        'Feuerwehr (Unterbrandmeister)',
        'Truppführer & Atemschutz',
        'CBRN-/ABC-Erkundung',
      ],
    },
    credentials: [
      'Zertifizierter KI-Manager (IHK zu Dortmund, 2025)',
      'KI-Kompetenz nach Art. 4 EU AI Act (VEMA, 2026)',
      '3. Platz – DevFest Münster 2026 | Agentic AI Hackathon (GDG / MLH)',
      'Versicherungsfachmann (IHK) & Erlaubnis nach § 34d Abs. 1 GewO (Reg.-Nr. D-H7HK-66MTP-42)',
      'Advanced Professional WordPress Developer',
      'Zend Certified Engineer (ZCE – PHP)',
      'BigCommerce BigDev Certification',
      'TryHackMe Pre Security (SEC0, 2026)',
      'EU-DSGVO & Datenschutz-Schulung (IITR)',
      'MCSA (Windows Server 2003) & MCP',
      'Kommunikationselektroniker (IHK)',
      'Feuerwehr (Unterbrandmeister), Leistungsabzeichen in Gold & CBRN-/ABC-Erkundung',
      'Kontinuierliche Fachweiterbildungen (u. a. Udemy, 2025–2026): MCP, React/Next.js/Vue.js, Rust/C++/C#, Docker/Kubernetes/Proxmox, PostgreSQL HA, Prometheus/Grafana, LPIC-1 Linux, IT-Forensik',
    ],
  },
  businessAreas: [
    {
      name: 'TrendEye GmbH (Hauptberuf)',
      type: 'Festanstellung',
      url: 'https://trendeye.de',
      summary: 'Interner IT-Administrator & Entwickler (MLOps) für IT-Infrastruktur und KI-Kontrolle.',
    },
    {
      name: 'Daniel Hüsken - Digital Engineering',
      type: 'Geschäftsbereich (Einzelunternehmen)',
      url: 'https://huesken.it/',
      email: 'info@huesken.it',
      summary: 'Webentwicklung (WordPress/WooCommerce, PHP), KI-Beratung (IHK) und IT-Infrastruktur.',
    },
    {
      name: 'Versicherungsmakler Daniel Hüsken',
      type: 'Geschäftsbereich (Einzelunternehmen, § 34d Abs. 1 GewO, Reg.-Nr. D-H7HK-66MTP-42)',
      url: 'https://makler-huesken.de/',
      email: 'info@makler-huesken.de',
      summary: 'Freier Versicherungsmakler für ETF-Altersvorsorge, Einkommensschutz, Gesundheit und Gewerbe.',
    },
    {
      name: 'Daniel Hüsken Blog',
      type: 'Persönliche Website',
      url: 'https://danielhuesken.de/',
      email: 'danielhuesken@gmail.com',
      summary: 'Artikel zu IT, KI, WordPress, Vorsorge und Feuerwehr.',
    },
  ],
  contact: {
    phone: '+4959718631521',
    whatsapp: 'https://wa.me/4959718631521',
    signal: 'https://signal.me/#p/danielhuesken.112',
    bookingUrl: 'https://calendar.app.google/dGmAdvLSdPtE5fFo7',
    emails: {
      personal: 'danielhuesken@gmail.com',
      personalAlternate: 'mail@danielhuesken.de',
      digitalEngineering: 'info@huesken.it',
      insuranceBroker: 'info@makler-huesken.de',
    },
    vcard: 'https://me.danielhuesken.de/vcard/daniel-huesken.vcf',
  },
  socialProfiles: {
    github: 'https://github.com/danielhuesken',
    linkedinPersonal: 'https://www.linkedin.com/in/danielhuesken',
    linkedinCompany: 'https://www.linkedin.com/company/danielhuesken/',
    linkedinDigitalEngineering: 'https://www.linkedin.com/showcase/139224019/',
    linkedinInsuranceBroker: 'https://www.linkedin.com/showcase/139224018',
    wordpress: 'https://profiles.wordpress.org/danielhuesken/',
    mastodon: 'https://troet.cafe/@danielhuesken',
    bluesky: 'https://bsky.app/profile/danielhuesken.de',
    instagram: 'https://www.instagram.com/danielhuesken/',
    youtube: 'https://www.youtube.com/@DanielHuesken',
    provenExpertInsuranceBroker: 'https://www.provenexpert.com/daniel-huesken/',
    googleBusinessInsuranceBroker: 'https://maps.google.com/?cid=8648626276115609180',
  },
};

export function initWebMCP() {
  if (typeof window === 'undefined') return;

  const toResult = (data) => ({
    content: [{ type: 'text', text: JSON.stringify(data) }],
    structuredContent: data,
  });

  const tools = [
    {
      name: 'get_person_profile',
      description: 'Gibt das zentrale Personen- und Entitätsprofil von Daniel Hüsken inklusive Arbeitgeber und Ehrenamt zurück.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => toResult(PROFILE_DATA.person),
    },
    {
      name: 'get_business_areas',
      description: 'Listet alle beruflichen Tätigkeitsfelder und organisatorisch getrennten Geschäftsbereiche von Daniel Hüsken auf.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => toResult({ areas: PROFILE_DATA.businessAreas }),
    },
    {
      name: 'get_contact_info',
      description: 'Liefert die aktuellen Kontaktwege (Telefon, WhatsApp, Signal, Kalender, bereichsspezifische E-Mails, vCard).',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => toResult(PROFILE_DATA.contact),
    },
    {
      name: 'get_social_profiles',
      description: 'Liefert alle verifizierten Social-Media- und Fachprofile von Daniel Hüsken.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => toResult(PROFILE_DATA.socialProfiles),
    },
    {
      name: 'toggle_theme',
      description: 'Wechselt das Farbschema der Seite zwischen light und dark.',
      inputSchema: {
        type: 'object',
        properties: {
          mode: { type: 'string', enum: ['light', 'dark', 'toggle'] },
        },
      },
      execute: async (args = {}) => {
        const mode = args.mode || 'toggle';
        const isDark = document.documentElement.classList.contains('dark');
        const next = mode === 'toggle' ? (isDark ? 'light' : 'dark') : mode;
        document.documentElement.classList.toggle('dark', next === 'dark');
        document.documentElement.classList.toggle('light', next === 'light');
        try {
          localStorage.setItem('color-theme', next);
        } catch (e) {}
        return toResult({ activeTheme: next });
      },
    },
  ];

  const target =
    (typeof document !== 'undefined' && document.modelContext) ||
    (typeof navigator !== 'undefined' && navigator.modelContext) ||
    null;

  if (target && typeof target.registerTool === 'function') {
    tools.forEach((tool) => {
      try {
        target.registerTool(tool, tool.execute);
      } catch (e) {}
    });
  }

  window.__WEBMCP__ = {
    version: '1.0.0',
    tools: tools.map(({ execute, ...rest }) => rest),
    executeTool: (name, params) => {
      const found = tools.find((t) => t.name === name);
      if (!found) throw new Error(`Tool ${name} not found`);
      return found.execute(params);
    },
  };
}
