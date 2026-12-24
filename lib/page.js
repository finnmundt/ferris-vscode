// The page inside his view. No VS Code in here, so the test page in dev/ can use it too.

/** `csp` lists what the page may load; `script` and `style` are URLs. */
const page = ({ csp, nonce, script, style }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<link rel="stylesheet" href="${style}">
</head>
<body class="empty" data-vscode-context='{"preventDefaultContextMenuItems":true}'>
<div id="hint">Open a terminal and Ferris will drop by.</div>
<canvas id="ferris" role="img" aria-label="Ferris the crab" hidden></canvas>
<div id="hit" hidden></div>
<div id="bubble" hidden></div>
<script type="module" nonce="${nonce}" src="${script}"></script>
</body>
</html>`;

module.exports = { page };
