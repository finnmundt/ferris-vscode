# Contributing

Plain JavaScript. Nothing is needed at run time; [esbuild](https://esbuild.github.io) and
[vsce](https://github.com/microsoft/vscode-vsce) are only used to build the package. You need Node.js 22 or later.

    npm ci
    npm test
    npm run package               # bundles into dist/ and writes the .vsix
    node dev/box/serve.mjs        # the real view in nine box sizes, at http://localhost:4800
    node dev/render.mjs out.png build/crane,commit    # frames of animations as a picture
    npm run docs                  # writes docs/ again: the overview and the pictures in the README

One rule: installing the `.vsix` is the only step a user ever takes. Never patch VS Code or ask for a tool.

## Layout

    extension.js                  wiring only
    lib/                          the extension side (CommonJS)
      view.js  page.js            the webview and its page
      commands.js  config.js      menu commands, settings
      held.js                     reactions that arrived while the view was hidden
      jobs.js  parse.js           terminal commands and tasks: which kind, progress, exit code
      triggers/<group>.js         notice things in VS Code and call emit(id, cooldownSeconds)
    webview/                      inside the view (ES modules)
      main.js                     connects the parts, sleeps until the picture changes
      brain.js                    what he does next
      body.js                     where he is: walking, flying, bouncing off the walls
      shake.js                    tells shaking from carrying
      mouse.js  stage.js          pointer in, picture and bubble out
      sprite.js                   the crab, palette, drawing primitives, pixel font
      animations/
        index.js                  registry; the only import used outside this folder
        kit.js  props.js          shared helpers and shared pixel art: look here first
        crew.js  scenery.js       small crabs, and backdrops for scenes with more than one figure
        calm.js  clicks.js        idles, answers to a click
        moves.js                  walking, carried, shaken, flying, landing
        special/<theme>.js        random specials
        events/<group>.js         reactions, same group names as lib/triggers
        jobs/cargo/<command>.js   five scenes per command
        jobs/{git,npm,task}.js    one scene each
        jobs/{hud,results}.js     progress bar, verdicts
    dev/                          build, test page, renderer, texts for the overview, the clips in the README
    docs/                         written by `npm run docs`, do not edit

`brain.js` and `body.js` know no browser and no clock, so the tests can run hours of his life in a second.

## Recipes

Each needs only the files named, plus a line for the overview in `dev/descriptions.mjs`: the moment that shows the
animation best, and what happens. Then run `npm run docs`. The tests tell you if you forget.

**New random special:** add `{ id, label, ms, say?, path?, run(p, t) }` to a file in `animations/special/`. 3 to 8
seconds. For a scene with small figures, call `scene(p, t, ms, paint)` in `run`: it hides the big Ferris, and `mini` and
`tiny` draw small ones. A new file also goes into `animations/index.js` and into `THEMES` in `dev/docs.mjs`. If it nods
to a film or a game, leave out characters, logos and titles, and check that it is understood without them.

**New idle:** the same in `animations/calm.js`. At least 5 seconds, small movements, props within 21 pixels of
his middle. Idles get a new picture every 240 ms at most (`every`), so give what moves a multiple of that.

**New answer to a click:** the same in `animations/clicks.js`. 0.6 to 2 seconds, props within 21 pixels as well.

**New reaction:** add the animation to `animations/events/<group>.js` and `emit('<id>', seconds)` to
`lib/triggers/<group>.js`. A new group also goes into both `index.js` files. 4 seconds at most. Flags: `polite`
(only interrupts calm idling, otherwise skipped; goes into `lib/held.js` too), `stay`
(replaces idling until an animation with `ends` plays).

**New command tool:** recognise it in `lib/parse.js`, add `animations/jobs/<tool>.js`, list it in `jobs/index.js` and
in `VERBS` in `jobs/hud.js`. Short everyday tools go into `BRIEF` in `brain.js`.

## Drawing

The picture is 64x52 with the ground at y=48. `run` gets a fresh pose for every frame: eyes, mouth, clawL/R, legs,
dx, dy, bob, and `front`/`back` painters. Colours are the letter keys of `COLORS` in `sprite.js`; `null` rubs out.

Nothing may be cut off: at the sides, at the top, more than a pixel or two below the ground. Scenes of commands stay
out of the 17 rows of the progress bar as well. If something sinks into the ground, set `p.clip`; if it enters or
leaves the picture, add it with its reason to the list in `test/edges.test.mjs`.

Speech bubbles are off by default, so an animation has to be understood without its text.

## Releasing

1. Run `npm version 1.2.3 --no-git-tag-version` and add a section for that version to `CHANGELOG.md`.
2. Commit, then push a tag with the same number: `git tag v1.2.3`, `git push origin main v1.2.3`.

The [release workflow](.github/workflows/release.yml) tests and builds the tagged commit and publishes `ferris-pet.vsix`
with that section of the changelog. The file always has this name, because the download link in the README depends on it.
