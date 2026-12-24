# Ferris: Terminal Pet

Ferris the Rust crab, in 8-bit, living in his own box under your file explorer.

## Install

    code --install-extension ferris-pet-1.2.0.vsix

That is the whole setup. He drops in when a terminal is open and leaves when the last one closes.
Drag the Ferris section taller to give him more room to fly.

## What he does

- **Mostly nothing much.** 15 calm idles and a slow stroll now and then.
- **Every 1 to 5 minutes** one of 71 special animations.
- **Commands.** `cargo build`, `run`, `test`, `check`, `clippy`, `clean`, `new`, `init`, `add`, `remove`, `update`,
  `doc`, `fmt`, `publish`, `install`, `bench`, `fix`, `search`, plus `rustc` and `rustup` each have five scenes of
  their own. `git`, `npm` (also `npx`, `pnpm`, `yarn`) and VS Code tasks have one each. All show a progress bar and
  then a cheer, a rain cloud or a shrug. Terminal commands need VS Code's shell integration (on by default).

## What he notices

| When you... | He... |
| --- | --- |
| get your first error / fix the last one | worries / dances |
| commit / push | plants a flag / launches a rocket |
| hit a merge conflict / switch branches | untangles yarn / changes hats |
| stop at a breakpoint | holds up a stop sign |
| are away for 5 minutes / come back | dozes off / wakes and waves |
| work for an hour without a break | suggests a stretch |
| save with the keyboard or menu | gives a small nod |
| type `unsafe`, `.unwrap()` or `todo!()` in Rust | holds up a warning |
| insert 30 or more lines at once | gets buried in paper |
| undo 5 times within 8 seconds | rewinds a clock |
| open `Cargo.toml` / a README | checks the crate list / puts on reading glasses |
| create / rename / delete a file in VS Code | unpacks / relabels / buries a box |
| switch from a dark to a light theme | puts on sunglasses |
| finish your 100th successful `cargo build` | gets a trophy |

He is only on screen while the Explorer is. Reactions from the last two minutes play when you switch back.

Everything is read on your machine. Only the count of successful builds is stored.

## Playing with him

| Do this | He does this |
| --- | --- |
| Click | Reacts |
| Double-click | Spins |
| Click five times quickly | Gets dizzy |
| Drag and let go | Flails and falls back down. Flick to throw him. |
| Right-click | Size, a trick right now, say hi, nap, walking on or off, speech bubbles on or off (off by default) |

## Development

    npm test
    node dev/render.mjs sheet sheet.png   # every animation as a contact sheet
    npm run package

## Credit

Ferris is the unofficial Rust mascot by Karen Rustad Tölva, released into the public domain (CC0) at
https://rustacean.net. The pixel art here is an original rendition.
