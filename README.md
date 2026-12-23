# Ferris: Terminal Pet

Ferris the Rust crab, in 8-bit, standing on top of your VS Code terminal.

## Install

    code --install-extension ferris-pet-1.1.0.vsix

That is the whole setup. Open a terminal: Ferris gets a column on the right, ending at the terminal's top edge.
To achieve that he aligns the panel to the right, once. Change it back with **View: Set Panel Alignment to Center**.

## What he does

- **Mostly nothing much.** 15 calm idles (breathing, blinking, peeking at your code, dozing) and a slow stroll now and then.
- **Every 1 to 10 minutes** one of 71 special animations: jetpack, surfing, snowman, fishing, crab rave...
- **Rust commands.** `cargo build`, `run`, `test`, `check`, `clippy`, `clean`, `new`, `init`, `add`, `remove`, `update`,
  `doc`, `fmt`, `publish`, `install`, `bench`, `fix`, `search`, plus `rustc` and `rustup`, each get their own scene and a
  progress bar, then a cheer, a rain cloud or a shrug. The bar shows real counts when cargo prints them.
  This needs VS Code's terminal shell integration (on by default). Commands and output are read locally and not stored.

## Playing with him

| Do this | He does this |
| --- | --- |
| Click | Reacts |
| Double-click | Spins |
| Click five times quickly | Gets dizzy |
| Drag and let go | Flails and falls back down. Flick to throw him. |
| Right-click | Size, a trick right now, say hi, nap, walking on/off, **speech bubbles on/off** (off by default) |

## Where he is

He is visible only while the terminal is on screen. His column can be dragged wider, and the Ferris view can be
moved elsewhere like any VS Code view.

He cannot be drawn *over* the code editor: VS Code gives extensions no way to do that with a pet you can click and
drag, short of editing VS Code's own program files.

## Development

    npm test
    node dev/render.mjs sheet sheet.png   # every animation as a contact sheet
    npm run package

## Credit

Ferris is the unofficial Rust mascot by Karen Rustad Tölva, released into the public domain (CC0) at
https://rustacean.net. The pixel art here is an original rendition.
