# MOD//CAST Store

**Browse the store: [ratlabs.tech/mod-cast-store](https://ratlabs.tech/mod-cast-store/)** · Feed for apps and agents: [catalog.json](https://ratlabs.tech/mod-cast-store/catalog.json)

A local library of TV layouts. Each plugin is one plain UTF-8 `.rat` file. An agent reads [LANGUAGE.md](LANGUAGE.md), checks the current TV screen with `scene_get`, then uses `market_list` and `market_install` to add a layout. The TV checks the full edit against the active profile. Ask for Undo to restore the previous layout, or save a named workspace to keep the result.

## Full workspace mod packs

In Store, choose New workspace and then Mod packs. On the phone use Widgets, Marketplace, Mod packs. Each pack fits below eight shortcut tiles. Scenic packs can dock the bar on either side and leave space for the wallpaper. Each pack is one undoable edit. Change a component with the agent or press REPLAY in the workspace to move or resize it.

Scenic packs require the TV and phone builds that support Bar.wallpaper. Select a panel in Preview to read its contents and see what OK opens. Enlarge preview on desktop to inspect the TV layout. Choose a wallpaper and then Customize to export your changes. Screens use sample data and the TV uses the active profile’s colors. See [photo credits](REFERENCES.md#workspace-photographs).

Discover shows one featured layout and a short shelf. Use the arrows to step through features. Press **/** to search, or choose **Catalog** and filter by category and format. Bookmark original plugins in **Saved** on this browser. Bookmarks do not save edits.

Open a card to see a sample TV layout and a request to copy into your agent. Try changing the fish count, timer length, scores or checklist. Select **Customize** to change the components before installation. Choose a panel in the preview, swap it for part of another layout, or adjust its size, color role and content. Copy the resulting .rat into the agent or download it. Changes remain local to the editor. Sample weather, event, media and market data illustrate the layout. A PiP panel needs a playing video.

| Pack | Category | Workspace |
| --- | --- | --- |
| [Golden Hour](plugins/pack-dusk.rat) | full-screen | Review the next event, local time and weather over the Los Angeles skyline. |
| [Pacific Handoff](plugins/pack-handoff.rat) | full-screen | Check LA and Tokyo times and the agenda before handing off work. |
| [Night Launch](plugins/pack-orbit.rat) | full-screen | Follow a mission countdown, open Space or browse live cameras. |
| [Quiet Studio](plugins/pack-grove.rat) | full-screen | Work for 40 minutes with three tasks, the next event and the radio tuner nearby. |
| [Aurora Watch](plugins/pack-coast.rat) | full-screen | Review daylight and the forecast, then open live cameras. |
| [After Hours](plugins/pack-sessions.rat) | full-screen | Compare city times and open a market chart from a quote. |
| [Workplace](plugins/pack-work.rat) | full-screen | Plan a work block with your calendar, a 50 minute timer, priority list and the next meeting across time zones. |
| [Weekly review](plugins/pack-review.rat) | productivity | See the whole month and upcoming events while reviewing goals and choosing the next milestone. |
| [Release desk](plugins/pack-ship.rat) | dev | Run a deployment with UTC time, service status, a rollout checklist and an elapsed verification clock. |
| [Workshop studio](plugins/pack-lesson.rat) | full-screen | Keep a lesson playing beside a practice timer, checkpoints and a shortcut back to Learn. |
| [Cinema companion](plugins/pack-cinema.rat) | media | Watch docked video next to its artwork and playback details, a local clock and the Watch shortcut. |
| [Radio shift](plugins/pack-radio.rat) | media | Monitor the current station and song, open the tuner and keep an accurate studio clock. |
| [Family landing](plugins/pack-family.rat) | home | Leave a household message beside the family calendar, weather and a shared departure checklist. |
| [Daylight field desk](plugins/pack-daylight.rat) | world | Compare daylight at home with four city clocks, current conditions and the live camera directory. |
| [Market sessions](plugins/pack-markets.rat) | finance | Follow rotating market quotes beside four trading city clocks, the Markets tool and your calendar. |
| [News monitor](plugins/pack-wire.rat) | news | Watch a live channel with UTC time, rotating TV updates and a shortcut to the latest videos. |
| [Tabletop tournament](plugins/pack-table.rat) | games | Track two scores and time each turn. Edit team names and the scoring rules before you play. |
| [Match broadcast](plugins/pack-match.rat) | sport | Dock a match beside editable home and away scores with a running elapsed clock. Scores are manual. |
| [Night aquarium](plugins/pack-night.rat) | pets | A quiet koi window with a dim clock, moon phase and a muted view of upcoming plans. |
| [Service desk](plugins/pack-check.rat) | system | Check service status and setup alongside live TV updates and a repeatable troubleshooting list. |
| [Launch control](plugins/pack-countdown.rat) | time | Watch a launch feed with a live countdown, UTC time and a shortcut to Space. |

## New TV layouts

The catalog holds 84 plugins across 15 categories, including screen layouts, bar mods that move or trim the top bar, and icon packs for the rail. Everything on the TV is a mod: install it, arrange it with the remote, undo it. The first six entries below reinterpret ideas from OmaLauncher for a TV remote and the MOD//CAST agent. See the [reference notes](REFERENCES.md) for credits, licenses and behavior differences. All ten fit below the shortcut row and add at most three widgets.

| Plugin | Category | What it adds |
| --- | --- | --- |
| [Departure board](plugins/split-flap.rat) | full-screen | Station-style clock, weather and next appointment in three framed panels |
| [Year in view](plugins/year-progress.rat) | time | Year and day percentages alongside the current month |
| [Single task](plugins/focus.rat) | productivity | A 25 minute timer and one editable task in the center of the screen |
| [Three small wins](plugins/todo.rat) | productivity | Check off a quick task, a call and one job for later |
| [Wall calendar](plugins/month-board.rat) | full-screen | An oversized calendar with the weekday and date beside it |
| [Two time zones](plugins/world-clock.rat) | world | Compare local time with UTC and open World clocks for other cities |
| [On call](plugins/on-call.rat) | dev | Open service status with UTC time and the current live feed card |
| [Game night](plugins/game-night.rat) | games | Keep two manual scores with a three minute turn timer |
| [Match scoreboard](plugins/match.rat) | sport | Home and away scores with an elapsed match clock |
| [Market watch](plugins/market-watch.rat) | finance | Market quotes from the top bar, UTC time and a shortcut to Markets |

## TV grid collection

These 22 layouts use the TV grid. The first row stays free for automatic rail shortcuts except in Daily shortcuts and Home launcher. Use the newer TV and phone builds with support for destination tiles, calendar events, weekday labels, elapsed time, short quotes, a monthly calendar, progress, radio tracks, UTC and live feed cards.

| Plugin | What it adds |
| --- | --- |
| [Day at a glance](plugins/agenda.rat) | Large weekday, next calendar event, time and conditions |
| [Team standup](plugins/standup.rat) | Elapsed meeting time with a short discussion checklist and next event |
| [Rehearsal room](plugins/rehearse.rat) | Run a timed rehearsal against a ten minute countdown |
| [Study session](plugins/course.rat) | Open Learn, time a lesson and keep review prompts beside it |
| [Music console](plugins/sound.rat) | A large track display with radio, player and listening shortcuts |
| [Sky desk](plugins/skies.rat) | Next launch beside shortcuts to Space, live cameras and clocks |
| [Evening reset](plugins/routine.rat) | Wind down with a ten minute tidy, a small plant and a home checklist |
| [Tea break](plugins/kitchen.rat) | Three minute brewing timer and a quiet two fish pond |
| [Daily shortcuts](plugins/daily.rat) | One row of quick links to Daily, Latest, weather, cameras and clocks |
| [Home launcher](plugins/launcher.rat) | Two rows of large tiles for media, learning, tools and settings |
| [Watch party](plugins/screening.rat) | Docked video, program name and elapsed watch time |
| [Window seat](plugins/travel.rat) | Weather and time with quick access to live views and world clocks |
| [Message board](plugins/message.rat) | A prominent editable household reminder beneath today’s date |
| [Weekly planning](plugins/planning.rat) | A calendar check and three priorities for the week |
| [Living aquarium](plugins/aquarium.rat) | A wide borderless koi display with the time in a corner |
| [Pet corner](plugins/companion.rat) | Small pet, weekday and encouraging line at the lower right |
| [Big stopwatch](plugins/stopwatch.rat) | An oversized elapsed clock for workouts and practice sessions |
| [Quiet hours](plugins/quiet.rat) | A muted date, large clock and next appointment for a shared room |
| [Calendar window](plugins/calendar.rat) | This month beside the next event and local date |
| [Time in motion](plugins/progress.rat) | Daily and yearly progress beneath a large local clock |
| [Radio companion](plugins/airplay.rat) | Current radio song with a tuner shortcut and local time |
| [World briefing](plugins/dispatch.rat) | UTC clock and local conditions above the current live feed card |

## Original collection

| Plugin | What it adds |
| --- | --- |
| [Koi window](plugins/pond.rat) | Animated pond and clock |
| [Focus desk](plugins/desk.rat) | Checklist, date and 25-minute timer |
| [Studio](plugins/studio.rat) | Left status bar, picture in picture, weather and playback |
| [Garden pals](plugins/garden.rat) | A pet rat and a plant to tend |
| [Flight watch](plugins/flight.rat) | Launch countdown, local time and weather |
| [Out the door](plugins/departure.rat) | Morning checklist and right status bar |
| [Cook along](plugins/cook.rat) | Large recipe video slot, preparation steps and clock |
| [Stretch break](plugins/stretch.rat) | Five-minute movement break |
| [Nightstand](plugins/night.rat) | Muted large clock and current track |
| [Reading buddy](plugins/reading.rat) | Pet rat with a 20-minute reading timer |

PiP slots position the existing docked player. Start playback separately. A layout may conflict with existing widget IDs or a second PiP slot. Save a workspace before reorganizing a busy screen.

## TV layout conventions

The TV uses a 1280 × 720 canvas. The grid starts at (40, 84) with 10 columns and 5 rows of 120 × 120 cells. Inset each outer edge by 4 pixels for 8 pixels between neighbors. A two-column tile in the first cell starts at (44, 88) and measures 232 × 112. Ordinary widgets start at y = 208. Check a side bar separately and leave its 224-pixel strip free. Avoid overlapping foreground items.

The layouts group related actions in straight rows and columns for directional navigation, following [Android TV layout guidance](https://developer.android.com/design/ui/tv/guides/styles/layouts). Keep critical text away from the outer edges and leave room for focus changes as recommended in [Apple’s TV layout guidance](https://developer.apple.com/design/human-interface-guidelines/layout). The measurements above are specific to MOD//CAST.

## Contribute a plugin

1. Copy a file from `plugins/` to a new lowercase slug ending in `.rat`. Use up to 24 letters, digits or dashes, starting with a letter or digit.
2. Follow the [language guide](LANGUAGE.md). Store entries are additive. Use only `Add` and an optional single `Bar`. Keep coordinates clear of the bar, draw backgrounds first and give each widget a distinct ID. Use packaged images only. Scripts, external URLs, destructive edits and changes to credentials or permissions are excluded.
3. Add the same slug to [plugins.json](plugins.json) with one category, a plain summary of up to 120 characters and a three-part version. Start at `1.0.0`. Bump the version when changing a published entry. Choose from dev, finance, full-screen, games, home, media, news, pets, productivity, sport, system, time, world.
4. Run the following from this directory with Python 3.10 or newer.

```sh
python3 catalog.py
python3 catalog.py --check
python3 -m unittest -v
```

Review the generated diff, then test on an empty workspace and an occupied one. Check legibility, quiet motion, PiP playback and Undo. The TV makes the final decision on storage and available widgets.

## Bundle or host

The generated [catalog.json](catalog.json) includes all source inline. Each entry has an id, title, category, summary, version and source. Spec 1 allows up to 128 plugins (64 before MOD//CAST 0.173) and 256 KiB. To copy the validated feed into the sibling phone app before a build, run the following.

```sh
python3 catalog.py --output ../rat-cast/assets/market/catalog.json
```

To serve online, publish the reviewed JSON as a static HTTPS resource and configure that URL in the phone build. The public feed is https://ratlabs.tech/mod-cast-store/catalog.json, served by GitHub Pages from `main`. No API keys, executables or user profiles belong in the feed.

See [ROADMAP.md](ROADMAP.md) for next steps.

## Phone and TV checks

Run `flutter test --no-pub test/store_test.dart test/layout_tv_test.dart` in the sibling `rat-cast` checkout with the Flutter SDK and cached npm `brs` interpreter available. The integration test compiles each bundled plugin through the phone compiler, then runs it and Undo against the sibling TV code. The phone reads the public store and retains missing bundled entries. Set `--dart-define=MOD_CAST_STORE_URL=https://your-host.example/catalog.json` at build time to use a hosted feed. Each session reads one catalog, with a five-second timeout and local fallback. The model can inspect, adapt and install plugins by ID. The model cannot choose a catalog URL.

## Workshop checks

Run `python3 -m unittest` and `python3 catalog.py --check` before distributing a catalog. Run `python3 offline.py workshop.html` for a self-contained store editor with the catalog, icon previews, typefaces and licenses included. With Playwright and Chromium available, `node check_workshop.cjs` opens an offline copy, validates every export and exercises a custom pack on desktop and mobile widths.
