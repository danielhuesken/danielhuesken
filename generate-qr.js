import fs from 'node:fs/promises';
import path from 'node:path';
import QRCode from 'qrcode';

const outDir = path.resolve('public', 'images', 'qr');
const logoPath = path.resolve('public', 'images', 'dh-logo.svg');

function extractLogoInnerSvg(rawSvg) {
  const match = rawSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  if (!match) {
    throw new Error('Could not parse dh-logo.svg');
  }
  return match[1]
    .replace(/\bid="color-1"/g, 'id="qr-dh-c1"')
    .replace(/\bid="color-2"/g, 'id="qr-dh-c2"')
    .replace(/\bid="color-3"/g, 'id="qr-dh-c3"')
    .replace(/url\(#color-1\)/g, 'url(#qr-dh-c1)')
    .replace(/url\(#color-2\)/g, 'url(#qr-dh-c2)')
    .replace(/url\(#color-3\)/g, 'url(#qr-dh-c3)')
    .trim();
}

function embedLogoInQrSvg(qrSvg, logoInnerSvg) {
  const vbMatch = qrSvg.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
  if (!vbMatch) {
    throw new Error('Could not determine viewBox of generated QR SVG');
  }

  const V = Number(vbMatch[1]);
  const M = V - 4; // margin: 2 on each side
  const logoW = +(M * 0.24).toFixed(3);
  const logoH = +(logoW * (145 / 275)).toFixed(3);
  const pad = +(M * 0.03).toFixed(3);
  const badgeW = +(logoW + 2 * pad).toFixed(3);
  const badgeH = +(logoH + 2 * pad).toFixed(3);
  const badgeX = +((V - badgeW) / 2).toFixed(3);
  const badgeY = +((V - badgeH) / 2).toFixed(3);
  const rx = +(badgeH * 0.22).toFixed(3);
  const logoX = +((V - logoW) / 2).toFixed(3);
  const logoY = +((V - logoH) / 2).toFixed(3);

  const overlay = `<g shape-rendering="geometricPrecision"><rect x="${badgeX}" y="${badgeY}" width="${badgeW}" height="${badgeH}" rx="${rx}" fill="#ffffff"/><svg x="${logoX}" y="${logoY}" width="${logoW}" height="${logoH}" viewBox="0 0 275 145">${logoInnerSvg}</svg></g>`;
  return qrSvg.replace(/<\/svg>\s*$/, `${overlay}</svg>`);
}

const vcardPayload = [
  'BEGIN:VCARD',
  'VERSION:3.0',
  'FN:Daniel Hüsken',
  'N:Hüsken;Daniel;;;',
  'TITLE:IT-Administrator & Entwickler · Digital Engineer · Versicherungsmakler',
  'TEL;TYPE=WORK,VOICE:+4959718631521',
  'EMAIL;TYPE=HOME,INTERNET:danielhuesken@gmail.com',
  'EMAIL;TYPE=HOME,INTERNET:mail@danielhuesken.de',
  'EMAIL;TYPE=WORK,INTERNET:info@huesken.it',
  'EMAIL;TYPE=WORK,INTERNET:info@makler-huesken.de',
  'ADR;TYPE=WORK:;;Konrad-Adenauer-Ring 104;Rheine;;48429;Germany',
  'URL;TYPE=HOME:https://me.danielhuesken.de',
  'URL;TYPE=HOME:https://danielhuesken.de',
  'URL;TYPE=WORK:https://huesken.it',
  'URL;TYPE=WORK:https://makler-huesken.de',
  'END:VCARD',
].join('\n');

const targets = [
  { file: 'qr-vcard.svg', data: vcardPayload },
  { file: 'qr-whatsapp.svg', data: 'https://wa.me/4959718631521' },
  { file: 'qr-signal.svg', data: 'https://signal.me/#p/danielhuesken.112' },
  { file: 'qr-calendar.svg', data: 'https://calendar.app.google/dGmAdvLSdPtE5fFo7' },
  { file: 'qr-url.svg', data: 'https://me.danielhuesken.de/' },
];

async function run() {
  await fs.mkdir(outDir, { recursive: true });
  const rawLogoSvg = await fs.readFile(logoPath, 'utf-8');
  const logoInnerSvg = extractLogoInnerSvg(rawLogoSvg);

  for (const { file, data } of targets) {
    const rawQrSvg = await QRCode.toString(data, {
      type: 'svg',
      errorCorrectionLevel: 'H',
      margin: 2,
      color: {
        dark: '#09090b',
        light: '#ffffff',
      },
    });
    const svg = embedLogoInQrSvg(rawQrSvg, logoInnerSvg);
    await fs.writeFile(path.join(outDir, file), svg, 'utf-8');
    console.log(`Generated ${file}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
