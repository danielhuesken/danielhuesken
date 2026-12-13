# Repository Rules & Project Context (`danielhuesken` / `me.danielhuesken.de`)

> **WICHTIG – Öffentliches GitHub-Repository:** Dieses Repository ist öffentlich einsehbar. Niemals API-Tokens, Auth-Tokens, SSH-Schlüssel/Zugangsdaten, interne Server-Pfade, Geburtsdaten, frühere Wohnadressen, private Prüf-/Kandidatennummern oder die private Mobilfunknummer in Dateien oder Commits aufnehmen.

## 1. Doppelrolle des Repositories
- **`README.md`:** Öffentliches GitHub-Profil (`https://github.com/danielhuesken`), zweisprachig (EN + DE). Verweist prominent auf `https://me.danielhuesken.de/`.
- **Webseite (`index.html`, `404.html`):** Zentrales Personen- & KI-Profil (**Grounding Page v1.6**) unter `https://me.danielhuesken.de/` (ausschließlich Deutsch `/`).

## 2. Entitäts-, Unternehmens- & Profilregeln
- **Kanonische Personen-URI:** `https://me.danielhuesken.de/#person` (Schema.org `Person`, `ProfilePage`, `FAQPage`, `WebSite`; verknüpft via `og:type="profile"`, `profile:*`, `og:see_also`, `<link rel="me">` und bidirektionales `sameAs` mit `danielhuesken.de`, `huesken.it` und `makler-huesken.de`).
- **Hauptberuf & Werdegang:** Seit `09/2026` interner IT-Administrator & Entwickler (Schwerpunkt MLOps) bei der `TrendEye GmbH` (`https://trendeye.de/`). Vorherige Stationen: `12/2012–08/2026` `Syde GmbH` (vormals Inpsyde; u. a. über 4 Jahre Leitung eines 12-köpfigen Produktteams mit Umsatz-/Personalverantwortung, Team Lead Product Owner e-commerce solutions für WooCommerce-Zahlungs-Plugins & MultilingualPress sowie WordPress Engineer), `04/2007–11/2012` Hövermann IT-Gruppe / SoftChip (SAP B1 & Systemtechnik), `01/2005–06/2005` ATRIOS GmbH (Systemtechnik & PHP), `11/1999–06/2004` TACOS GmbH (CAD Windows/UNIX & Netzwerk), `10/1998–10/1999` Computer Corner Rheine & BOG (SNI/NetWare/NT), `08/1994–05/1998` Ratiodata EDV-Services GmbH (Ausbildung Kommunikationselektroniker IHK zu Münster & Systemtechnik).
- **Rechtsform & Geschäftsbereiche:** **Ein** Einzelunternehmen mit zwei organisatorisch getrennten Geschäftsbereichen (niemals als zwei getrennte Gewerbe darstellen):
  - **Digital Engineering** (`https://huesken.it/`, Slogan: `Web. AI. Engineering.`, E-Mail: `info@huesken.it`)
  - **Versicherungsmakler** (`https://makler-huesken.de/`, Slogan: `Neutral. Digital. Persönlich.`, Erlaubnis nach § 34d Abs. 1 GewO, Reg.-Nr. `D-H7HK-66MTP-42`, E-Mail: `info@makler-huesken.de`). Immer **freier Versicherungsmakler** schreiben (nie „unabhängiger Versicherungsmakler“).
- **Persönlicher Blog:** `https://danielhuesken.de/` (Slogan: `Digital Engineer. Versicherungsmakler. Feuerwehrmann.`, Kontakt: `danielhuesken@gmail.com`).
- **Open Source (BackWPup):** 2009 von Daniel Hüsken erfunden und ursprünglich entwickelt, später verkauft, heute bei WP Media (nicht mehr als eigenes aktives Produkt darstellen).
- **Ehrenamt:** Aktiver Feuerwehrmann in der Freiwilligen Feuerwehr Rheine (`https://feuerwehr-rheine.de/`, Dienstgrad **Unterbrandmeister**, über 25 Jahre Dienst, Truppführer, Atemschutz, CBRN-/ABC-Erkundung & Strahlenschutz, Leistungsabzeichen Gold) sowie **Mitgründer und Mitorganisator** des WordPress Meetups Münster / Osnabrück (`https://wpmeetup-msos.de/`).
- **Verifizierte Profile:** Alle Links in `#profile` tragen `rel="me noopener noreferrer"`. **ProvenExpert** (`https://www.provenexpert.com/daniel-huesken/`) und das **Google Unternehmensprofil** (`https://maps.google.com/?cid=8648626276115609180`) gehören ausdrücklich zum Geschäftsbereich **Versicherungsmakler**.

## 3. Kontakt- & Rechtshinweis-Regeln
- **Öffentliche Kontaktdaten:**
  - Geschäftsadresse: `Konrad-Adenauer-Ring 104, 48429 Rheine`
  - Telefon / WhatsApp: `+49 5971 8631521` (`05971 8631521`, `https://wa.me/4959718631521`)
  - Signal: `https://signal.me/#p/danielhuesken.112`
  - Terminbuchung: `https://calendar.app.google/dGmAdvLSdPtE5fFo7`
  - E-Mails: `danielhuesken@gmail.com` (Persönlich & Blog), `info@huesken.it` (Digital Engineering), `info@makler-huesken.de` (Versicherungsmakler). `danielhuesken@gmail.com` ist die öffentliche Hauptadresse (Google Chat, Meet usw.; ab 2027 kein Versand mehr über die Domainadresse aus Gmail heraus). Die Domainadresse `mail@danielhuesken.de` besteht weiter und bleibt die Git-Autorenadresse für Commits (nicht ändern) und soll weiterhin auffindbar sein: als Zweitadresse („auch: …“) neben der Gmail-Adresse in `index.html` (sichtbar, FAQ + JSON-LD `email`), `public/llms.txt`, `src/webmcp.js` (`personalAlternate`) und der vCard führen; Gmail bleibt immer zuerst genannt. Private Mobilfunknummern niemals verwenden.
- **Impressum & Datenschutz:** Keine eigenen Impressums- oder Datenschutzseiten unter `me.danielhuesken.de` anlegen; im Footer immer direkt auf die jeweiligen Zielbereiche (`danielhuesken.de`, `huesken.it`, `makler-huesken.de`) verlinken.
- **Relevante Daten konsistent halten:** Änderungen an Profil-, Kenntnis-, Zertifizierungs- oder Kontaktdaten immer synchron in `index.html` (sichtbar + JSON-LD), `public/llms.txt`, `src/webmcp.js` und ggf. `generate-qr.js` / `public/vcard/daniel-huesken.vcf` sowie `README.md` pflegen.
- **vCard-QR-Code kompakt halten:** Der QR-Code (`generate-qr.js`) enthält nur die Profilseite `https://me.danielhuesken.de` als URL (`TYPE=HOME`); Blog- und Firmen-URLs stehen ausschließlich in der vCard-Datei, da viele Scanner-Apps nur die erste URL übernehmen und zusätzliche URLs den Code unnötig verdichten. E-Mails: Gmail und `mail@danielhuesken.de` als `HOME`, `info@huesken.it` und `info@makler-huesken.de` als `WORK`.

## 4. Build, QR-Codes, Deployment & Server-Konfiguration
- **Build-Pipeline (`npm run build`):**
  1. `node generate-qr.js` erzeugt 5 lokale SVG-QR-Codes (`public/images/qr/qr-{vcard,whatsapp,signal,calendar,url}.svg`) mit `errorCorrectionLevel: 'H'` und eingebettetem Inline-Vektor-Logo (`public/images/dh-logo.svg`) plus `shape-rendering="geometricPrecision"`. Keine externen `<image href="...">`-Referenzen in den QR-SVGs verwenden (werden von Browsern in `<img>` blockiert).
  2. `vite build` (Tailwind CSS v4 via `@tailwindcss/vite`, Eingang `index.html` und `404.html`).
  3. `node inline-assets.js` bettet das kompilierte CSS und JS direkt in `dist/index.html` und `dist/404.html` ein und löscht anschließend `dist/assets/`.
- **Deployment (`.github/workflows/deploy.yml`):** GitHub Actions baut auf `main` und synchronisiert `dist/` per SSH-Deploy (`easingthemes/ssh-deploy`) über Repository-Secrets (`SSH_PRIVATE_KEY`, `REMOTE_HOST`, `REMOTE_USER`, `REMOTE_TARGET`).
- **Apache (`public/.htaccess`):** Erzwingt HTTPS, leitet `/.well-known/webfinger`, `host-meta`, `nodeinfo`, `/mastodon` und `/@danielhuesken` per `302` auf `troet.cafe/@danielhuesken` weiter, aktiviert `mod_deflate`, Security-Header und Cache-Control.
- **Analytics:** Cookieloses Matomo auf `//stats.huesken.it/` mit Site-ID `2` (`main.js`).

## 5. Design, Schreibstil, Accessibility & Performance
- **Designsystem (Editorial-Minimal):** Slate-Navy-Palette (`--color-blue-600: #23538a`, `--color-blue-400: #6896ca` in `style.css`), ruhige Oberflächen (`bg-white`, `bg-zinc-50/70`, `dark:bg-zinc-950`, `dark:bg-zinc-900/60`), 1px-Borders, `rounded-2xl` für Karten/Hero-Bild und `rounded-xl` für Buttons. Header, Hero (`background.webp`), echtes Porträt (`Daniel-Huesken.webp`) und `dh-Logo` bleiben optisch konsistent zu `makler-huesken.de`. Werdegang und Kenntnisse werden ausschließlich im `#ki-profil` (sowie JSON-LD, `public/llms.txt` und `src/webmcp.js`) geführt, nicht als separate Sektion auf der Hauptseite.
- **Verlinkung & Textstil:** Themenbereiche direkt verlinken (ohne nachgestellte Klammer-URLs im Fließtext), Kontaktboxen ohne „QR“ betiteln (QR-Vorschau selbst bleibt anklickbar), keine KI-Floskeln (`maßgeschneidert`, `nahtlos`, `ganzheitlich`, `Darüber hinaus`, `Fazit`, `nicht nur ... sondern`), keine Ausrufezeichen im Fließtext.
- **Accessibility & Performance:** WCAG 2.2 AA (vollständiges WAI-ARIA Tabs-Pattern für die QR-Auswahl inkl. Pfeiltasten/`Home`/`End`, `prefers-reduced-motion`, `aria-live="polite"`, durchgängige `focus-visible`-Ringe, Tap-Targets `>= 24×24 px`) sowie exakte Bildmaße (`Daniel-Huesken.webp` `400×267`, `1x`-Preload-Abgleich, `loading="lazy" decoding="async"` below the fold).
