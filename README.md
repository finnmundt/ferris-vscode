# Ferris: Pixel Pet

Ferris the crab in 8-bit, living in a small box under your file explorer. He walks around, naps, plays, and acts out
what you do: `cargo build` puts him at a crane with a progress bar, a push launches a rocket.

He moves in when a terminal is open and leaves when the last one closes. Drag the Ferris section taller to give him
more room to fly.

## What he does

- **30 calm idles** and a slow stroll now and then.
- **70 specials**, one every 1 to 5 minutes: a drum solo, a snowman, an abduction by UFO.
- **100 scenes for Rust commands.** `cargo build`, `run`, `test`, `check`, `clippy`, `clean`, `new`, `init`, `add`,
  `remove`, `update`, `doc`, `fmt`, `publish`, `install`, `bench`, `fix`, `search`, plus `rustc` and `rustup`, have five
  each. `git`, `npm` (also `npx`, `pnpm`, `yarn`) and VS Code tasks have one each. All end in a cheer, a rain cloud or
  a stop sign. Terminal commands need VS Code's shell integration, which is on by default.
- **31 reactions** to what happens in VS Code.

[Pictures of every animation](docs/ANIMATIONS.md)

| When you... | He... |
| --- | --- |
| get your first error / fix the last one | worries / dances |
| commit / push / pull | plants a flag / launches a rocket / hauls on a rope |
| hit a merge conflict / solve it / switch branches | untangles yarn / joins two halves / changes hats |
| set a breakpoint / stop at one | tries the red dot on / holds up a stop sign |
| start / stop debugging | goes looking for the bug / puts it in a jar |
| save with the keyboard or menu | gives a small nod |
| type `unsafe`, `.unwrap()` or `todo!()` in Rust | holds up a warning |
| insert 30 or more lines at once | gets buried in paper |
| undo or redo 5 times within 8 seconds | rewinds / fast-forwards |
| use three or more cursors | copies you |
| open `Cargo.toml` / a README / a `.env` file | checks the crate list / puts on glasses / looks away |
| create / rename / delete a file in VS Code | unpacks / relabels / buries a box |
| switch to a light / dark theme | puts on sunglasses / lights a lantern |
| install or remove an extension | tests a propeller cap |
| are away for 5 minutes / come back | dozes off / wakes and waves |
| work for an hour without a break | suggests a stretch |
| finish your 100th successful `cargo build` | gets a trophy |

He is only on screen while the Explorer is. Reactions from the last two minutes play when you switch back.

## Playing with him

| Do this | He does this |
| --- | --- |
| Click | Reacts, in one of 30 ways |
| Double-click | Spins |
| Click five times quickly | Gets dizzy |
| Drag | Dangles from the pointer |
| Drag and shake | Gets dizzy |
| Let go, or flick to throw | Falls or flies, bounces off the walls, lands |
| Right-click | Size, a trick right now, say hi, nap, walking on or off, speech bubbles on or off |

## Settings

| Setting | Default | |
| --- | --- | --- |
| `ferris.size` | `2` | From 1 to 5 |
| `ferris.roam` | `true` | Let him walk around on his own |
| `ferris.speechBubbles` | `false` | Show what he says |

If your system asks for reduced motion, he stays in one place and changes his picture once a second.

## Privacy

Ferris makes no network requests and has no telemetry. To react to you he looks at:

- the commands you run in the terminal, to pick a scene. From `cargo` and `npm` he also reads the output, for the
  progress bar and the test results, and stops reading when `cargo run` or an npm script starts your program.
- text as you type or paste it, for the risky Rust words and big pastes above, and the names of files you open.
- the state of Git, the debugger, the Problems panel, the colour theme and the list of extensions.

None of that is stored. What he keeps, in VS Code's own storage on your machine: how many of your `cargo build`s
succeeded, that he has introduced himself, where he stood, and when his next special is due.

He never runs anything from your project, so he also works in Restricted Mode.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) explains the layout and how to add an animation.
Report security problems as described in [SECURITY.md](SECURITY.md).

## Credits

Ferris is the unofficial mascot of Rust, created by [Karen Rustad Tölva](https://rustacean.net), who waived all
rights to the character ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). The pixel art and animations
here were drawn for this extension, which is under the [MIT License](LICENSE).

This is a fan project. It is not affiliated with or endorsed by the Rust Project or the Rust Foundation. Rust and
Cargo are trademarks of the Rust Foundation.
