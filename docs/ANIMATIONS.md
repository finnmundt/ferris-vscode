# All 425 animations

This page is made by `npm run docs`. Change the animations or [dev/descriptions.mjs](../dev/descriptions.mjs) instead.

| Category | Count | Trigger |
| --- | --- | --- |
| [Idles](#idles) | 30 | Nothing else is going on |
| [Specials](#specials) | 220 | Every 1 to 5 minutes, or Do a Trick in the menu |
| [Answers to a click](#answers-to-a-click) | 30 | A click |
| [Reactions](#reactions) | 31 | Something happens in VS Code |
| [Rust commands](#rust-commands) | 100 | A Rust command runs in the terminal |
| [Other tools](#other-tools) | 3 | Git, npm or a VS Code task runs |
| [Outcomes](#outcomes) | 3 | A command is over |
| [Moving and resting](#moving-and-resting) | 8 | He walks, or you pick him up |

## What goes first

- **You** can pick him up at any time, and a click gets its answer unless he is in the air. If a command is still
  running afterwards, he goes back to its scene.
- **Commands** interrupt everything else as soon as they start, even the answer to a click. If you are holding him or he
  is in the air, they wait until he has landed. When several are running, he acts out the newest. After 12
  seconds without news he turns away from Git, npm, tasks and programs started by cargo, after a minute from cargo
  itself. He comes back when there is progress.
- **Outcomes** interrupt him as soon as a command is over. They only wait for him to land, to stop being dizzy or to
  finish the outcome before. Even a command that is over at once gets a scene of 4 seconds, or 1.5 for Git, npm and
  tasks. `git commit` and `git push` have neither scene nor outcome, only a reaction when they succeed.
- **Reactions** interrupt idles, walks and specials, but not while he is off the ground. Otherwise the last three of them
  wait for up to 20 seconds. The polite ones only interrupt idles and walks, and never wait:
  `breakpointSet`, `takeBreak`, `nod`, `multicursor`, `openManifest`, `openReadme`, `secrets`.
- **Specials** and walks begin when their time has come and he has finished what he was doing. **Idles** fill the rest.

While you are away, he dozes instead of idling. While VS Code is in the background, he sits still, without specials and
walks, but still acts out commands.

## Idles

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Just breathing](animations/breathe.png) | **Just breathing**<br>`breathe` | Breathes slowly and blinks now and then. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Blinking](animations/blink.png) | **Blinking**<br>`blink` | Blinks a little more often than usual. | Nothing else is going on | 6 s | [calm.js](../webview/animations/calm.js) |
| ![Looking around](animations/look.png) | **Looking around**<br>`look` | Looks to the left, then to the right. | Nothing else is going on | 8 s | [calm.js](../webview/animations/calm.js) |
| ![Peeking at your code](animations/code.png) | **Peeking at your code**<br>`code` | Looks up at your code and frowns at it for a moment. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Watching the terminal](animations/terminal.png) | **Watching the terminal**<br>`terminal` | Looks down at the terminal for a while. | Nothing else is going on | 8 s | [calm.js](../webview/animations/calm.js) |
| ![Tapping a claw](animations/tap.png) | **Tapping a claw**<br>`tap` | Opens and closes one claw to a slow beat. | Nothing else is going on | 7 s | [calm.js](../webview/animations/calm.js) |
| ![Shuffling his feet](animations/feet.png) | **Shuffling his feet**<br>`feet` | Steps from one foot to the other without going anywhere. | Nothing else is going on | 6 s | [calm.js](../webview/animations/calm.js) |
| ![Sitting down](animations/sit.png) | **Sitting down**<br>`sit` | Sits down for a rest and gets up again. | Nothing else is going on | 14 s | [calm.js](../webview/animations/calm.js) |
| ![Swaying](animations/sway.png) | **Swaying**<br>`sway` | Sways from side to side with his eyes closed. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Cleaning his claws](animations/rub.png) | **Cleaning his claws**<br>`rub` | Rubs his claws clean in front of him. | Nothing else is going on | 7 s | [calm.js](../webview/animations/calm.js) |
| ![Pondering](animations/ponder.png) | **Pondering**<br>`ponder` | Leans on one claw and thinks, with three dots over his head. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Feeling content](animations/content.png) | **Feeling content**<br>`content` | Smiles with rosy cheeks. | Nothing else is going on | 7 s | [calm.js](../webview/animations/calm.js) |
| ![A small stretch](animations/stretch.png) | **A small stretch**<br>`stretch` | Raises both claws and closes his eyes. | Nothing else is going on | 5 s | [calm.js](../webview/animations/calm.js) |
| ![Getting drowsy](animations/drowsy.png) | **Getting drowsy**<br>`drowsy` | Nods off with heavy eyelids, then wakes with a start. | Nothing else is going on | 12 s | [calm.js](../webview/animations/calm.js) |
| ![Whistling quietly](animations/whistle.png) | **Whistling quietly**<br>`whistle` | Whistles a few notes. | Nothing else is going on | 7 s | [calm.js](../webview/animations/calm.js) |
| ![Knitting a scarf](animations/knit.png) | **Knitting a scarf**<br>`knit` | Knits a striped scarf that gets longer row by row. | Nothing else is going on | 13 s | [calm.js](../webview/animations/calm.js) |
| ![Company from a ladybird](animations/ladybird.png) | **Company from a ladybird**<br>`ladybird` | Watches a ladybird crawl over his shell from one side to the other. | Nothing else is going on | 12 s | [calm.js](../webview/animations/calm.js) |
| ![Polishing his shell](animations/polish.png) | **Polishing his shell**<br>`polish` | Polishes his shell with a cloth until it sparkles. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Snug in the sand](animations/burrow.png) | **Snug in the sand**<br>`burrow` | Digs himself into the sand up to his eyes and looks around. | Nothing else is going on | 14 s | [calm.js](../webview/animations/calm.js) |
| ![Turning his back](animations/back.png) | **Turning his back**<br>`back` | Turns around and shows you the back of his shell. | Nothing else is going on | 10 s | [calm.js](../webview/animations/calm.js) |
| ![Comparing his claws](animations/compare.png) | **Comparing his claws**<br>`compare` | Raises one claw, then the other, and likes them both. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Winking](animations/wink.png) | **Winking**<br>`wink` | Winks at you once. | Nothing else is going on | 6 s | [calm.js](../webview/animations/calm.js) |
| ![A fly on his nose](animations/nosefly.png) | **A fly on his nose**<br>`nosefly` | Goes cross-eyed at a fly that sits down on his nose. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![A leaf comes down](animations/leaf.png) | **A leaf comes down**<br>`leaf` | Gets a falling leaf on his head and shakes it off. | Nothing else is going on | 10 s | [calm.js](../webview/animations/calm.js) |
| ![Hiccups](animations/hiccup.png) | **Hiccups**<br>`hiccup` | Hiccups three times and is surprised each time. | Nothing else is going on | 8 s | [calm.js](../webview/animations/calm.js) |
| ![Trying a bow tie](animations/bowtie.png) | **Trying a bow tie**<br>`bowtie` | Puts on a purple bow tie and straightens it. | Nothing else is going on | 10 s | [calm.js](../webview/animations/calm.js) |
| ![Rolling a pebble](animations/pebble.png) | **Rolling a pebble**<br>`pebble` | Rolls a pebble from one claw to the other and back. | Nothing else is going on | 11 s | [calm.js](../webview/animations/calm.js) |
| ![Cooling down](animations/fan.png) | **Cooling down**<br>`fan` | Fans himself with a red fan. | Nothing else is going on | 9 s | [calm.js](../webview/animations/calm.js) |
| ![Listening to the sea](animations/seashell.png) | **Listening to the sea**<br>`seashell` | Holds a shell to his ear and hears waves. | Nothing else is going on | 11 s | [calm.js](../webview/animations/calm.js) |
| ![Nibbling seaweed](animations/seaweed.png) | **Nibbling seaweed**<br>`seaweed` | Eats a strand of seaweed bit by bit. | Nothing else is going on | 10 s | [calm.js](../webview/animations/calm.js) |

## Specials

Many of them nod to a film, a series, a game, a painting or a meme. See if you recognise them. If one is too big for the box, it is shown smaller for as long as it lasts.

### Moves

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Waving too hard](animations/wave.png) | **Waving too hard**<br>`wave` | Waves so hard that his claw flies off, circles him and clicks back into place. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.4 s | [special/moves.js](../webview/animations/special/moves.js) |
| ![Cheering with pompoms](animations/cheer.png) | **Cheering with pompoms**<br>`cheer` | Jumps and shakes two golden pompoms. | Every 1 to 5 minutes, or Do a Trick in the menu | 4 s | [special/moves.js](../webview/animations/special/moves.js) |
| ![Dancing](animations/dance.png) | **Dancing**<br>`dance` | Dances from side to side to purple notes. | Every 1 to 5 minutes, or Do a Trick in the menu | 4 s | [special/moves.js](../webview/animations/special/moves.js) |
| ![Jumping in puddles](animations/hop.png) | **Jumping in puddles**<br>`hop` | Jumps into a puddle, higher and with a bigger splash each time. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.2 s | [special/moves.js](../webview/animations/special/moves.js) |
| ![Backflip for the jury](animations/backflip.png) | **Backflip for the jury**<br>`backflip` | Does a double backflip and gets a 10, a 9 and a 10 from the jury. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.6 s | [special/moves.js](../webview/animations/special/moves.js) |
| ![Cartwheels](animations/cartwheel.png) | **Cartwheels**<br>`cartwheel` | Turns cartwheels across the box and back. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/moves.js](../webview/animations/special/moves.js) |

### Daily life

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Sleeping](animations/sleep.png) | **Sleeping**<br>`sleep` | Lies down and snores. | Every 1 to 5 minutes, or Do a Trick or Take a Nap in the menu | 7 s, as a nap 60 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![Yawning in a bee](animations/yawn.png) | **Yawning in a bee**<br>`yawn` | Yawns so wide that a bee flies in, and lets it out again. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![A feather and a sneeze](animations/sneeze.png) | **A feather and a sneeze**<br>`sneeze` | Is tickled by a feather, sneezes himself backwards and needs a tissue. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.6 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![One coffee too many](animations/coffee.png) | **One coffee too many**<br>`coffee` | Sips his coffee again and again until he shakes and sees sparks. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.6 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![Pizza slice](animations/pizza.png) | **Pizza slice**<br>`pizza` | Eats a slice of pizza bite by bite. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![Losing the ice cream](animations/icecream.png) | **Losing the ice cream**<br>`icecream` | Watches his ice cream fall off the cone, sheds a tear and eats the cone. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.2 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![Taking a call](animations/phone.png) | **Taking a call**<br>`phone` | Walks up and down with a red telephone and talks with his free claw. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![You got mail](animations/mail.png) | **You got mail**<br>`mail` | Catches a letter from above and finds a heart in it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![Sweeping the floor](animations/sweep.png) | **Sweeping the floor**<br>`sweep` | Sweeps the floor from one side of the box to the other. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/daily.js](../webview/animations/special/daily.js) |
| ![Waiting for ages](animations/hourglass.png) | **Waiting for ages**<br>`hourglass` | Watches an hourglass for so long that he grows a beard. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/daily.js](../webview/animations/special/daily.js) |

### Rust and code

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Hugging a rusty gear](animations/love.png) | **Hugging a rusty gear**<br>`love` | Hugs a rusty gear, with hearts in his eyes. | Every 1 to 5 minutes, or Do a Trick in the menu | 4 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Typing until it smokes](animations/typing.png) | **Typing until it smokes**<br>`typing` | Types faster and faster until his laptop is on fire. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.6 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![A book with a dragon in it](animations/book.png) | **A book with a dragon in it**<br>`book` | Reads until a dragon rises from the pages and breathes fire at him. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.2 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Compiling](animations/compile.png) | **Compiling**<br>`compile` | Watches two gears and a tiny progress bar until a tick appears. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.8 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Borrow checking](animations/inspect.png) | **Borrow checking**<br>`inspect` | Moves a magnifying glass over his own face, which makes one eye huge. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Guarding unsafe code](animations/unsafe.png) | **Guarding unsafe code**<br>`unsafe` | Stands behind a barrier with warning lights and waves you away. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.2 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Rubber duck debugging](animations/duck.png) | **Rubber duck debugging**<br>`duck` | Explains his problem to a rubber duck and suddenly sees the answer. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.6 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Under construction](animations/hardhat.png) | **Under construction**<br>`hardhat` | Hammers away with a yellow hard hat on. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.4 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Casting a macro](animations/wizard.png) | **Casting a macro**<br>`wizard` | Points a wand at one crate and gets a whole pile. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.2 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Showing off a golden gear](animations/gear.png) | **Showing off a golden gear**<br>`gear` | Holds up a shining golden gear. | Every 1 to 5 minutes, or Do a Trick in the menu | 3.6 s | [special/rust.js](../webview/animations/special/rust.js) |
| ![Feeling royal](animations/crown.png) | **Feeling royal**<br>`crown` | Stands on a red carpet with crown and cape while a tiny crab bows to him. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/rust.js](../webview/animations/special/rust.js) |

### Fun and games

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Blowing bubbles](animations/bubbles.png) | **Blowing bubbles**<br>`bubbles` | Blows soap bubbles that rise one after another. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.5 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Juggling crates](animations/juggle.png) | **Juggling crates**<br>`juggle` | Juggles three crates. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.2 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Hide and seek](animations/peek.png) | **Hide and seek**<br>`peek` | Hides below the floor, peeks out and jumps up. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.2 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Party time](animations/party.png) | **Party time**<br>`party` | Dances in a party hat under falling confetti. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.2 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Too cool for explosions](animations/shades.png) | **Too cool for explosions**<br>`shades` | Puts on sunglasses and ignores the explosion behind him. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Top hat trick](animations/magic.png) | **Top hat trick**<br>`magic` | Takes off his top hat and conjures a rabbit out of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.2 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Taking a selfie](animations/selfie.png) | **Taking a selfie**<br>`selfie` | Takes a picture of himself and holds up the print. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Crab rave](animations/rave.png) | **Crab rave**<br>`rave` | Dances through coloured spotlights and changes colour with them. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Magnet mishap](animations/magnet.png) | **Magnet mishap**<br>`magnet` | Tries a magnet and has everything in the box stuck to it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/fun.js](../webview/animations/special/fun.js) |
| ![Yo-yo tricks](animations/yoyo.png) | **Yo-yo tricks**<br>`yoyo` | Lets a yo-yo go up and down, then swings it. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/fun.js](../webview/animations/special/fun.js) |

### Outdoors

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Rainy day](animations/umbrella.png) | **Rainy day**<br>`umbrella` | Waits for the rain to pass under a red umbrella. | Every 1 to 5 minutes, or Do a Trick in the menu | 5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Chasing a butterfly](animations/butterfly.png) | **Chasing a butterfly**<br>`butterfly` | Runs after a purple butterfly and never gets it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Flying a kite](animations/kite.png) | **Flying a kite**<br>`kite` | Flies a kite and follows it back and forth. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Surfing](animations/surf.png) | **Surfing**<br>`surf` | Surfs a wave through the box and back. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Fishing in the terminal](animations/fishing.png) | **Fishing in the terminal**<br>`fishing` | Fishes in a terminal window and pulls out a blue fish. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Snorkelling](animations/snorkel.png) | **Snorkelling**<br>`snorkel` | Swims through the box with goggles and snorkel. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Building a snowman](animations/snow.png) | **Building a snowman**<br>`snow` | Builds a snowman while it snows. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Growing a crate tree](animations/garden.png) | **Growing a crate tree**<br>`garden` | Waters a seedling that grows into a tree with crates on it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Toasting a marshmallow](animations/campfire.png) | **Toasting a marshmallow**<br>`campfire` | Toasts a marshmallow over a small fire and eats it. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![Digging for treasure](animations/treasure.png) | **Digging for treasure**<br>`treasure` | Walks to the right spot, digs up a chest and holds up a gem. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![A snail friend](animations/snail.png) | **A snail friend**<br>`snail` | Waves at a snail and goes some of the way with it. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |
| ![A tiny visitor](animations/babycrab.png) | **A tiny visitor**<br>`babycrab` | Gets a visit from a tiny blue crab and likes it at once. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/outdoors.js](../webview/animations/special/outdoors.js) |

### Up in the air

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Floating with a balloon](animations/balloon.png) | **Floating with a balloon**<br>`balloon` | Is carried off by a balloon and set down again. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Jetpack flight](animations/jetpack.png) | **Jetpack flight**<br>`jetpack` | Flies through the box with a jetpack. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Parachute jump](animations/parachute.png) | **Parachute jump**<br>`parachute` | Shoots up to the top of the box and sails down on a parachute. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.6 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Trampoline](animations/trampoline.png) | **Trampoline**<br>`trampoline` | Bounces on a trampoline, a little higher each time. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Fireworks](animations/fireworks.png) | **Fireworks**<br>`fireworks` | Watches fireworks and cheers. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Paper plane chase](animations/paperplane.png) | **Paper plane chase**<br>`paperplane` | Throws a paper plane and runs after it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Abducted!](animations/ufo.png) | **Abducted!**<br>`ufo` | Is pulled up by the beam of a UFO, which then lets him go. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Meditating](animations/levitate.png) | **Meditating**<br>`levitate` | Floats above the ground with his eyes closed, in a ring of lights. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/sky.js](../webview/animations/special/sky.js) |
| ![Stargazing](animations/telescope.png) | **Stargazing**<br>`telescope` | Looks through a telescope and sees a shooting star. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/sky.js](../webview/animations/special/sky.js) |

### Sport

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Lifting weights](animations/weights.png) | **Lifting weights**<br>`weights` | Lifts a barbell over his head again and again. | Every 1 to 5 minutes, or Do a Trick in the menu | 4.2 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Push-ups with a passenger](animations/pushups.png) | **Push-ups with a passenger**<br>`pushups` | Does push-ups with a tiny crab on his back, in the end with one claw. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.6 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Skateboarding](animations/skate.png) | **Skateboarding**<br>`skate` | Rides a skateboard to the other side and back, with a jump. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Running from a seagull](animations/scuttle.png) | **Running from a seagull**<br>`scuttle` | Runs from a seagull that wants his chip. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.6 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Playing football](animations/soccer.png) | **Playing football**<br>`soccer` | Dribbles a football, shoots and celebrates. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Shooting hoops](animations/basketball.png) | **Shooting hoops**<br>`basketball` | Bounces a basketball and throws it into the hoop. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.6 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Skipping rope](animations/jumprope.png) | **Skipping rope**<br>`jumprope` | Skips rope. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/sport.js](../webview/animations/special/sport.js) |
| ![Boxing practice](animations/boxing.png) | **Boxing practice**<br>`boxing` | Hits a punching bag with red gloves. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/sport.js](../webview/animations/special/sport.js) |

### Music and art

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Listening to music](animations/headphones.png) | **Listening to music**<br>`headphones` | Bobs to the music in big headphones. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.2 s | [special/music.js](../webview/animations/special/music.js) |
| ![Drum solo](animations/drums.png) | **Drum solo**<br>`drums` | Plays a solo on two drums and a cymbal. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/music.js](../webview/animations/special/music.js) |
| ![Playing guitar](animations/guitar.png) | **Playing guitar**<br>`guitar` | Plays a blue guitar and sings along. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/music.js](../webview/animations/special/music.js) |
| ![Painting](animations/paint.png) | **Painting**<br>`paint` | Paints himself by the sea and is proud of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/music.js](../webview/animations/special/music.js) |

### Horror

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Something in the water](animations/shark.png) | **Something in the water**<br>`shark` | Paddles on the sea until something with a lot of teeth comes up below him. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![A ghost out of the television](animations/tvghost.png) | **A ghost out of the television**<br>`tvghost` | Watches static on an old television until a long-haired ghost climbs out of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![A shadow behind the curtain](animations/shower.png) | **A shadow behind the curtain**<br>`shower` | Casts a menacing shadow on a shower curtain, but only holds a back brush. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![A balloon from the drain](animations/stormdrain.png) | **A balloon from the drain**<br>`stormdrain` | Follows his paper boat to a drain in the rain, where something grins at him and offers a red balloon. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![Two at the end of the corridor](animations/twins.png) | **Two at the end of the corridor**<br>`twins` | Stands twice at the end of a hotel corridor, a little closer each time the lights go out. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![An axe through the door](animations/axe.png) | **An axe through the door**<br>`axe` | Chops a hole into a door and looks through it with a wide grin. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.2 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![Rising from the coffin](animations/vampire.png) | **Rising from the coffin**<br>`vampire` | Rises from a coffin, spreads his cape and flies off to the moon as a bat. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![Full moon](animations/werewolf.png) | **Full moon**<br>`werewolf` | Turns into a howling furry beast as soon as the full moon is out. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![Dancing with the undead](animations/zombies.png) | **Dancing with the undead**<br>`zombies` | Dances on a graveyard at night with the crabs that have just come out of the ground. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![More and more crows](animations/crows.png) | **More and more crows**<br>`crows` | Sits below two power lines on which more and more black birds gather. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/horror.js](../webview/animations/special/horror.js) |
| ![It is alive!](animations/monster.png) | **It is alive!**<br>`monster` | Is woken by two bolts of lightning in a laboratory, green and with a flat head. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/horror.js](../webview/animations/special/horror.js) |

### Science fiction

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Duel with glowing swords](animations/glowswords.png) | **Duel with glowing swords**<br>`glowswords` | Crosses a blue glowing sword with the red one of a dark opponent. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![A bicycle across the moon](animations/moonbike.png) | **A bicycle across the moon**<br>`moonbike` | Cycles past the full moon with somebody small in the basket. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Dodging in slow motion](animations/bullets.png) | **Dodging in slow motion**<br>`bullets` | Leans back in a long coat while bullets fly over him in slow motion. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Seeing the code](animations/coderain.png) | **Seeing the code**<br>`coderain` | Puts on dark glasses, sees the green code everywhere and becomes part of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Red or blue?](animations/pills.png) | **Red or blue?**<br>`pills` | Weighs up a blue and a red pill and takes the red one. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![The black slab](animations/monolith.png) | **The black slab**<br>`monolith` | Gathers with others around a black slab until the sun rises exactly above it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![From bone to spaceship](animations/bonecut.png) | **From bone to spaceship**<br>`bonecut` | Throws a bone into the air, and it turns into a spaceship. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Three-legged invaders](animations/tripods.png) | **Three-legged invaders**<br>`tripods` | Meets a machine on three legs that sets a house on fire with its heat ray. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![A car through time](animations/timecar.png) | **A car through time**<br>`timecar` | Drives a silver car into a stroke of lightning at the clock tower and leaves only burning tracks. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![One last claw up](animations/moltenclaw.png) | **One last claw up**<br>`moltenclaw` | Goes down as a metal crab in molten steel, with one last claw up. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Faster than light](animations/hyperspace.png) | **Faster than light**<br>`hyperspace` | Pulls a lever in the cockpit, and the stars turn into lines. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Beaming up](animations/beamup.png) | **Beaming up**<br>`beamup` | Dissolves into sparks with two of the crew and is put together again. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![What lives under the dunes](animations/sandworm.png) | **What lives under the dunes**<br>`sandworm` | Walks through the desert until a giant worm rises from the sand. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![At the edge of a black hole](animations/blackhole.png) | **At the edge of a black hole**<br>`blackhole` | Circles a black hole and its glowing ring in a tiny capsule. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![A shadow over the city](animations/mothership.png) | **A shadow over the city**<br>`mothership` | Runs through the city while a huge saucer fires its beam at it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Two suns go down](animations/twosuns.png) | **Two suns go down**<br>`twosuns` | Looks over the desert while two suns set. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Inside a giant robot](animations/mech.png) | **Inside a giant robot**<br>`mech` | Steers a giant robot from its chest and punches with its red fists. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/scifi.js](../webview/animations/special/scifi.js) |
| ![Race on the grid](animations/lightcycles.png) | **Race on the grid**<br>`lightcycles` | Races a blue rider on a grid, both leaving a wall behind them, and hits one. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/scifi.js](../webview/animations/special/scifi.js) |

### Fantasy and fairy tales

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![The ring and the mountain of fire](animations/volcanoring.png) | **The ring and the mountain of fire**<br>`volcanoring` | Carries a golden ring up a volcano, drops it in and runs from what happens next. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Past the burning eye](animations/fieryeye.png) | **Past the burning eye**<br>`fieryeye` | Sneaks past a tower with a burning eye and lies flat whenever it looks at him. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Nobody gets past the wizard](animations/bridge.png) | **Nobody gets past the wizard**<br>`bridge` | Stops a fiery demon on a narrow bridge with his wizard's staff. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![The sword in the stone](animations/swordstone.png) | **The sword in the stone**<br>`swordstone` | Pulls at a sword in a stone until it comes out and shines. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![After the golden bug](animations/broombug.png) | **After the golden bug**<br>`broombug` | Chases a shiny golden beetle on a flying broom. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Two wands, one spark](animations/wandduel.png) | **Two wands, one spark**<br>`wandduel` | Duels with a wizard in green, until one of the two wands gives way. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Straight through the wall](animations/platform.png) | **Straight through the wall**<br>`platform` | Pushes his trolley straight at a brick wall and is gone. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Riding a dragon](animations/dragonride.png) | **Riding a dragon**<br>`dragonride` | Flies through the box on the back of a dragon that breathes fire. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Winter behind the wardrobe](animations/wardrobe.png) | **Winter behind the wardrobe**<br>`wardrobe` | Opens a wardrobe and finds a snowy forest with a lantern behind the coats. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Home before midnight](animations/pumpkincoach.png) | **Home before midnight**<br>`pumpkincoach` | Turns a pumpkin into a coach, which lasts exactly until midnight. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Rubbing a magic lamp](animations/genie.png) | **Rubbing a magic lamp**<br>`genie` | Rubs a lamp and wishes for a crate from the spirit that comes out. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![Flying carpet by night](animations/carpet.png) | **Flying carpet by night**<br>`carpet` | Sails through the night on a flying carpet, in a white turban. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![A grin without a cat](animations/grin.png) | **A grin without a cat**<br>`grin` | Meets a striped cat in a tree that disappears except for its grin. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |
| ![A house in the whirlwind](animations/twister.png) | **A house in the whirlwind**<br>`twister` | Is whirled around by a tornado, together with a house and a cow. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/fantasy.js](../webview/animations/special/fantasy.js) |

### Adventure and monsters

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Running from a rolling boulder](animations/boulder.png) | **Running from a rolling boulder**<br>`boulder` | Runs from a huge rolling boulder and nearly loses his hat. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![Swapping the golden idol](animations/idol.png) | **Swapping the golden idol**<br>`idol` | Swaps a golden idol for a bag of sand, and the temple falls down anyway. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![A red line across the map](animations/redline.png) | **A red line across the map**<br>`redline` | Flies across an old map with a red line behind him. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![Arriving in style](animations/sinkingboat.png) | **Arriving in style**<br>`sinkingboat` | Stands proudly on the mast of a sinking boat and steps onto the pier just in time. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![Stranded with a ball](animations/island.png) | **Stranded with a ball**<br>`island` | Lives on a tiny island with a ball for company until a sail appears. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![Ripples in the glass](animations/dinosaur.png) | **Ripples in the glass**<br>`dinosaur` | Sees rings in his glass of water, and then what makes them. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![A house on balloons](animations/balloonhouse.png) | **A house on balloons**<br>`balloonhouse` | Travels in a house that hangs from a hundred balloons. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![The submarine and the giant squid](animations/submarine.png) | **The submarine and the giant squid**<br>`submarine` | Meets a giant squid in his yellow submarine and gives it an electric shock. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![A rocket for the moon](animations/moonface.png) | **A rocket for the moon**<br>`moonface` | Lands his rocket in the eye of the man in the moon. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![Showdown at noon](animations/showdown.png) | **Showdown at noon**<br>`showdown` | Faces an outlaw at noon, stares, draws, and has a flag that says BANG. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![On top of the tower](animations/skyscraper.png) | **On top of the tower**<br>`skyscraper` | Stands on top of a skyscraper as a giant and swats at planes. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![A giant in the city](animations/kaiju.png) | **A giant in the city**<br>`kaiju` | Tramples through a city as a giant and sets a tower on fire with his beam. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |
| ![Sharing a boat with a tiger](animations/lifeboat.png) | **Sharing a boat with a tiger**<br>`lifeboat` | Shares a lifeboat with a tiger, which goes better than expected. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/adventure.js](../webview/animations/special/adventure.js) |

### Superheroes

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Changing in the phone box](animations/phonebox.png) | **Changing in the phone box**<br>`phonebox` | Goes into a phone box in tie and glasses and comes out with a cape. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/heroes.js](../webview/animations/special/heroes.js) |
| ![A signal in the night sky](animations/searchlight.png) | **A signal in the night sky**<br>`searchlight` | Sees the sign of a crab in the night sky and appears on a roof in a dark cowl. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/heroes.js](../webview/animations/special/heroes.js) |
| ![You would not like him angry](animations/greenrage.png) | **You would not like him angry**<br>`greenrage` | Gets angrier and angrier until he is big, green and out of his shirt. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/heroes.js](../webview/animations/special/heroes.js) |
| ![Only for the worthy](animations/thunderhammer.png) | **Only for the worthy**<br>`thunderhammer` | Cannot lift the hammer, until he can, and lightning strikes. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/heroes.js](../webview/animations/special/heroes.js) |
| ![A suit that comes flying](animations/ironsuit.png) | **A suit that comes flying**<br>`ironsuit` | Lets a suit of armour fly to him piece by piece and takes off in it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/heroes.js](../webview/animations/special/heroes.js) |
| ![One snap, half of them gone](animations/dust.png) | **One snap, half of them gone**<br>`dust` | Watches a crab with a golden claw snap, and half of the others turn to dust. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/heroes.js](../webview/animations/special/heroes.js) |
| ![The team assembles](animations/team.png) | **The team assembles**<br>`team` | Lands in the middle of four heroes who pose in front of an explosion. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/heroes.js](../webview/animations/special/heroes.js) |

### Thriller and mystery

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Hanging above the lasers](animations/vault.png) | **Hanging above the lasers**<br>`vault` | Hangs on a rope between lasers and takes a chip without touching the floor. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Which wire?](animations/wires.png) | **Which wire?**<br>`wires` | Sweats over a bomb with three wires and stops the clock at one second. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![It is all connected](animations/redstring.png) | **It is all connected**<br>`redstring` | Connects all the notes on a pinboard with red string and is sure of it now. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![A detective in the dark](animations/noir.png) | **A detective in the dark**<br>`noir` | Broods as a detective in black and white behind the blinds while lightning flashes outside. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![The usual line-up](animations/lineup.png) | **The usual line-up**<br>`lineup` | Stands in a police line-up with four other crabs, and the arrow points at him. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![What is in the case?](animations/suitcase.png) | **What is in the case?**<br>`suitcase` | Opens a briefcase with a partner in a suit, and something golden shines out of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Chess against the reaper](animations/chessdeath.png) | **Chess against the reaper**<br>`chessdeath` | Plays chess on the beach against a hooded figure with a scythe. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Is this a dream?](animations/spinningtop.png) | **Is this a dream?**<br>`spinningtop` | Spins a metal top to find out whether he is dreaming. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![A city that folds over](animations/foldingcity.png) | **A city that folds over**<br>`foldingcity` | Watches the end of the street fold up and over his head. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Red light, green light](animations/redlight.png) | **Red light, green light**<br>`redlight` | Runs for the finish on green and freezes on red, which not everybody manages. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Falling into the spiral](animations/spiral.png) | **Falling into the spiral**<br>`spiral` | Falls into a turning spiral and gets smaller and smaller. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Chased by a crop duster](animations/cropduster.png) | **Chased by a crop duster**<br>`cropduster` | Is chased through a corn field by a low biplane. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |
| ![Fairy lights with a message](animations/wallletters.png) | **Fairy lights with a message**<br>`wallletters` | Reads a message from the fairy lights on the wall: RUN. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/thriller.js](../webview/animations/special/thriller.js) |

### More from the cinema

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Arms wide at the bow](animations/shipbow.png) | **Arms wide at the bow**<br>`shipbow` | Stands at the bow of a ship at sunset with his arms wide, held by somebody. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Meeting an iceberg](animations/iceberg.png) | **Meeting an iceberg**<br>`iceberg` | Sails into an iceberg and floats on a door in the end. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Singing in the rain](animations/singingrain.png) | **Singing in the rain**<br>`singingrain` | Sings in the rain with an umbrella and swings around a lamp post. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![One noodle for two](animations/spaghetti.png) | **One noodle for two**<br>`spaghetti` | Shares a plate of spaghetti by candlelight and gets to the same noodle from the other end. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![He just kept running](animations/longrun.png) | **He just kept running**<br>`longrun` | Runs across the whole country, grows a beard and is followed by more and more others. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Saying it with cards](animations/cuecards.png) | **Saying it with cards**<br>`cuecards` | Stands at the door in the snow and says it with cards. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![A song under the window](animations/boombox.png) | **A song under the window**<br>`boombox` | Holds a big radio up to a window until somebody opens it. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![The big lift](animations/lift.png) | **The big lift**<br>`lift` | Catches his partner at a run and lifts her above his head. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Saturday night](animations/disco.png) | **Saturday night**<br>`disco` | Dances in a white suit on a glowing floor under a mirror ball. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![The same morning again](animations/alarmclock.png) | **The same morning again**<br>`alarmclock` | Wakes up at six again and again, on the same day. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.8 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Hanging from the big clock](animations/clockhang.png) | **Hanging from the big clock**<br>`clockhang` | Hangs from the hand of a big clock high above the street, in black and white. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Three, two, one, film](animations/leader.png) | **Three, two, one, film**<br>`leader` | Counts down like the start of an old film and steps through the curtain. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![The crab roars](animations/roar.png) | **The crab roars**<br>`roar` | Roars out of a golden frame like the beginning of a film. | Every 1 to 5 minutes, or Do a Trick in the menu | 5.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Down on an umbrella](animations/nanny.png) | **Down on an umbrella**<br>`nanny` | Floats down on an umbrella, with a hat and a carpet bag. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Everybody on the couch](animations/couch.png) | **Everybody on the couch**<br>`couch` | Rushes to the couch with three others, and there is one seat too few. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Cooking in the desert](animations/camper.png) | **Cooking in the desert**<br>`camper` | Cooks something purple in a camper in the desert. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Up all the steps](animations/stairs.png) | **Up all the steps**<br>`stairs` | Runs up a long flight of stairs in the morning and throws his claws up. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![One kick at sunset](animations/cranekick.png) | **One kick at sunset**<br>`cranekick` | Balances on a post at sunset and breaks a board with one kick. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/cinema.js](../webview/animations/special/cinema.js) |
| ![Riding a bomb](animations/bombride.png) | **Riding a bomb**<br>`bombride` | Rides a falling bomb labelled BUG like a rodeo bull, and it does not go off. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/cinema.js](../webview/animations/special/cinema.js) |

### Video games

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Eating his way through the maze](animations/muncher.png) | **Eating his way through the maze**<br>`muncher` | Eats his way through a maze, chased by three bugs, until he chases them. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/games.js](../webview/animations/special/games.js) |
| ![Bugs from outer space](animations/invaders.png) | **Bugs from outer space**<br>`invaders` | Shoots at rows of bugs that come down from space. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/games.js](../webview/animations/special/games.js) |
| ![Table tennis with two lines](animations/pong.png) | **Table tennis with two lines**<br>`pong` | Plays a match against a blue crab with two lines and a square ball. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![The snake gets longer](animations/snakegame.png) | **The snake gets longer**<br>`snakegame` | Is what the snake wants to eat, and hides again each time. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/games.js](../webview/animations/special/games.js) |
| ![Jump, hit, collect](animations/platformer.png) | **Jump, hit, collect**<br>`platformer` | Jumps against a block for coins, over a bug and to the flag. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/games.js](../webview/animations/special/games.js) |
| ![Alone among the rocks](animations/asteroids.png) | **Alone among the rocks**<br>`asteroids` | Shoots rocks into pieces from a tiny ship drawn in white lines. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![Jumping over barrels](animations/barrels.png) | **Jumping over barrels**<br>`barrels` | Climbs up to a big crab that rolls barrels at him. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![Why did the crab cross the road?](animations/roadcrossing.png) | **Why did the crab cross the road?**<br>`roadcrossing` | Hops across three lanes of traffic. | Every 1 to 5 minutes, or Do a Trick in the menu | 6 s | [special/games.js](../webview/animations/special/games.js) |
| ![Racing into the sunset](animations/racer.png) | **Racing into the sunset**<br>`racer` | Races along a winding road into a striped sunset. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![Round one, fight!](animations/fighting.png) | **Round one, fight!**<br>`fighting` | Wins a fight against a blue crab, with bars above and a K.O. at the end. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/games.js](../webview/animations/special/games.js) |
| ![Dancing by the arrows](animations/arrows.png) | **Dancing by the arrows**<br>`arrows` | Dances to the arrows that come up on the screen. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![The claw decides](animations/clawmachine.png) | **The claw decides**<br>`clawmachine` | Is picked out of a machine full of toy crabs. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![Falling forever](animations/portals.png) | **Falling forever**<br>`portals` | Falls into a blue hole in the floor and out of an orange one in the ceiling, again and again. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/games.js](../webview/animations/special/games.js) |
| ![A wild bug appears](animations/rpg.png) | **A wild bug appears**<br>`rpg` | Runs into a wild bug and chooses FIX. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.8 s | [special/games.js](../webview/animations/special/games.js) |

### Mascots and other guests

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Someone digs up through the floor](animations/gopher.png) | **Someone digs up through the floor**<br>`gopher` | Gets a visit from the blue gopher next door, who digs up through the floor. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![The fastest sledge on the ice](animations/penguin.png) | **The fastest sledge on the ice**<br>`penguin` | Rides across the ice on a penguin that slides on its belly. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![A whale with a load of crates](animations/whale.png) | **A whale with a load of crates**<br>`whale` | Travels on a whale that carries a stack of crates. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![A shower from the elephant](animations/elephant.png) | **A shower from the elephant**<br>`elephant` | Is given a shower by a blue elephant that drinks from a database. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![Hugged by a snake](animations/python.png) | **Hugged by a snake**<br>`python` | Is hugged by a blue and yellow snake. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![A turtle that draws](animations/turtle.png) | **A turtle that draws**<br>`turtle` | Tells a turtle to go, and it draws a star. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.8 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![No connection, so run](animations/cactusrun.png) | **No connection, so run**<br>`cactusrun` | Rides a small dinosaur over cacti because the connection is gone. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![A picture with the neighbours](animations/groupphoto.png) | **A picture with the neighbours**<br>`groupphoto` | Squeezes into a group picture with a gopher, a penguin, an elephant and a duck. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![The cat helps with the code](animations/catkeyboard.png) | **The cat helps with the code**<br>`catkeyboard` | Watches a cat walk over the keyboard and lie down in the middle of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/mascots.js](../webview/animations/special/mascots.js) |
| ![The very first bug](animations/firstbug.png) | **The very first bug**<br>`firstbug` | Pulls a moth out of a huge old computer and tapes it into the logbook. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/mascots.js](../webview/animations/special/mascots.js) |

### Programmer jokes

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Will it hit the corner?](animations/screensaver.png) | **Will it hit the corner?**<br>`screensaver` | Drifts across a black screen and changes colour until he hits a corner exactly. | Every 1 to 5 minutes, or Do a Trick in the menu | 8 s | [special/code.js](../webview/animations/special/code.js) |
| ![One, two, four, eight, too many](animations/forkbomb.png) | **One, two, four, eight, too many**<br>`forkbomb` | Doubles himself again and again until CTRL C. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/code.js](../webview/animations/special/code.js) |
| ![No garbage collector needed](animations/garbagetruck.png) | **No garbage collector needed**<br>`garbagetruck` | Drops his crates himself and sends the garbage collector away. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/code.js](../webview/animations/special/code.js) |
| ![A stack overflow](animations/pancakes.png) | **A stack overflow**<br>`pancakes` | Stacks pancakes higher and higher until the stack overflows on him. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/code.js](../webview/animations/special/code.js) |
| ![Everything is under control](animations/finefire.png) | **Everything is under control**<br>`finefire` | Has a coffee in a burning server room and finds everything OK. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/code.js](../webview/animations/special/code.js) |

### Art, history and science

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![A painting full of panic](animations/scream.png) | **A painting full of panic**<br>`scream` | Holds his face and screams on a bridge under a wavy orange sky. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![The great wave](animations/greatwave.png) | **The great wave**<br>`greatwave` | Sits in a boat below a huge woodcut wave. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![The sky begins to swirl](animations/starrynight.png) | **The sky begins to swirl**<br>`starrynight` | Stands under a painted night sky that slowly swirls. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![Two claws almost touch](animations/creation.png) | **Two claws almost touch**<br>`creation` | Stretches out a claw on a ceiling painting until it nearly touches another one. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![Four times the same crab](animations/popart.png) | **Four times the same crab**<br>`popart` | Hangs on the wall four times in loud colours that keep changing. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![One small step for a crab](animations/moonlanding.png) | **One small step for a crab**<br>`moonlanding` | Lands on the moon, gets out and plants a flag. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![Stone heads that look away](animations/stoneheads.png) | **Stone heads that look away**<br>`stoneheads` | Walks past stone heads that look at him only while he looks away. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![An apple and an idea](animations/apple.png) | **An apple and an idea**<br>`apple` | Sits under a tree, is hit by an apple and has an idea. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![Both at once until somebody looks](animations/catbox.png) | **Both at once until somebody looks**<br>`catbox` | Wonders about the cat in a closed box, opens it, and she is fine. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![Sooner or later everything is a crab](animations/evolution.png) | **Sooner or later everything is a crab**<br>`evolution` | Shows how a fish became a crab, and that this is the end of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![Something falls out of the sky](animations/meteor.png) | **Something falls out of the sky**<br>`meteor` | Watches the sky with a long-necked dinosaur until something falls out of it. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![The best photo of the lake monster](animations/lakemonster.png) | **The best photo of the lake monster**<br>`lakemonster` | Takes a picture of a lake monster, and it is blurred as always. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![The photo everybody takes](animations/leaningtower.png) | **The photo everybody takes**<br>`leaningtower` | Holds up a leaning tower for the photo. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/museum.js](../webview/animations/special/museum.js) |
| ![A crab taken apart by light](animations/prism.png) | **A crab taken apart by light**<br>`prism` | Sits in a glass prism that turns a beam of light into a rainbow. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/museum.js](../webview/animations/special/museum.js) |

### Music, memes and show

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Four crabs on a zebra crossing](animations/crossing.png) | **Four crabs on a zebra crossing**<br>`crossing` | Walks over a zebra crossing in a row of four. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/show.js](../webview/animations/special/show.js) |
| ![Gliding backwards](animations/moonwalk.png) | **Gliding backwards**<br>`moonwalk` | Glides backwards in a hat and one white glove. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/show.js](../webview/animations/special/show.js) |
| ![Certainly one tall person](animations/trenchcoat.png) | **Certainly one tall person**<br>`trenchcoat` | Tries to get in as one of three crabs in a long coat. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/show.js](../webview/animations/special/show.js) |
| ![Do not touch the crab](animations/knife.png) | **Do not touch the crab**<br>`knife` | Swings a knife at your mouse pointer. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.4 s | [special/show.js](../webview/animations/special/show.js) |
| ![Leaving a rainbow behind](animations/rainbow.png) | **Leaving a rainbow behind**<br>`rainbow` | Flies through space with a rainbow behind him. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/show.js](../webview/animations/special/show.js) |
| ![A ride on the robot vacuum](animations/vacuumride.png) | **A ride on the robot vacuum**<br>`vacuumride` | Rides through the flat on a robot vacuum. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/show.js](../webview/animations/special/show.js) |
| ![Shaken, not stirred](animations/snowglobe.png) | **Shaken, not stirred**<br>`snowglobe` | Stands in a snow globe that somebody shakes. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/show.js](../webview/animations/special/show.js) |
| ![A crab in a crab in a crab](animations/matryoshka.png) | **A crab in a crab in a crab**<br>`matryoshka` | Comes out of a nesting doll, last and smallest. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/show.js](../webview/animations/special/show.js) |
| ![Click, clack, click](animations/cradle.png) | **Click, clack, click**<br>`cradle` | Swings on a string with four others, click, clack. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/show.js](../webview/animations/special/show.js) |
| ![Out of the cannon, into the net](animations/cannon.png) | **Out of the cannon, into the net**<br>`cannon` | Is shot out of a circus cannon and lands in the net. | Every 1 to 5 minutes, or Do a Trick in the menu | 6.5 s | [special/show.js](../webview/animations/special/show.js) |
| ![A sleigh in front of the moon](animations/sleigh.png) | **A sleigh in front of the moon**<br>`sleigh` | Flies past the moon in a sleigh pulled by two crabs with antlers. | Every 1 to 5 minutes, or Do a Trick in the menu | 7.5 s | [special/show.js](../webview/animations/special/show.js) |
| ![Three, two, one on top](animations/pyramid.png) | **Three, two, one on top**<br>`pyramid` | Climbs to the top of a pyramid of six crabs, which holds for a moment. | Every 1 to 5 minutes, or Do a Trick in the menu | 7 s | [special/show.js](../webview/animations/special/show.js) |

## Answers to a click

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Petted](animations/pet.png) | **Petted**<br>`pet` | Enjoys being stroked, with hearts rising. | A click | 1.6 s | [clicks.js](../webview/animations/clicks.js) |
| ![Startled](animations/startle.png) | **Startled**<br>`startle` | Jumps with fright. | A click, and always one that wakes him | 1.2 s | [clicks.js](../webview/animations/clicks.js) |
| ![Giggling](animations/giggle.png) | **Giggling**<br>`giggle` | Giggles and shakes. | A click | 1.5 s | [clicks.js](../webview/animations/clicks.js) |
| ![Pinching back](animations/pinch.png) | **Pinching back**<br>`pinch` | Snaps both claws at you. | A click | 1.4 s | [clicks.js](../webview/animations/clicks.js) |
| ![Spinning](animations/spin.png) | **Spinning**<br>`spin` | Turns a somersault. | A double-click | 0.9 s | [clicks.js](../webview/animations/clicks.js) |
| ![Introducing himself](animations/greet.png) | **Introducing himself**<br>`greet` | Waves with one claw and points at himself with the other. | A click, or Say Hi in the menu | 2 s | [clicks.js](../webview/animations/clicks.js) |
| ![Bashful](animations/bashful.png) | **Bashful**<br>`bashful` | Blushes, closes his eyes and holds his claws to his face. | A click | 1.6 s | [clicks.js](../webview/animations/clicks.js) |
| ![Taking a bow](animations/bow.png) | **Taking a bow**<br>`bow` | Takes off his bowler hat and bows. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Saluting](animations/salute.png) | **Saluting**<br>`salute` | Salutes in a sailor cap. | A click | 1.4 s | [clicks.js](../webview/animations/clicks.js) |
| ![Blowing a raspberry](animations/raspberry.png) | **Blowing a raspberry**<br>`raspberry` | Sticks his tongue out and spits. | A click | 1.4 s | [clicks.js](../webview/animations/clicks.js) |
| ![Flexing](animations/flex.png) | **Flexing**<br>`flex` | Shows off his muscles. | A click | 1.6 s | [clicks.js](../webview/animations/clicks.js) |
| ![High five](animations/highfive.png) | **High five**<br>`highfive` | Claps his claw against your mouse pointer. | A click | 1.3 s | [clicks.js](../webview/animations/clicks.js) |
| ![Wobbling like jelly](animations/squish.png) | **Wobbling like jelly**<br>`squish` | Wobbles between flat and tall like jelly. | A click | 1.4 s | [clicks.js](../webview/animations/clicks.js) |
| ![Puffing himself up](animations/puff.png) | **Puffing himself up**<br>`puff` | Holds his breath and swells up until the air escapes. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Hiding in his shell](animations/shell.png) | **Hiding in his shell**<br>`shell` | Pulls himself into his shell until only two eyes look out of the dark. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Starstruck](animations/starstruck.png) | **Starstruck**<br>`starstruck` | Stares at you with stars in his eyes. | A click | 1.5 s | [clicks.js](../webview/animations/clicks.js) |
| ![Drumming on his belly](animations/bellydrum.png) | **Drumming on his belly**<br>`bellydrum` | Drums on his belly with both claws. | A click | 1.5 s | [clicks.js](../webview/animations/clicks.js) |
| ![Popping confetti](animations/popper.png) | **Popping confetti**<br>`popper` | Pulls a party popper and gets the confetti on his own head. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![A flower for you](animations/flower.png) | **A flower for you**<br>`flower` | Pulls out a pink flower and holds it up to you. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Puzzled](animations/puzzled.png) | **Puzzled**<br>`puzzled` | Scratches his head under a question mark. | A click | 1.5 s | [clicks.js](../webview/animations/clicks.js) |
| ![Static shock](animations/shock.png) | **Static shock**<br>`shock` | Gets an electric shock and flashes black and white. | A click | 1 s | [clicks.js](../webview/animations/clicks.js) |
| ![Glitching](animations/glitch.png) | **Glitching**<br>`glitch` | Falls apart into shifted slices in the wrong colours for a moment. | A click | 1.2 s | [clicks.js](../webview/animations/clicks.js) |
| ![Vanishing act](animations/vanish.png) | **Vanishing act**<br>`vanish` | Dissolves into pixels, is gone, and comes back. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Playing dead](animations/faint.png) | **Playing dead**<br>`faint` | Drops onto his back and checks with one look if you believe it. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Dancing a jig](animations/jig.png) | **Dancing a jig**<br>`jig` | Hops from foot to foot with his claws on his hips. | A click | 1.6 s | [clicks.js](../webview/animations/clicks.js) |
| ![Letting off steam](animations/steam.png) | **Letting off steam**<br>`steam` | Turns red and blows steam out of his ears. | A click | 1.7 s | [clicks.js](../webview/animations/clicks.js) |
| ![Nope](animations/nope.png) | **Nope**<br>`nope` | Crosses his claws and shakes his head under a red cross. | A click | 1.3 s | [clicks.js](../webview/animations/clicks.js) |
| ![Eyes on stalks](animations/goggle.png) | **Eyes on stalks**<br>`goggle` | Has his eyes pop out on long stalks. | A click | 1.4 s | [clicks.js](../webview/animations/clicks.js) |
| ![Standing tall](animations/tiptoe.png) | **Standing tall**<br>`tiptoe` | Stretches up on his toes to get a better look at you. | A click | 1.5 s | [clicks.js](../webview/animations/clicks.js) |
| ![Bright idea](animations/idea.png) | **Bright idea**<br>`idea` | Has a light bulb go on over his head. | A click | 1.6 s | [clicks.js](../webview/animations/clicks.js) |

## Reactions

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Worried about errors](animations/errors.png) | **Worried about errors**<br>`errors` | Stares in horror below a red cross. | The first error in the Problems panel | 3 s | [events/problems.js](../webview/animations/events/problems.js) |
| ![No more errors](animations/errorsFixed.png) | **No more errors**<br>`errorsFixed` | Dances under confetti and a green OK. | The last error is gone | 3.2 s | [events/problems.js](../webview/animations/events/problems.js) |
| ![Planting a commit flag](animations/commit.png) | **Planting a commit flag**<br>`commit` | Rams a green flag into the ground. | A commit | 3 s | [events/git.js](../webview/animations/events/git.js) |
| ![Launching a push](animations/push.png) | **Launching a push**<br>`push` | Launches a rocket and watches it go. | A push | 3 s | [events/git.js](../webview/animations/events/git.js) |
| ![Hauling in a pull](animations/pull.png) | **Hauling in a pull**<br>`pull` | Hauls in a crate on a rope, claw over claw. | A pull brings new commits | 3.2 s | [events/git.js](../webview/animations/events/git.js) |
| ![Untangling a merge conflict](animations/conflict.png) | **Untangling a merge conflict**<br>`conflict` | Sits in tangled yarn and gets angry. | A merge conflict appears | 3.6 s | [events/git.js](../webview/animations/events/git.js) |
| ![Making both sides fit](animations/conflictSolved.png) | **Making both sides fit**<br>`conflictSolved` | Pushes a red and a blue piece together until they are one. | The last merge conflict is gone | 3 s | [events/git.js](../webview/animations/events/git.js) |
| ![Changing hats](animations/branch.png) | **Changing hats**<br>`branch` | Tries three hats, one after the other. | Switching branches | 3 s | [events/git.js](../webview/animations/events/git.js) |
| ![Trying on a breakpoint](animations/breakpointSet.png) | **Trying on a breakpoint**<br>`breakpointSet` | Puts the red dot on as a clown nose. | Setting a breakpoint | 2.4 s | [events/debug.js](../webview/animations/events/debug.js) |
| ![Bug hunt](animations/debugStart.png) | **Bug hunt**<br>`debugStart` | Swings a net at a bug that jumps out of the computer. | Starting the debugger | 3.4 s | [events/debug.js](../webview/animations/events/debug.js) |
| ![Hit a breakpoint](animations/breakpoint.png) | **Hit a breakpoint**<br>`breakpoint` | Holds up a big stop sign. | The debugger stops at a breakpoint | 2.8 s | [events/debug.js](../webview/animations/events/debug.js) |
| ![Putting the bug in a jar](animations/debugStop.png) | **Putting the bug in a jar**<br>`debugStop` | Shuts the bug in a jar and puts the lid on. | The debugger ends | 3 s | [events/debug.js](../webview/animations/events/debug.js) |
| ![Dozing while you are away](animations/dozing.png) | **Dozing while you are away**<br>`dozing` | Sleeps until you are back. | You are away for five minutes | until you are back | [events/session.js](../webview/animations/events/session.js) |
| ![Welcome back](animations/wake.png) | **Welcome back**<br>`wake` | Wakes up with a jump and waves. | You come back | 2.6 s | [events/session.js](../webview/animations/events/session.js) |
| ![Suggesting a stretch](animations/takeBreak.png) | **Suggesting a stretch**<br>`takeBreak` | Has an alarm clock ring over his head, then stretches. | An hour of work without a break | 4 s | [events/session.js](../webview/animations/events/session.js) |
| ![Nodding at a save](animations/nod.png) | **Nodding at a save**<br>`nod` | Nods once. | Saving with the keyboard or menu | 0.9 s | [events/editing.js](../webview/animations/events/editing.js) |
| ![Wary of risky code](animations/riskyWord.png) | **Wary of risky code**<br>`riskyWord` | Sweats and holds up a warning sign. | Typing `unsafe`, `.unwrap()` or `todo!()` in Rust | 2.6 s | [events/editing.js](../webview/animations/events/editing.js) |
| ![Buried in paper](animations/paste.png) | **Buried in paper**<br>`paste` | Is buried under falling paper until it slides away. | 30 or more new lines at once | 3.2 s | [events/editing.js](../webview/animations/events/editing.js) |
| ![Rewinding time](animations/undo.png) | **Rewinding time**<br>`undo` | Turns a clock backwards. | Undoing five times within eight seconds | 3 s | [events/editing.js](../webview/animations/events/editing.js) |
| ![Fast-forward](animations/redo.png) | **Fast-forward**<br>`redo` | Runs ahead below a fast-forward sign. | Redoing five times within eight seconds | 2.6 s | [events/editing.js](../webview/animations/events/editing.js) |
| ![One claw, many cursors](animations/multicursor.png) | **One claw, many cursors**<br>`multicursor` | Is copied by four tiny crabs, claw for claw. | Using three or more cursors | 3.2 s | [events/editing.js](../webview/animations/events/editing.js) |
| ![Checking the crate list](animations/openManifest.png) | **Checking the crate list**<br>`openManifest` | Ticks off a list of crates. | Opening `Cargo.toml` | 3.4 s | [events/files.js](../webview/animations/events/files.js) |
| ![Reading the README](animations/openReadme.png) | **Reading the README**<br>`openReadme` | Reads a book with his glasses on. | Opening a README | 3.4 s | [events/files.js](../webview/animations/events/files.js) |
| ![Not looking at your secrets](animations/secrets.png) | **Not looking at your secrets**<br>`secrets` | Covers his eyes below a padlock and peeks once. | Opening a `.env` file | 3.2 s | [events/files.js](../webview/animations/events/files.js) |
| ![Unpacking a new file](animations/created.png) | **Unpacking a new file**<br>`created` | Takes a fresh page out of a crate. | Creating a file in VS Code | 2.8 s | [events/files.js](../webview/animations/events/files.js) |
| ![Relabelling a box](animations/renamed.png) | **Relabelling a box**<br>`renamed` | Takes the label A off a box and puts on a B. | Renaming a file in VS Code | 2.8 s | [events/files.js](../webview/animations/events/files.js) |
| ![Burying a box](animations/deleted.png) | **Burying a box**<br>`deleted` | Buries a box and puts up a headstone. | Deleting a file in VS Code | 3 s | [events/files.js](../webview/animations/events/files.js) |
| ![Putting on sunglasses](animations/lightTheme.png) | **Putting on sunglasses**<br>`lightTheme` | Is blinded by the sun and puts on sunglasses. | Switching from a dark to a light theme | 3.2 s | [events/theme.js](../webview/animations/events/theme.js) |
| ![Lighting a lantern](animations/darkTheme.png) | **Lighting a lantern**<br>`darkTheme` | Lights a lantern under the moon. | Switching from a light to a dark theme | 3.4 s | [events/theme.js](../webview/animations/events/theme.js) |
| ![A hundred good builds](animations/trophy.png) | **A hundred good builds**<br>`trophy` | Holds up a golden cup with a 100 above it. | Every hundredth successful `cargo build` | 4 s | [events/builds.js](../webview/animations/events/builds.js) |
| ![Testing a propeller cap](animations/gadget.png) | **Testing a propeller cap**<br>`gadget` | Takes off with a propeller cap. | Installing, removing or switching an extension on or off | 3.6 s | [events/extensions.js](../webview/animations/events/extensions.js) |

## Rust commands

### build

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Hammering crates together](animations/build-hammering.png) | **Hammering crates together**<br>`build/hammering` | Hammers a stack of crates together while a gear turns. | `cargo build`, `cargo b` | while it runs | [jobs/cargo/build.js](../webview/animations/jobs/cargo/build.js) |
| ![Laying bricks](animations/build-bricklaying.png) | **Laying bricks**<br>`build/bricklaying` | Lays bricks until the wall is up, then starts the next one. | `cargo build`, `cargo b` | while it runs | [jobs/cargo/build.js](../webview/animations/jobs/cargo/build.js) |
| ![Working the crane](animations/build-crane.png) | **Working the crane**<br>`build/crane` | Pulls the lever of a crane that moves a crate over and sets it down. | `cargo build`, `cargo b` | while it runs | [jobs/cargo/build.js](../webview/animations/jobs/cargo/build.js) |
| ![Welding a frame](animations/build-welding.png) | **Welding a frame**<br>`build/welding` | Welds a frame behind a mask, with sparks flying. | `cargo build`, `cargo b` | while it runs | [jobs/cargo/build.js](../webview/animations/jobs/cargo/build.js) |
| ![Running the conveyor belt](animations/build-conveyor.png) | **Running the conveyor belt**<br>`build/conveyor` | Waves in crates on a conveyor belt, with a machine running behind him. | `cargo build`, `cargo b` | while it runs | [jobs/cargo/build.js](../webview/animations/jobs/cargo/build.js) |

### run

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Jogging](animations/run-jogging.png) | **Jogging**<br>`run/jogging` | Jogs on the spot with the wind behind him. | `cargo run`, `cargo r` | while it runs | [jobs/cargo/run.js](../webview/animations/jobs/cargo/run.js) |
| ![Riding a unicycle](animations/run-unicycle.png) | **Riding a unicycle**<br>`run/unicycle` | Keeps his balance on a unicycle. | `cargo run`, `cargo r` | while it runs | [jobs/cargo/run.js](../webview/animations/jobs/cargo/run.js) |
| ![Running in a wheel](animations/run-hamsterwheel.png) | **Running in a wheel**<br>`run/hamsterwheel` | Runs in a big wheel. | `cargo run`, `cargo r` | while it runs | [jobs/cargo/run.js](../webview/animations/jobs/cargo/run.js) |
| ![Pressing play](animations/run-playbutton.png) | **Pressing play**<br>`run/playbutton` | Presses a play button, which lights up green. | `cargo run`, `cargo r` | while it runs | [jobs/cargo/run.js](../webview/animations/jobs/cargo/run.js) |
| ![Riding a toy train](animations/run-toytrain.png) | **Riding a toy train**<br>`run/toytrain` | Rides a red toy train with its chimney smoking. | `cargo run`, `cargo r` | while it runs | [jobs/cargo/run.js](../webview/animations/jobs/cargo/run.js) |

### test

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Testing in the lab](animations/test-lab.png) | **Testing in the lab**<br>`test/lab` | Shakes a bubbling flask and holds his notes ready. | `cargo test`, `cargo t`, `cargo nextest` | while it runs | [jobs/cargo/test.js](../webview/animations/jobs/cargo/test.js) |
| ![Throwing darts](animations/test-darts.png) | **Throwing darts**<br>`test/darts` | Throws darts at a target. | `cargo test`, `cargo t`, `cargo nextest` | while it runs | [jobs/cargo/test.js](../webview/animations/jobs/cargo/test.js) |
| ![Looking through a microscope](animations/test-microscope.png) | **Looking through a microscope**<br>`test/microscope` | Watches something wriggle under a microscope and is thrilled. | `cargo test`, `cargo t`, `cargo nextest` | while it runs | [jobs/cargo/test.js](../webview/animations/jobs/cargo/test.js) |
| ![Loading weights on a beam](animations/test-loadtest.png) | **Loading weights on a beam**<br>`test/loadtest` | Piles weights on a beam and watches it bend. | `cargo test`, `cargo t`, `cargo nextest` | while it runs | [jobs/cargo/test.js](../webview/animations/jobs/cargo/test.js) |
| ![Waiting for green](animations/test-trafficlight.png) | **Waiting for green**<br>`test/trafficlight` | Waits at a red light and cheers when it turns green. | `cargo test`, `cargo t`, `cargo nextest` | while it runs | [jobs/cargo/test.js](../webview/animations/jobs/cargo/test.js) |

### check

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Looking closely](animations/check-magnifier.png) | **Looking closely**<br>`check/magnifier` | Reads a page line by line through a magnifying glass. | `cargo check`, `cargo c` | while it runs | [jobs/cargo/check.js](../webview/animations/jobs/cargo/check.js) |
| ![Ticking off a list](animations/check-ticklist.png) | **Ticking off a list**<br>`check/ticklist` | Ticks off a list from top to bottom. | `cargo check`, `cargo c` | while it runs | [jobs/cargo/check.js](../webview/animations/jobs/cargo/check.js) |
| ![Going through the scanner](animations/check-scanner.png) | **Going through the scanner**<br>`check/scanner` | Holds still while a green beam scans him. | `cargo check`, `cargo c` | while it runs | [jobs/cargo/check.js](../webview/animations/jobs/cargo/check.js) |
| ![Looking through binoculars](animations/check-binoculars.png) | **Looking through binoculars**<br>`check/binoculars` | Looks left and right through binoculars. | `cargo check`, `cargo c` | while it runs | [jobs/cargo/check.js](../webview/animations/jobs/cargo/check.js) |
| ![Shining a torch around](animations/check-flashlight.png) | **Shining a torch around**<br>`check/flashlight` | Shines a torch up and down. | `cargo check`, `cargo c` | while it runs | [jobs/cargo/check.js](../webview/animations/jobs/cargo/check.js) |

### clippy

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Taking notes](animations/clippy-notes.png) | **Taking notes**<br>`clippy/notes` | Writes things down with his glasses on. | `cargo clippy` | while it runs | [jobs/cargo/clippy.js](../webview/animations/jobs/cargo/clippy.js) |
| ![Marking with a red pen](animations/clippy-redpen.png) | **Marking with a red pen**<br>`clippy/redpen` | Circles one line after another in red and gets angrier. | `cargo clippy` | while it runs | [jobs/cargo/clippy.js](../webview/animations/jobs/cargo/clippy.js) |
| ![Rolling off the lint](animations/clippy-lintroller.png) | **Rolling off the lint**<br>`clippy/lintroller` | Rolls the fluff off his shell. | `cargo clippy` | while it runs | [jobs/cargo/clippy.js](../webview/animations/jobs/cargo/clippy.js) |
| ![Pruning a tree](animations/clippy-pruning.png) | **Pruning a tree**<br>`clippy/pruning` | Cuts a wild tree into shape with shears. | `cargo clippy` | while it runs | [jobs/cargo/clippy.js](../webview/animations/jobs/cargo/clippy.js) |
| ![Showing a yellow card](animations/clippy-referee.png) | **Showing a yellow card**<br>`clippy/referee` | Blows a whistle and shows a yellow card. | `cargo clippy` | while it runs | [jobs/cargo/clippy.js](../webview/animations/jobs/cargo/clippy.js) |

### clean

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Sweeping up](animations/clean-broom.png) | **Sweeping up**<br>`clean/broom` | Sweeps up dust. | `cargo clean` | while it runs | [jobs/cargo/clean.js](../webview/animations/jobs/cargo/clean.js) |
| ![Mopping the floor](animations/clean-mop.png) | **Mopping the floor**<br>`clean/mop` | Mops the floor, with a bucket next to him. | `cargo clean` | while it runs | [jobs/cargo/clean.js](../webview/animations/jobs/cargo/clean.js) |
| ![Vacuuming](animations/clean-vacuum.png) | **Vacuuming**<br>`clean/vacuum` | Lets a red vacuum cleaner swallow the dust. | `cargo clean` | while it runs | [jobs/cargo/clean.js](../webview/animations/jobs/cargo/clean.js) |
| ![Taking a bath](animations/clean-bathtub.png) | **Taking a bath**<br>`clean/bathtub` | Sits in a bathtub full of foam. | `cargo clean` | while it runs | [jobs/cargo/clean.js](../webview/animations/jobs/cargo/clean.js) |
| ![Throwing paper in the bin](animations/clean-trashbin.png) | **Throwing paper in the bin**<br>`clean/trashbin` | Throws balls of paper into a bin that opens its lid. | `cargo clean` | while it runs | [jobs/cargo/clean.js](../webview/animations/jobs/cargo/clean.js) |

### new

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Unpacking a seedling](animations/new-sprout.png) | **Unpacking a seedling**<br>`new/sprout` | Opens a crate and a plant grows out of it. | `cargo new`, `cargo init` | while it runs | [jobs/cargo/new.js](../webview/animations/jobs/cargo/new.js) |
| ![Watching an egg hatch](animations/new-hatching.png) | **Watching an egg hatch**<br>`new/hatching` | Watches an egg crack until a baby crab looks out. | `cargo new`, `cargo init` | while it runs | [jobs/cargo/new.js](../webview/animations/jobs/cargo/new.js) |
| ![Unrolling a blueprint](animations/new-blueprint.png) | **Unrolling a blueprint**<br>`new/blueprint` | Unrolls a blueprint. | `cargo new`, `cargo init` | while it runs | [jobs/cargo/new.js](../webview/animations/jobs/cargo/new.js) |
| ![Planting the first flag](animations/new-firstflag.png) | **Planting the first flag**<br>`new/firstflag` | Rams a red flag into empty ground. | `cargo new`, `cargo init` | while it runs | [jobs/cargo/new.js](../webview/animations/jobs/cargo/new.js) |
| ![Opening a present](animations/new-giftbox.png) | **Opening a present**<br>`new/giftbox` | Opens a present and confetti comes out. | `cargo new`, `cargo init` | while it runs | [jobs/cargo/new.js](../webview/animations/jobs/cargo/new.js) |

### add

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Catching a crate](animations/add-catching.png) | **Catching a crate**<br>`add/catching` | Catches a crate that falls from above. | `cargo add` | while it runs | [jobs/cargo/add.js](../webview/animations/jobs/cargo/add.js) |
| ![Fitting the missing piece](animations/add-puzzle.png) | **Fitting the missing piece**<br>`add/puzzle` | Puts the missing piece into a puzzle. | `cargo add` | while it runs | [jobs/cargo/add.js](../webview/animations/jobs/cargo/add.js) |
| ![Stacking blocks](animations/add-tower.png) | **Stacking blocks**<br>`add/tower` | Stacks coloured blocks into a tower. | `cargo add` | while it runs | [jobs/cargo/add.js](../webview/animations/jobs/cargo/add.js) |
| ![Filling a shopping cart](animations/add-shoppingcart.png) | **Filling a shopping cart**<br>`add/shoppingcart` | Fills a shopping cart with crates. | `cargo add` | while it runs | [jobs/cargo/add.js](../webview/animations/jobs/cargo/add.js) |
| ![Pulling a crate in with a magnet](animations/add-plusmagnet.png) | **Pulling a crate in with a magnet**<br>`add/plusmagnet` | Pulls in a crate with a magnet, under a big plus. | `cargo add` | while it runs | [jobs/cargo/add.js](../webview/animations/jobs/cargo/add.js) |

### remove

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Tossing a crate away](animations/remove-toss.png) | **Tossing a crate away**<br>`remove/toss` | Flings a crate out of the picture. | `cargo remove`, `cargo rm`, `cargo uninstall` | while it runs | [jobs/cargo/remove.js](../webview/animations/jobs/cargo/remove.js) |
| ![Shredding paper](animations/remove-shredder.png) | **Shredding paper**<br>`remove/shredder` | Feeds a page into the shredder. | `cargo remove`, `cargo rm`, `cargo uninstall` | while it runs | [jobs/cargo/remove.js](../webview/animations/jobs/cargo/remove.js) |
| ![Rubbing it out](animations/remove-eraser.png) | **Rubbing it out**<br>`remove/eraser` | Rubs out a green block with an eraser. | `cargo remove`, `cargo rm`, `cargo uninstall` | while it runs | [jobs/cargo/remove.js](../webview/animations/jobs/cargo/remove.js) |
| ![Opening a trapdoor](animations/remove-trapdoor.png) | **Opening a trapdoor**<br>`remove/trapdoor` | Pulls a lever and drops a crate through a trapdoor. | `cargo remove`, `cargo rm`, `cargo uninstall` | while it runs | [jobs/cargo/remove.js](../webview/animations/jobs/cargo/remove.js) |
| ![Making a crate disappear](animations/remove-poof.png) | **Making a crate disappear**<br>`remove/poof` | Points a wand at a crate, which goes up in smoke. | `cargo remove`, `cargo rm`, `cargo uninstall` | while it runs | [jobs/cargo/remove.js](../webview/animations/jobs/cargo/remove.js) |

### update

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Turning the update arrows](animations/update-arrows.png) | **Turning the update arrows**<br>`update/arrows` | Turns two arrows in a circle above his head. | `cargo update`, `cargo fetch` | while it runs | [jobs/cargo/update.js](../webview/animations/jobs/cargo/update.js) |
| ![Swapping an old gear](animations/update-gearswap.png) | **Swapping an old gear**<br>`update/gearswap` | Lets a worn gear drop out and puts in a golden one. | `cargo update`, `cargo fetch` | while it runs | [jobs/cargo/update.js](../webview/animations/jobs/cargo/update.js) |
| ![Painting a wall](animations/update-paintroller.png) | **Painting a wall**<br>`update/paintroller` | Paints a grey wall green. | `cargo update`, `cargo fetch` | while it runs | [jobs/cargo/update.js](../webview/animations/jobs/cargo/update.js) |
| ![Tearing off the calendar](animations/update-calendar.png) | **Tearing off the calendar**<br>`update/calendar` | Tears page after page off a calendar. | `cargo update`, `cargo fetch` | while it runs | [jobs/cargo/update.js](../webview/animations/jobs/cargo/update.js) |
| ![Listening with a satellite dish](animations/update-satellite.png) | **Listening with a satellite dish**<br>`update/satellite` | Receives signals with a satellite dish. | `cargo update`, `cargo fetch` | while it runs | [jobs/cargo/update.js](../webview/animations/jobs/cargo/update.js) |

### doc

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Writing by hand](animations/doc-writing.png) | **Writing by hand**<br>`doc/writing` | Writes in a book by hand. | `cargo doc`, `cargo d` | while it runs | [jobs/cargo/doc.js](../webview/animations/jobs/cargo/doc.js) |
| ![Typing on a typewriter](animations/doc-typewriter.png) | **Typing on a typewriter**<br>`doc/typewriter` | Types a page on a typewriter. | `cargo doc`, `cargo d` | while it runs | [jobs/cargo/doc.js](../webview/animations/jobs/cargo/doc.js) |
| ![Filling a bookshelf](animations/doc-bookshelf.png) | **Filling a bookshelf**<br>`doc/bookshelf` | Puts books on a shelf until it is full. | `cargo doc`, `cargo d` | while it runs | [jobs/cargo/doc.js](../webview/animations/jobs/cargo/doc.js) |
| ![Unrolling a scroll](animations/doc-scroll.png) | **Unrolling a scroll**<br>`doc/scroll` | Unrolls a long scroll down to the floor. | `cargo doc`, `cargo d` | while it runs | [jobs/cargo/doc.js](../webview/animations/jobs/cargo/doc.js) |
| ![Stamping pages](animations/doc-stamping.png) | **Stamping pages**<br>`doc/stamping` | Stamps pages, and the stack grows. | `cargo doc`, `cargo d` | while it runs | [jobs/cargo/doc.js](../webview/animations/jobs/cargo/doc.js) |

### fmt

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Straightening a stack](animations/fmt-tidying.png) | **Straightening a stack**<br>`fmt/tidying` | Pushes a crooked stack of bars into line. | `cargo fmt` | while it runs | [jobs/cargo/fmt.js](../webview/animations/jobs/cargo/fmt.js) |
| ![Ironing](animations/fmt-ironing.png) | **Ironing**<br>`fmt/ironing` | Irons out the creases, with a little steam. | `cargo fmt` | while it runs | [jobs/cargo/fmt.js](../webview/animations/jobs/cargo/fmt.js) |
| ![Combing his shell](animations/fmt-combing.png) | **Combing his shell**<br>`fmt/combing` | Combs his shell until it shines. | `cargo fmt` | while it runs | [jobs/cargo/fmt.js](../webview/animations/jobs/cargo/fmt.js) |
| ![Lining up the indents](animations/fmt-ruler.png) | **Lining up the indents**<br>`fmt/ruler` | Lines up indented lines along a ruler. | `cargo fmt` | while it runs | [jobs/cargo/fmt.js](../webview/animations/jobs/cargo/fmt.js) |
| ![Sorting by colour](animations/fmt-jars.png) | **Sorting by colour**<br>`fmt/jars` | Sorts coloured blocks into three jars. | `cargo fmt` | while it runs | [jobs/cargo/fmt.js](../webview/animations/jobs/cargo/fmt.js) |

### publish

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Launching a rocket](animations/publish-rocket.png) | **Launching a rocket**<br>`publish/rocket` | Launches a small rocket and watches it go. | `cargo publish` | while it runs | [jobs/cargo/publish.js](../webview/animations/jobs/cargo/publish.js) |
| ![Sending a message in a bottle](animations/publish-bottle.png) | **Sending a message in a bottle**<br>`publish/bottle` | Throws a message in a bottle into the sea. | `cargo publish` | while it runs | [jobs/cargo/publish.js](../webview/animations/jobs/cargo/publish.js) |
| ![Sending a carrier pigeon](animations/publish-pigeon.png) | **Sending a carrier pigeon**<br>`publish/pigeon` | Sends off a pigeon with a crate. | `cargo publish` | while it runs | [jobs/cargo/publish.js](../webview/animations/jobs/cargo/publish.js) |
| ![Announcing by megaphone](animations/publish-megaphone.png) | **Announcing by megaphone**<br>`publish/megaphone` | Calls the news through a red megaphone. | `cargo publish` | while it runs | [jobs/cargo/publish.js](../webview/animations/jobs/cargo/publish.js) |
| ![Posting a letter](animations/publish-mailbox.png) | **Posting a letter**<br>`publish/mailbox` | Puts a letter into a blue mailbox and raises the flag. | `cargo publish` | while it runs | [jobs/cargo/publish.js](../webview/animations/jobs/cargo/publish.js) |

### install

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Receiving an airdrop](animations/install-airdrop.png) | **Receiving an airdrop**<br>`install/airdrop` | Waits for a crate that comes down on a parachute. | `cargo install` | while it runs | [jobs/cargo/install.js](../webview/animations/jobs/cargo/install.js) |
| ![Screwing on a panel](animations/install-screwdriver.png) | **Screwing on a panel**<br>`install/screwdriver` | Screws a panel to the wall, one corner after the other. | `cargo install` | while it runs | [jobs/cargo/install.js](../webview/animations/jobs/cargo/install.js) |
| ![Plugging in a light](animations/install-plugin.png) | **Plugging in a light**<br>`install/plugin` | Pushes a plug into the socket and the light goes on. | `cargo install` | while it runs | [jobs/cargo/install.js](../webview/animations/jobs/cargo/install.js) |
| ![Building a shelf](animations/install-flatpack.png) | **Building a shelf**<br>`install/flatpack` | Puts a shelf together from its boards. | `cargo install` | while it runs | [jobs/cargo/install.js](../webview/animations/jobs/cargo/install.js) |
| ![Guiding a delivery drone](animations/install-drone.png) | **Guiding a delivery drone**<br>`install/drone` | Guides in a drone with a crate. | `cargo install` | while it runs | [jobs/cargo/install.js](../webview/animations/jobs/cargo/install.js) |

### bench

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Running against the clock](animations/bench-stopwatch.png) | **Running against the clock**<br>`bench/stopwatch` | Runs with a stopwatch in his claw. | `cargo bench` | while it runs | [jobs/cargo/bench.js](../webview/animations/jobs/cargo/bench.js) |
| ![Pushing the speedometer](animations/bench-speedometer.png) | **Pushing the speedometer**<br>`bench/speedometer` | Watches the needle of a speedometer climb into the red. | `cargo bench` | while it runs | [jobs/cargo/bench.js](../webview/animations/jobs/cargo/bench.js) |
| ![Racing a snail](animations/bench-snailrace.png) | **Racing a snail**<br>`bench/snailrace` | Races a snail to the finish line. | `cargo bench` | while it runs | [jobs/cargo/bench.js](../webview/animations/jobs/cargo/bench.js) |
| ![Growing a bar chart](animations/bench-barchart.png) | **Growing a bar chart**<br>`bench/barchart` | Watches the bars of a chart grow. | `cargo bench` | while it runs | [jobs/cargo/bench.js](../webview/animations/jobs/cargo/bench.js) |
| ![Waiting for the start lights](animations/bench-startlights.png) | **Waiting for the start lights**<br>`bench/startlights` | Waits for three red lights to turn green and dashes off. | `cargo bench` | while it runs | [jobs/cargo/bench.js](../webview/animations/jobs/cargo/bench.js) |

### fix

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Tightening a gear](animations/fix-wrench.png) | **Tightening a gear**<br>`fix/wrench` | Turns a gear with a wrench until it is golden. | `cargo fix` | while it runs | [jobs/cargo/fix.js](../webview/animations/jobs/cargo/fix.js) |
| ![Putting on plasters](animations/fix-bandage.png) | **Putting on plasters**<br>`fix/bandage` | Puts plasters on a cracked block. | `cargo fix` | while it runs | [jobs/cargo/fix.js](../webview/animations/jobs/cargo/fix.js) |
| ![Gluing a vase](animations/fix-glueing.png) | **Gluing a vase**<br>`fix/glueing` | Glues a broken vase back together with gold. | `cargo fix` | while it runs | [jobs/cargo/fix.js](../webview/animations/jobs/cargo/fix.js) |
| ![Catching a bug](animations/fix-bugnet.png) | **Catching a bug**<br>`fix/bugnet` | Catches a green bug in a net. | `cargo fix` | while it runs | [jobs/cargo/fix.js](../webview/animations/jobs/cargo/fix.js) |
| ![Soldering a circuit](animations/fix-soldering.png) | **Soldering a circuit**<br>`fix/soldering` | Solders a circuit board, with a wisp of smoke. | `cargo fix` | while it runs | [jobs/cargo/fix.js](../webview/animations/jobs/cargo/fix.js) |

### search

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Following a trail with a magnifying glass](animations/search-sweeping.png) | **Following a trail with a magnifying glass**<br>`search/sweeping` | Follows footprints with a magnifying glass. | `cargo search`, `cargo info`, `cargo tree` | while it runs | [jobs/cargo/search.js](../webview/animations/jobs/cargo/search.js) |
| ![Looking through a spyglass](animations/search-spyglass.png) | **Looking through a spyglass**<br>`search/spyglass` | Searches the horizon through a spyglass. | `cargo search`, `cargo info`, `cargo tree` | while it runs | [jobs/cargo/search.js](../webview/animations/jobs/cargo/search.js) |
| ![Digging for it](animations/search-shovel.png) | **Digging for it**<br>`search/shovel` | Digs in a heap of sand and throws it about. | `cargo search`, `cargo info`, `cargo tree` | while it runs | [jobs/cargo/search.js](../webview/animations/jobs/cargo/search.js) |
| ![Flicking through a card index](animations/search-cardindex.png) | **Flicking through a card index**<br>`search/cardindex` | Goes through a drawer of cards one by one. | `cargo search`, `cargo info`, `cargo tree` | while it runs | [jobs/cargo/search.js](../webview/animations/jobs/cargo/search.js) |
| ![Watching the radar](animations/search-radar.png) | **Watching the radar**<br>`search/radar` | Watches a radar and cheers when a dot shows up. | `cargo search`, `cargo info`, `cargo tree` | while it runs | [jobs/cargo/search.js](../webview/animations/jobs/cargo/search.js) |

### rustc

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Forging on the anvil](animations/rustc-anvil.png) | **Forging on the anvil**<br>`rustc/anvil` | Hammers on an anvil, with sparks flying. | `rustc` | while it runs | [jobs/cargo/rustc.js](../webview/animations/jobs/cargo/rustc.js) |
| ![Feeding the furnace](animations/rustc-furnace.png) | **Feeding the furnace**<br>`rustc/furnace` | Puts something into a furnace and gets a golden gear. | `rustc` | while it runs | [jobs/cargo/rustc.js](../webview/animations/jobs/cargo/rustc.js) |
| ![Stirring a cauldron](animations/rustc-cauldron.png) | **Stirring a cauldron**<br>`rustc/cauldron` | Stirs a green brew over the fire. | `rustc` | while it runs | [jobs/cargo/rustc.js](../webview/animations/jobs/cargo/rustc.js) |
| ![Shaping a pot](animations/rustc-pottery.png) | **Shaping a pot**<br>`rustc/pottery` | Turns a lump of clay into a vase on the wheel. | `rustc` | while it runs | [jobs/cargo/rustc.js](../webview/animations/jobs/cargo/rustc.js) |
| ![Pressing bits](animations/rustc-bitpress.png) | **Pressing bits**<br>`rustc/bitpress` | Works a press by its lever. | `rustc` | while it runs | [jobs/cargo/rustc.js](../webview/animations/jobs/cargo/rustc.js) |

### rustup

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Lifting an arrow](animations/rustup-uparrow.png) | **Lifting an arrow**<br>`rustup/uparrow` | Lifts a green arrow up high. | `rustup` | while it runs | [jobs/cargo/rustup.js](../webview/animations/jobs/cargo/rustup.js) |
| ![Climbing a ladder](animations/rustup-ladder.png) | **Climbing a ladder**<br>`rustup/ladder` | Climbs a ladder. | `rustup` | while it runs | [jobs/cargo/rustup.js](../webview/animations/jobs/cargo/rustup.js) |
| ![Drinking a potion](animations/rustup-potion.png) | **Drinking a potion**<br>`rustup/potion` | Drinks a potion and glows with power. | `rustup` | while it runs | [jobs/cargo/rustup.js](../webview/animations/jobs/cargo/rustup.js) |
| ![Levelling up](animations/rustup-levelup.png) | **Levelling up**<br>`rustup/levelup` | Collects three stars and goes up a level. | `rustup` | while it runs | [jobs/cargo/rustup.js](../webview/animations/jobs/cargo/rustup.js) |
| ![Getting a golden shell](animations/rustup-newshell.png) | **Getting a golden shell**<br>`rustup/newshell` | Gets a golden shell in a flash of light. | `rustup` | while it runs | [jobs/cargo/rustup.js](../webview/animations/jobs/cargo/rustup.js) |

### cargo

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Carrying a crate](animations/cargo-carrying.png) | **Carrying a crate**<br>`cargo/carrying` | Carries a crate over his head. | any other `cargo` command | while it runs | [jobs/cargo/cargo.js](../webview/animations/jobs/cargo/cargo.js) |
| ![Loading a ship](animations/cargo-ship.png) | **Loading a ship**<br>`cargo/ship` | Loads crates onto a ship. | any other `cargo` command | while it runs | [jobs/cargo/cargo.js](../webview/animations/jobs/cargo/cargo.js) |
| ![Driving a delivery truck](animations/cargo-truck.png) | **Driving a delivery truck**<br>`cargo/truck` | Drives a small truck with crates on the back. | any other `cargo` command | while it runs | [jobs/cargo/cargo.js](../webview/animations/jobs/cargo/cargo.js) |
| ![Counting the stock](animations/cargo-inventory.png) | **Counting the stock**<br>`cargo/inventory` | Counts crates and writes down the number. | any other `cargo` command | while it runs | [jobs/cargo/cargo.js](../webview/animations/jobs/cargo/cargo.js) |
| ![Pushing a hand truck](animations/cargo-handcart.png) | **Pushing a hand truck**<br>`cargo/handcart` | Pushes a stack of crates on a hand truck. | any other `cargo` command | while it runs | [jobs/cargo/cargo.js](../webview/animations/jobs/cargo/cargo.js) |

## Other tools

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Following the branches](animations/git-branches.png) | **Following the branches**<br>`git/branches` | Follows a path through a graph of commits. | `git`, except commit and push | while it runs | [jobs/git.js](../webview/animations/jobs/git.js) |
| ![Packing boxes](animations/npm-packing.png) | **Packing boxes**<br>`npm/packing` | Throws small packages into a box. | `npm`, `npx`, `pnpm`, `yarn` | while it runs | [jobs/npm.js](../webview/animations/jobs/npm.js) |
| ![Cranking a machine](animations/task-machinery.png) | **Cranking a machine**<br>`task/machinery` | Turns the crank of a machine. | a VS Code task | while it runs | [jobs/task.js](../webview/animations/jobs/task.js) |

## Outcomes

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Success](animations/result-ok.png) | **Success**<br>`result-ok` | Jumps for joy under confetti, with a green bar. | A command succeeds | 3.8 s, 2 s for Git, npm and tasks | [jobs/results.js](../webview/animations/jobs/results.js) |
| ![Failure](animations/result-fail.png) | **Failure**<br>`result-fail` | Hangs his claws under his own rain cloud, with a red bar. | A command fails | 4.6 s, 2 s for Git, npm and tasks | [jobs/results.js](../webview/animations/jobs/results.js) |
| ![Stopped](animations/result-stopped.png) | **Stopped**<br>`result-stopped` | Holds up a stop sign, with a grey bar. | A command is stopped, for example with Ctrl+C | 2.4 s, 2 s for Git, npm and tasks | [jobs/results.js](../webview/animations/jobs/results.js) |

## Moving and resting

When the first terminal opens, he drops in from above. When the last one closes, he waves and sinks into the ground.

| Picture | Title and ID | What he does | Trigger | Length | File |
| --- | --- | --- | --- | --- | --- |
| ![Walking](animations/walk.png) | **Walking**<br>`walk` | Strolls to another place in the box. | Every 20 to 60 seconds, instead of an idle | until he is there | [moves.js](../webview/animations/moves.js) |
| ![Sitting still](animations/still.png) | **Sitting still**<br>`still` | Sits there and blinks every seven seconds. | VS Code is in the background, or your system asks for reduced motion | 14.4 s | [calm.js](../webview/animations/calm.js) |
| ![Picked up](animations/dragged.png) | **Picked up**<br>`dragged` | Dangles from the mouse pointer and kicks. | Dragging him | while you hold him | [moves.js](../webview/animations/moves.js) |
| ![Shaken](animations/shaken.png) | **Shaken**<br>`shaken` | Gets dizzy, then green, and loses his crates. | Shaking him while dragging | while you shake him | [moves.js](../webview/animations/moves.js) |
| ![Flying](animations/flying.png) | **Flying**<br>`flying` | Falls or flies, tumbles when he is fast, and bounces off the walls. | Letting go of him in the air | until he lands | [moves.js](../webview/animations/moves.js) |
| ![Landing softly](animations/landing.png) | **Landing softly**<br>`landing` | Bends his knees and stands up. | Coming down gently | 0.5 s | [moves.js](../webview/animations/moves.js) |
| ![Landing hard](animations/thud.png) | **Landing hard**<br>`thud` | Is squashed flat and shakes it off. | Coming down fast | 1.5 s | [moves.js](../webview/animations/moves.js) |
| ![Dizzy](animations/dizzy.png) | **Dizzy**<br>`dizzy` | Sways with stars circling over his head. | Five quick clicks, being shaken, or coming down very fast | 2.4 s | [moves.js](../webview/animations/moves.js) |
