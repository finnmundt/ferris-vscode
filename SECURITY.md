# Security

Please report security problems in private: open the **Security and quality** tab of this repository and choose
**Report a vulnerability**. If there is no such button, open an issue that only asks for a private contact.

Fixes go into the latest version only.

What is in scope: anything that lets a workspace, a terminal's output or a web page run code through this extension,
read data through it, or make it send data. By design it makes no network requests, starts no programs and opens no
files; it only looks at what VS Code and its Git extension hand it.
