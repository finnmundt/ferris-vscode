# Ferris: Pixel Pet

Ferris the crab in 8-bit, living in a small box under your file explorer. He walks around, naps, plays, and acts out
what you do: `cargo build` puts him at a crane with a progress bar, a push launches a rocket.

He moves in when a terminal is open and leaves when the last one closes. Drag the Ferris section taller to give him
more room to fly. In a small box he shrinks for the specials that would not fit, and grows back afterwards.

![Ferris working a crane, playing guitar, launching a rocket, meeting a UFO, throwing darts and growing a tree](docs/ferris.png)

## What he does

- **30 calm idles** and a slow stroll now and then.
- **220 specials**, one every 1 to 5 minutes: a drum solo, a snowman, an abduction by UFO. Many nod to horror, science
  fiction, fantasy, superheroes and other films, to games, paintings, memes and the mascots of other languages. Often he
  brings friends.
- **100 scenes for Rust commands.** `cargo build`, `run`, `test`, `check`, `clippy`, `clean`, `new`, `add`, `remove`,
  `update`, `doc`, `fmt`, `publish`, `install`, `bench`, `fix`, `search`, any other `cargo` command, `rustc` and
  `rustup` have five each. `git`, `npm` (also `npx`, `pnpm`, `yarn`) and VS Code tasks have one each. All end in a
  cheer, a rain cloud or a stop sign, except `git commit` and `git push`, which have a reaction instead.
  Terminal commands need VS Code's
  [shell integration](https://code.visualstudio.com/docs/terminal/shell-integration), which works by itself in bash,
  fish, zsh and PowerShell, but not in the Windows Command Prompt.
- **31 reactions** to what happens in VS Code.

![A shark below Ferris, a rolling boulder, Ferris on a skyscraper, in a great wave, in a burning server room and in a group picture](docs/specials.png)

[Pictures of every animation](docs/ANIMATIONS.md)

| When you... | He... |
| --- | --- |
| get your first error / fix the last one | worries / dances |
| commit / push / pull | plants a flag / launches a rocket / hauls on a rope |
| hit a merge conflict / solve it / switch branches | untangles yarn / joins two halves / changes hats |
| set a breakpoint / stop at one | tries the red dot on / holds up a stop sign |
| start / stop debugging | hunts the bug with a net / shuts it in a jar |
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
| finish a hundred successful `cargo build`s | gets a trophy |

He is only on screen while the Explorer is. Reactions from the last two minutes play when you switch back, except
small ones like the nod. In remote windows (SSH, WSL, containers), the Git reactions only follow a commit or push typed
in the terminal.

## Playing with him

| Do this | He does this |
| --- | --- |
| Click | Reacts, in one of 29 ways |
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

- the commands you run in the terminal, to pick a scene. From `cargo` he also reads the output, for the progress bar
  and the test results. He stops when cargo says that it is running your program, which it does not say with `--quiet`,
  otherwise when the whole command line is done. From `npm`, `npx`, `pnpm` and `yarn` he reads the output for up to 30
  seconds, or longer if cargo is building in there.
- text as you type or paste it, for the risky Rust words and big pastes above, and the names of files you open.
- the state of Git, the Problems panel, the colour theme and the list of extensions.
- the messages of the debugger, only to see whether it has stopped at a breakpoint.
- when tasks start and end, when you move the cursor, and whether the window is active, to know if you are there.

None of that is stored. What he keeps, in VS Code's own storage on your machine: how many of your `cargo build`s
succeeded, that he has introduced himself, where he stood, and when his next special is due.

He never runs anything from your project, so he also lives in Restricted Mode. What VS Code turns off there, such as
Git, sets off no reactions.

## Installing

Search for **Ferris: Pixel Pet** in the Extensions view, that is all. To build him yourself instead, run `npm ci` and
`npm run package`, then choose *Install from VSIX...* in the menu of the Extensions view.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) explains the layout and how to add an animation.
Report security problems as described in [SECURITY.md](SECURITY.md).

## Credits

Ferris is the unofficial mascot of Rust, created by [Karen Rustad Tölva](https://rustacean.net), who has
waived all copyright and related rights to Ferris the Rustacean
([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). The pixel art and animations here were drawn for this
extension, which is under the [MIT License](LICENSE).

Two of his guests are drawn after somebody else's mascot. The Go gopher was designed by
[Renee French](https://go.dev/blog/gopher) and is licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); here it is redrawn in pixels. The penguin is a nod to Tux by
Larry Ewing, made with GIMP.

The scenes that nod to films, series, games and pictures are drawn from scratch with crabs. They show no characters,
logos or titles and have no connection to the owners of the originals.

This is a fan project. It is not affiliated with or endorsed by the Rust Project or the Rust Foundation. Rust and
Cargo are trademarks of the Rust Foundation.
