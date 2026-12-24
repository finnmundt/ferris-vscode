// Bundles the source into dist/, the only code that ships: one file for the extension, one for the view.
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';

process.chdir(join(import.meta.dirname, '..'));
rmSync('dist', { recursive: true, force: true });
const shared = { bundle: true, minify: true, outdir: 'dist', logLevel: 'info' };

// VS Code 1.93, the oldest version package.json allows, runs Node 20 and Chrome 124
await build({ ...shared, entryPoints: ['extension.js'], platform: 'node', target: 'node20', external: ['vscode'] });
await build({ ...shared, entryPoints: { webview: 'webview/main.js' }, format: 'esm', target: 'chrome124' });
await build({ ...shared, entryPoints: { webview: 'webview/style.css' }, target: 'chrome124' });
