# Ferris: Terminal Pet

Ferris the Rust crab, in 8-bit, living in his own box under your file explorer.

## Install

    code --install-extension ferris-pet-1.2.0.vsix

That is the whole setup. He drops in when a terminal is open and leaves when the last one closes.
Drag the Ferris section taller to give him more room to fly.

## What he does

- **Mostly nothing much.** 15 calm idles and a slow stroll now and then.
- **Every 1 to 5 minutes** one of 71 special animations, about 10 seconds long on average, the longest 18.
- **Rust commands.** `cargo build`, `run`, `test`, `check`, `clippy`, `clean`, `new`, `init`, `add`, `remove`, `update`,
  `doc`, `fmt`, `publish`, `install`, `bench`, `fix`, `search`, plus `rustc` and `rustup`. Each has five scenes of its
  own, dealt in random order, with a progress bar and then a cheer, a rain cloud or a shrug. This needs VS Code's
  terminal shell integration (on by default). Commands and output are read locally and not stored.

## Playing with him

| Do this | He does this |
| --- | --- |
| Click | Reacts |
| Double-click | Spins |
| Click five times quickly | Gets dizzy |
| Drag and let go | Flails and falls back down. Flick to throw him. |
| Right-click | Size, a trick right now, say hi, nap, walking on or off, speech bubbles on or off (off by default) |
| Click the ledge | Focuses the terminal |

## Development

    npm test
    node dev/render.mjs sheet sheet.png   # every animation as a contact sheet
    npm run package

## Credit

Ferris is the unofficial Rust mascot by Karen Rustad Tölva, released into the public domain (CC0) at
https://rustacean.net. The pixel art here is an original rendition.
