# Ferris: Terminal Pet

Ferris the Rust crab, in 8-bit, hanging out in the **Explorer sidebar** on top of a tiny terminal ledge.

## Install

    code --install-extension ferris-pet-1.0.0.vsix

That is the whole setup. Open the Explorer and look for the **Ferris** section at the bottom.

## Playing with him

| Do this | He does this |
| --- | --- |
| Click | Reacts (hearts, giggle, pinch, hop, says hello) |
| Double-click | Spins |
| Click five times quickly | Gets dizzy |
| Drag and let go | Flails, falls back onto the ledge. Flick to throw him. |
| Right-click | Size, trick, say hi, nap, walking on/off |
| Click the ledge | Focuses the terminal |

He has 40 idle animations plus the reactions.

At Large size and up, drag the Ferris section taller so his hats and balloons are not cut off.

## When he shows up

Ferris drops in when a terminal is open and leaves when the last one is closed.

## Why he is not on the terminal's border

VS Code gives extensions no way to draw on the terminal panel. Doing it anyway means editing VS Code's own
program files and redoing that after each update. This extension uses only the official API instead.
For the same reason it knows whether a terminal *exists*, not whether the terminal panel is on screen.

## Development

    npm test
    node dev/render.mjs sheet sheet.png   # every animation as a contact sheet
    npm run package

## Credit

Ferris is the unofficial Rust mascot by Karen Rustad Tölva, released into the public domain (CC0) at
https://rustacean.net. The pixel art here is an original rendition.
