// The real webview script in boxes of several sizes, with a stand-in for VS Code.
//   node dev/box/serve.mjs   then open http://localhost:4800
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';

const { page } = createRequire(import.meta.url)('../../lib/page.js');
const root = new URL('../../', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

/** The page VS Code would show, plus the stand-in. `?built` takes the bundle from dist/ instead of the source. */
function view(query) {
  const [script, style] = query.has('built') ? ['/dist/webview.js', '/dist/webview.css'] : ['/webview/main.js', '/webview/style.css'];
  return page({ csp: "default-src 'none'; script-src 'self'; style-src 'self'", nonce: '', script, style })
    .replace('</head>', '<script type="module" src="/dev/box/vscode.js"></script>\n</head>');
}

createServer(async ({ url }, response) => {
  const { pathname, searchParams } = new URL(url, 'http://localhost');
  const file = pathname === '/' ? '/dev/box/index.html' : normalize(pathname);
  try {
    const body = pathname === '/view' ? view(searchParams) : await readFile(join(root, file));
    response.writeHead(200, { 'content-type': pathname === '/view' ? 'text/html' : TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
}).listen(4800, '127.0.0.1');
