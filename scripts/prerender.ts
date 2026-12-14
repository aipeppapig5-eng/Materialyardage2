import fs from 'fs';
import path from 'path';
import { getAllPrerenderRoutes, injectPrerenderIntoHtml } from '../src/utils/prerenderRoute';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('Missing dist/index.html. Run "vite build" before prerendering.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
const routes = getAllPrerenderRoutes();

let generatedCount = 0;

for (const route of routes) {
  const cleanRoute = route.replace(/^\/+|\/+$/g, '');
  const html = injectPrerenderIntoHtml(baseHtml, cleanRoute);

  if (cleanRoute === '') {
    fs.writeFileSync(BASE_HTML_PATH, html, 'utf8');
  } else {
    const targetDir = path.join(DIST_DIR, cleanRoute);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }
  generatedCount++;
}

console.log(`Static pre-render complete: generated ${generatedCount} distinct HTML files in dist/`);
