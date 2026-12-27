<div align="center">

<a href="https://ratlabs.tech/mod-cast-store/"><img src="https://cdn.jsdelivr.net/gh/labrat-0/mod-cast-store@f24fcac723357c03914bceec7a8c34dd26785b21/.github/hero.svg" alt="MOD//CAST Store: workspaces and widgets you share to a TV, beside a carved lion" width="100%"></a>

![mods](https://img.shields.io/badge/mods-118-2f3744?style=for-the-badge&labelColor=0c0f14&color=2f3744)
![packs](https://img.shields.io/badge/workspace_packs-28-2f3744?style=for-the-badge&labelColor=0c0f14&color=2f3744)
![categories](https://img.shields.io/badge/categories-15-2f3744?style=for-the-badge&labelColor=0c0f14&color=2f3744)
[![ratlabs](https://img.shields.io/badge/ratlabs-lab-2f3744?style=for-the-badge&labelColor=0c0f14&color=2f3744)](https://ratlabs.tech)

</div>

<h1 align="center">Your phone. The big screen. Your layout.</h1>

<p align="center"><b>Workspaces and widgets for MOD//CAST, the phone app you share to a TV.</b><br>
Ask your agent for a workspace. Add to it or take things away on the fly, with the model you choose.<br>
Then share your phone to a TV: the TV needs no MOD//CAST app, and your phone is the remote.</p>

<p align="center">
<a href="https://ratlabs.tech/mod-cast-store/"><img alt="Browse the store" src="https://img.shields.io/badge/browse-the_store-edf3fb?style=for-the-badge&labelColor=0c0f14"></a>
<a href="https://ratlabs.tech/mod-cast-store/catalog.json"><img alt="Feed for apps and agents" src="https://img.shields.io/badge/feed-catalog.json-edf3fb?style=for-the-badge&labelColor=0c0f14"></a>
<a href="LANGUAGE.md"><img alt="Write a mod" src="https://img.shields.io/badge/write_a_mod-.rat_guide-edf3fb?style=for-the-badge&labelColor=0c0f14"></a>
</p>

<p align="center"><img src="assets/previews/shared-screen.jpg" alt="MOD//CAST on a TV and on the phone: a workspace with a clock, date, checklist, focus timer and calendar over a carved Roman portrait; the full-screen music player with waves of fine dots; and the phone remote" width="100%"></p>
<p align="center"><sub>Two TV screens and the phone that runs them, drawn by the app's own code. Portrait: <a href="https://www.clevelandart.org/art/1929.998">Emperor Vespasian</a>, Cleveland Museum of Art, CC0.</sub></p>

<p align="center">
<a href="#ready-now"><b>Ready now</b></a> ·
<a href="#how-it-will-work"><b>How it will work</b></a> ·
<a href="#the-workspace-packs"><b>Workspace packs</b></a> ·
<a href="#layouts"><b>All layouts</b></a> ·
<a href="LANGUAGE.md"><b>.rat guide</b></a> ·
<a href="REFERENCES.md"><b>Credits</b></a>
</p>

---

> [!NOTE]
> **This is a preview of a lab experiment I am building in the open.** Browse the mods; there is nothing to install yet. MOD//CAST is moving from a Roku app to a phone app. Sharing is tested on one phone, a Samsung Galaxy S24 Ultra, with one Roku TV. The TV has to accept screen sharing from your phone. **16 of the 118 mods work on the shared screen today**; the others were made for the Roku app and are being moved over.

## Ready now

These work on the shared screen:

| Get things done | Know the time | Play |
| --- | --- | --- |
| [Focus desk](plugins/desk.rat) | [Analog desk](plugins/analog-desk.rat) | [Game night](plugins/game-night.rat) |
| [Single task](plugins/focus.rat) | [Nightstand](plugins/night.rat) | [Match scoreboard](plugins/match.rat) |
| [Three small wins](plugins/todo.rat) | [Big stopwatch](plugins/stopwatch.rat) | [Tabletop tournament](plugins/pack-table.rat) |
| [Rehearsal room](plugins/rehearse.rat) | [Wall calendar](plugins/month-board.rat) | |
| [Stretch break](plugins/stretch.rat) | [Year in view](plugins/year-progress.rat) | |
| [Message board](plugins/message.rat) | [Time in motion](plugins/progress.rat) | |
| | [Time Left](plugins/feed-time.rat) | |

## How it will work

1. **Open the workspace editor** in the MOD//CAST phone app and choose **Marketplace**. It lists only what works on your screen.
2. **Install a mod.** It finds free space beside what you have. One Undo takes it back.
3. **Make it yours.** Drag and pinch on the phone, or ask your agent. You can also choose **Customize** here in the store and give it the `.rat` file.
4. **Share to TV.** Your phone is the remote.

Each mod is plain text. An agent reads [LANGUAGE.md](LANGUAGE.md), checks the screen with `scene_get`, then uses `market_list` and `market_install`. The app checks the whole edit before anything is shown.

## The rest of the catalog

Everything from here on includes mods made for the Roku app. Their pictures show that app with sample data.

## GitHub Inbox

![GitHub Inbox with sample counts](assets/previews/github-inbox.jpg)

[GitHub Inbox](plugins/github-inbox.rat) shows unread counts for reviews, mentions, assignments and other threads. In the Roku app, open the workspace, then select the card in **Widgets** on the paired phone and choose **Connect GitHub**. Use a classic token with only the notifications scope. Enter it on the phone only. Keep that screen open for updates. Leaving stops sharing. If the connection drops the TV clears counts within three minutes. The token is never saved in the layout.

## Public feeds

Open **Catalog → Live feeds** for scoreboards, news, account widgets, weather, markets and cameras. Use the category selector or search within this list.

![Bluesky and earthquake cards with simulated posts and reports](assets/previews/public-feeds.jpg)

In the Roku app, try [Bluesky Feed](plugins/public-posts.rat) and [Earthquakes](plugins/earthquakes.rat). Place them side by side or select one to enlarge it. In Widgets, open Bluesky Feed and enter a public handle to follow its posts and reposts. The handle travels with the layout. Earthquakes shows the latest [USGS reports](https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php) of magnitude 2.5 or greater from the past day in UTC. Both refresh every five minutes. Use official local alert services for emergency warnings.

In the online store, choose **Load latest** to request one snapshot directly from Bluesky or USGS. Only the handle carries over to Customize. The offline workshop uses sample data.

## News, sport and time

Try [Hacker News](plugins/feed-hn.rat), [BBC World](plugins/feed-world.rat), [Technology](plugins/feed-tech.rat), [Sport](plugins/feed-sports.rat) or [Formula 1](plugins/feed-f1.rat). Choose **Customize → Feed** to change sources. Longer lists turn pages every 12 seconds.

In the Roku app, the TV checks headlines, [F1 driver standings](plugins/feed-drivers.rat), [team standings](plugins/feed-teams.rat) and [last race results](plugins/feed-race.rat) every 15 minutes while open. The [NBA](plugins/feed-nba.rat), [NFL](plugins/feed-nfl.rat), [NHL](plugins/feed-nhl.rat) and [MLB](plugins/feed-mlb.rat) scoreboards check ESPN every minute. Updates depend on the publisher and can lag behind play. [Time Left](plugins/feed-time.rat) uses local time to show what remains of the day, week, month and year.

## The workspace packs

Twenty-eight complete screens, each one undoable edit. Scenic packs bring their own photograph
and dock the bar out of its way.

Of these, [Tabletop tournament](plugins/pack-table.rat) works on the shared screen today. Previews show the Roku app with sample data.

[![Game Day with sample scores](assets/previews/pack-gameday.jpg)](plugins/pack-gameday.rat)

**Game Day** keeps four scoreboards on screen. Each rotates through the schedule independently. The last games still appear when a new score arrives mid-cycle.

<table>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-newsroom.rat"><img src="assets/previews/pack-newsroom.jpg" alt="Newsroom with sample data"></a><br><b>Newsroom</b><br><sub>World, technology, sport and Hacker News headlines.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-paddock.rat"><img src="assets/previews/pack-paddock.jpg" alt="F1 Paddock with sample data"></a><br><b>F1 Paddock</b><br><sub>Formula 1 news, standings, last race results and UTC.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-rhythm.rat"><img src="assets/previews/pack-rhythm.jpg" alt="Daily Rhythm with sample data"></a><br><b>Daily Rhythm</b><br><sub>Time remaining, calendar, weather and daylight.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-outdoor.rat"><img src="assets/previews/pack-outdoor.jpg" alt="Before You Leave with sample data"></a><br><b>Before You Leave</b><br><sub>Check the nearest camera, local weather, daylight and next calendar event. Select the picture to play the live stream.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-airwaves.rat"><img src="assets/previews/pack-airwaves.jpg" alt="Radio Bulletin with sample data"></a><br><b>Radio Bulletin</b><br><sub>Listen to your station alongside rotating TV updates, market moves and a clock. Select the tuner to change stations.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-launchpad.rat"><img src="assets/previews/pack-launchpad.jpg" alt="Launch Desk with sample data"></a><br><b>Launch Desk</b><br><sub>See the next SpaceX mission and launch statistics beside a simulated ascent. Select the countdown for Mission control.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-dusk.rat"><img src="assets/previews/pack-dusk.jpg" alt="Golden Hour on the TV: Check the sky and your next commitment over Los Angeles."></a><br><b>Golden Hour</b><br><sub>Check the sky and your next commitment over Los Angeles.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-orbit.rat"><img src="assets/previews/pack-orbit.jpg" alt="Night Launch on the TV: Watch the launch countdown over a real Starlink arc."></a><br><b>Night Launch</b><br><sub>Watch the launch countdown over a real Starlink arc.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-handoff.rat"><img src="assets/previews/pack-handoff.jpg" alt="Pacific Handoff on the TV: Coordinate LA and Tokyo."></a><br><b>Pacific Handoff</b><br><sub>Coordinate LA and Tokyo.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-coast.rat"><img src="assets/previews/pack-coast.jpg" alt="Aurora Watch on the TV: Read daylight, weather and local time at a glance."></a><br><b>Aurora Watch</b><br><sub>Read daylight, weather and local time at a glance.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-sessions.rat"><img src="assets/previews/pack-sessions.jpg" alt="After Hours on the TV: Follow market quotes, compare New York and Tokyo and open Markets for the charts."></a><br><b>After Hours</b><br><sub>Follow market quotes, compare New York and Tokyo and open Markets for the charts.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-grove.rat"><img src="assets/previews/pack-grove.jpg" alt="Quiet Studio on the TV: Start a 40 minute work block."></a><br><b>Quiet Studio</b><br><sub>Start a 40 minute work block.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-work.rat"><img src="assets/previews/pack-work.jpg" alt="Workplace layout preview: Plan a work block with your calendar, a 50 minute timer, priority list and the next meeting across time zones."></a><br><b>Workplace</b><br><sub>Plan a work block with your calendar, a 50 minute timer, priority list and the next meeting across time zones.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-family.rat"><img src="assets/previews/pack-family.jpg" alt="Family landing layout preview: Leave a household message beside the family calendar, weather and a shared departure checklist."></a><br><b>Family landing</b><br><sub>Leave a household message beside the family calendar, weather and a shared departure checklist.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-review.rat"><img src="assets/previews/pack-review.jpg" alt="Weekly review layout preview: See the whole month and upcoming events while reviewing goals and choosing the next milestone."></a><br><b>Weekly review</b><br><sub>See the whole month and upcoming events while reviewing goals and choosing the next milestone.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-ship.rat"><img src="assets/previews/pack-ship.jpg" alt="Release desk layout preview: Run a deployment with UTC time, service status, a rollout checklist and an elapsed verification clock."></a><br><b>Release desk</b><br><sub>Run a deployment with UTC time, service status, a rollout checklist and an elapsed verification clock.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-table.rat"><img src="assets/previews/pack-table.jpg" alt="Tabletop tournament layout preview: Track two scores and time each turn."></a><br><b>Tabletop tournament</b><br><sub>Track two scores and time each turn.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-markets.rat"><img src="assets/previews/pack-markets.jpg" alt="Market sessions layout preview: Follow rotating market quotes beside four trading city clocks, the Markets tool and your calendar."></a><br><b>Market sessions</b><br><sub>Follow rotating market quotes beside four trading city clocks, the Markets tool and your calendar.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-cinema.rat"><img src="assets/previews/pack-cinema.jpg" alt="Cinema companion layout preview: Watch docked video next to its artwork and playback details, a local clock and the Watch shortcut."></a><br><b>Cinema companion</b><br><sub>Watch docked video next to its artwork and playback details, a local clock and the Watch shortcut.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-lesson.rat"><img src="assets/previews/pack-lesson.jpg" alt="Workshop studio layout preview: Keep a lesson playing beside a practice timer, checkpoints and a shortcut back to Learn."></a><br><b>Workshop studio</b><br><sub>Keep a lesson playing beside a practice timer, checkpoints and a shortcut back to Learn.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-radio.rat"><img src="assets/previews/pack-radio.jpg" alt="Radio shift layout preview: Monitor the current station and song, open the tuner and keep an accurate studio clock."></a><br><b>Radio shift</b><br><sub>Monitor the current station and song, open the tuner and keep an accurate studio clock.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-daylight.rat"><img src="assets/previews/pack-daylight.jpg" alt="Daylight field desk layout preview: Compare daylight at home with four city clocks, current conditions and the live camera directory."></a><br><b>Daylight field desk</b><br><sub>Compare daylight at home with four city clocks, current conditions and the live camera directory.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-night.rat"><img src="assets/previews/pack-night.jpg" alt="Night aquarium layout preview: A quiet koi window with a dim clock, moon phase and a muted view of upcoming plans."></a><br><b>Night aquarium</b><br><sub>A quiet koi window with a dim clock, moon phase and a muted view of upcoming plans.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-check.rat"><img src="assets/previews/pack-check.jpg" alt="Service desk layout preview: Check service status and setup alongside live TV updates and a repeatable troubleshooting list."></a><br><b>Service desk</b><br><sub>Check service status and setup alongside live TV updates and a repeatable troubleshooting list.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="plugins/pack-wire.rat"><img src="assets/previews/pack-wire.jpg" alt="News monitor layout preview: Watch a live channel with UTC time, rotating TV updates and a shortcut to the latest videos."></a><br><b>News monitor</b><br><sub>Watch a live channel with UTC time, rotating TV updates and a shortcut to the latest videos.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-match.rat"><img src="assets/previews/pack-match.jpg" alt="Match broadcast layout preview: Dock a match beside editable home and away scores with a running elapsed clock."></a><br><b>Match broadcast</b><br><sub>Dock a match beside editable home and away scores with a running elapsed clock.</sub></td>
<td width="33%" valign="top"><a href="plugins/pack-countdown.rat"><img src="assets/previews/pack-countdown.jpg" alt="Launch control layout preview: Watch a launch feed with a live countdown, UTC time and a shortcut to Space."></a><br><b>Launch control</b><br><sub>Watch a launch feed with a live countdown, UTC time and a shortcut to Space.</sub></td>
</tr>
</table>

<sub>Previews come from the Roku app's sandbox with sample weather, events, media and market data.</sub>

## Full workspace mod packs

On the phone, open the workspace editor, then Marketplace and Mod packs. Each pack fits below eight shortcut tiles. Scenic packs can dock the bar on either side and leave space for the wallpaper. Each pack is one undoable edit. Change a component with the agent, or move and resize it in the editor.

Scenic packs with their own photograph need the Roku app for now. Select a panel in Preview to read its contents and see what OK opens. Enlarge preview on desktop to inspect the TV layout. Choose a wallpaper and then Customize to export your changes. Screens use sample data and the TV uses the active profile’s colors. See [photo credits](REFERENCES.md#workspace-photographs).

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

## Layouts

The catalog holds 118 plugins across 15 categories, including screen layouts, bar mods that move or trim the top bar, and icon packs for the rail. The first six entries below reinterpret ideas from OmaLauncher for a big screen and the MOD//CAST agent. See the [reference notes](REFERENCES.md) for credits, licenses and behavior differences. All ten fit below the shortcut row and add at most three widgets.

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

## Grid collection

These 22 layouts share one grid. The first row stays free for automatic rail shortcuts except in Daily shortcuts and Home launcher. See [Ready now](#ready-now) for the ones that work on the shared screen.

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

## Layout rules

A screen is a 1280 × 720 canvas. The grid starts at (40, 84) with 10 columns and 5 rows of 120 × 120 cells. Inset each outer edge by 4 pixels for 8 pixels between neighbors. A two-column tile in the first cell starts at (44, 88) and measures 232 × 112. Ordinary widgets start at y = 208. Check a side bar separately and leave its 224-pixel strip free. Avoid overlapping foreground items.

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

## App checks

Run `flutter test --no-pub test/store_test.dart test/layout_tv_test.dart` in the sibling `rat-cast` checkout with the Flutter SDK and cached npm `brs` interpreter available. The integration test compiles each bundled plugin through the phone compiler, then runs it and Undo against the Roku app's code. The phone reads the public store and retains missing bundled entries. Set `--dart-define=MOD_CAST_STORE_URL=https://your-host.example/catalog.json` at build time to use a hosted feed. Each session reads one catalog, with a five-second timeout and local fallback. The model can inspect, adapt and install plugins by ID. The model cannot choose a catalog URL.

## Workshop checks

Run `python3 -m unittest` and `python3 catalog.py --check` before distributing a catalog. Run `python3 offline.py workshop.html` for a self-contained store editor with the catalog, icon previews, typefaces and licenses included. With Playwright and Chromium available, `node check_workshop.cjs` opens an offline copy, validates every export and exercises a custom pack on desktop and mobile widths.

<p align="center"><sub>Built at <a href="https://ratlabs.tech">RatLabs</a>. Roku is a trademark of Roku, Inc. MOD//CAST is not affiliated with it.</sub></p>
