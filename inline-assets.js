import fs from 'node:fs/promises';
import path from 'node:path';
import { globSync } from 'glob';

const distDir = 'dist';
const assetsDir = path.join(distDir, 'assets');

async function inlineAssets() {
  const cssFiles = globSync(path.join(assetsDir, '*.css'));
  let cssContent = '';
  if (cssFiles.length > 0) {
    cssContent = await fs.readFile(cssFiles[0], 'utf-8');
    cssContent = cssContent.replace(/\/\*!.*?\*\//gs, '');
  }

  const styleTag = `<style>${cssContent}</style>`;
  const linkPattern = /<link rel="stylesheet" [^>]*?href="[^"]*?\/assets\/[^"]*?\.css"[^>]*?>/g;

  const jsFiles = globSync(path.join(assetsDir, '*.js'));
  let jsContent = '';
  if (jsFiles.length > 0) {
    jsContent = await fs.readFile(jsFiles[0], 'utf-8');
  }

  const scriptTag = `<script type="module">${jsContent}</script>`;
  const scriptPattern = /<script type="module" [^>]*?src="[^"]*?\/assets\/[^"]*?\.js"[^>]*?>\s*<\/script>/g;

  const htmlFiles = globSync(path.join(distDir, '**/*.html'));

  for (const htmlFile of htmlFiles) {
    let content = await fs.readFile(htmlFile, 'utf-8');

    if (cssContent) {
      content = content.replace(linkPattern, styleTag);
    }

    if (jsContent) {
      content = content.replace(scriptPattern, scriptTag);
    }

    content = content
      .split(/\r?\n/)
      .filter((line) => line.trim() !== '')
      .join('\n') + '\n';

    await fs.writeFile(htmlFile, content, 'utf-8');
    console.log(`Inlined assets in: ${htmlFile}`);
  }

  await fs.rm(assetsDir, { recursive: true, force: true });
  console.log('Asset Inlining (CSS & JS) complete. Cleaned up dist/assets.');
}

inlineAssets().catch((err) => {
  console.error(err);
  process.exit(1);
});
