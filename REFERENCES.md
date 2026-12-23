# Reference notes

Six store layouts reinterpret ideas from public widgets in the [OmaLauncher widget store](https://simonschubert.github.io/omarchy-widgets/index.json). They were read as references in December 2026. No OmaLauncher source code, artwork or text was copied. Each MOD//CAST layout is a new `.rat` scene that uses the TV's own widget types. The listed widgets are MIT licensed.

| MOD//CAST layout | OmaLauncher reference | License | What differs on the TV |
| --- | --- | --- | --- |
| [Departure board](plugins/split-flap.rat) | `lev333-loh/split-flap` | MIT | No flip animation or tap targets. It shows the clock, weather and next calendar event in three framed panels. |
| [Year in view](plugins/year-progress.rat) | `simonschubert/year-progress` | MIT | Shows only day and year percentages beside a month grid. There are no week or month bars. |
| [Single task](plugins/focus.rat) | `simonschubert/focus` | MIT | A fixed 25-minute timer and one checklist line. Change the time with the agent, not with 5-minute buttons. |
| [Three small wins](plugins/todo.rat) | `simonschubert/todo` | MIT | The list lives in the scene, not in `~/notes/todo.md`. Ask the agent to check off tasks. |
| [Wall calendar](plugins/month-board.rat) | `simonschubert/calendar` | MIT | A text month grid with today in brackets, plus the weekday and date. |
| [Two time zones](plugins/world-clock.rat) | `alphariusem/two-zone-clock`, `simonschubert/world-clock` | MIT | Compares local time with UTC only. It has no per-zone weather. A tile opens World clocks for other cities. |

Market watch takes its idea from `martinwozenilek/markets` (MIT). Its quotes come from the TV's own top-bar market feed, so the widget makes no requests of its own.

OmaLauncher widgets run on a phone and accept touch. MOD//CAST layouts run on a Roku that has a remote but no touch input, so the agent or a destination tile does the work that a tap does there.

## Workspace mod packs

The pack designs use three patterns from other projects.

* [OmaLauncher’s OWL library](https://github.com/SimonSchubert/omarchy-widgets) includes calendar, focus, world clock and checklist widgets. Workplace combines these functions using the TV calendar, local countdown and editable checklist. Daylight field desk and Market sessions use the TV’s zone database.
* [Omarchy Menu Sysmon](https://plugins.omarchy.org/plugin.html?id=rfaile313.menu-sysmon) keeps health signals close to the controls that need them. Service desk and Release desk use MOD//CAST’s service status tool. Neither requests access to host metrics or runs commands.
* [Home Assistant dashboard cards](https://www.home-assistant.io/dashboards/cards) combine independent cards into resizable views. The store editor uses that approach to swap one component at a time and retain its grid position. It exports plain RAT 2.

The site preview uses illustrative information. All installed live data comes from the viewer’s TV. Game scores are manual. Video slots display the existing docked player. None of these layouts includes third-party code or asks for credentials.

## Storefront

[Raycast Store](https://www.raycast.com/store) informed search and featured discovery. [Home Assistant Sections](https://www.home-assistant.io/dashboards/sections/) informed grouped controls and previews. Cover illustrations are separate from the device layout. The preview reuses the MOD//CAST pond, koi, pet and plant assets. The horizon is the supplied synth-horizon wallpaper. The launch cover uses the packaged SpaceX photograph spacex-0.jpg (SpaceX, CC0). Space Grotesk is bundled under the SIL Open Font License in assets/fonts/SPACE-LICENSE.txt.

## Typeface

The store uses [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) from [Nerd Fonts](https://github.com/ryanoasis/nerd-fonts), reduced to the characters the page needs. SIL Open Font License 1.1, in `assets/fonts/JETBRAINS-MONO-LICENSE.txt`.

## Workspace photographs

The web previews reuse the same cropped JPEGs as the TV. Store cards redraw photographs as black and white lines. The original photographers and licenses follow.

* [Downtown LA at Sunset](https://commons.wikimedia.org/wiki/File:Downtown_LA_at_Sunset..jpg) by Kevin Stanchfield, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Changed: cropped for the TV, and redrawn as black and white lines on the store card.
* [Downtown Los Angeles at Night](https://commons.wikimedia.org/wiki/File:Downtown_Los_Angeles_at_Night.jpg) by Camiloarenivar, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changed: cropped for the TV, and redrawn as black and white lines on the store card. Both versions, and pictures of them, keep the CC BY-SA 4.0 license.
* Aurora Watch card: [Earth observation from Expedition 23](https://images.nasa.gov/details/iss023e058455), NASA JSC. After Hours card: [iss061e123466](https://images.nasa.gov/details/iss061e123466), NASA JSC. NASA media, not subject to US copyright. Redrawn as lines.
* Quiet Studio card: [Misty pines](https://polyhaven.com/a/misty_pines) by Greg Zaal, CC0. Redrawn as lines.
* Starlink night arc by Charles & Maggie Boyer, Falcon Heavy first launch and Falcon 9 long exposure by SpaceX, CC0 via Wikimedia Commons.
* Game Day banner: [Lion](https://www.artic.edu/artworks/70989), Rosa Bonheur (French, 1822–1899), c. 1880. Art Institute of Chicago, CC0. Cut out, relit, cropped and redrawn as lines.
* Radio Shift banner: [Bust of Saïd Abdullah of the Darfour People](https://www.artic.edu/artworks/18751), Charles-Henri-Joseph Cordier (French, 1827-1905) Cast by Eck et Durand Fondeur (French, 19th century), 1848. Art Institute of Chicago, CC0. Cut out, relit, cropped and redrawn as lines.
* Saved page: [Bust of Paris](https://www.artic.edu/artworks/102591), Antonio Canova (Italian, 1757–1822), 1809. Art Institute of Chicago, CC0. Cut out, relit, cropped and redrawn as lines.
* No-results page: [Siege Helmet](https://www.artic.edu/artworks/112097), Probably Italian, 1610/20. Art Institute of Chicago, CC0. Cut out, relit, cropped and redrawn as lines.
* Error page: [Asakurajô (Old Man Asakura) Noh mask](https://www.artic.edu/artworks/22591), Japan, 16th century. Art Institute of Chicago, CC0. Cut out, relit, cropped and redrawn as lines.

### Lab pictures

Cropped, darkened and redrawn as lines.

* chip-die: [Intel-pentium-ii-dixon-die-shot-high-resolution-stitched](https://commons.wikimedia.org/wiki/File:Intel-pentium-ii-dixon-die-shot-high-resolution-stitched.jpg), Martijn Boer, Public domain.
* chip-city: [Freescale MPC8245 integrated processor die shot - 38190302045](https://commons.wikimedia.org/wiki/File:Freescale_MPC8245_integrated_processor_die_shot_-_38190302045.jpg), Martijn Boer, Public domain.
* rack-cables: [Rear of rack at NERSC data center - closeup](https://commons.wikimedia.org/wiki/File:Rear_of_rack_at_NERSC_data_center_-_closeup.jpg), Derrick Coetzee from Berkeley, CA, USA, CC0.
* control-panel: [TOSBAC 3400 control panel](https://commons.wikimedia.org/wiki/File:TOSBAC_3400_control_panel.jpg), Darklanlan, CC0.
* patch-board: [Heath Electronic Analog Computer at CHM](https://commons.wikimedia.org/wiki/File:Heath_Electronic_Analog_Computer_at_CHM.jpg), Tomwsulcer, CC0.
* server-aisle: [Discover Supercomputer 5](https://images.nasa.gov/details/GSFC_20171208_Archive_e002027), NASA GSFC, NASA media, not subject to US copyright.
* slots: [Motherboard Circuits](https://stocksnap.io/photo/motherboard-circuits-ZWJROMU2JB), Lenharth Systems, CC0 1.0.
* socket: [Technology Motherboard](https://stocksnap.io/photo/technology-motherboard-WPVZRVZJTB), Lenharth Systems, CC0 1.0.
* chip-pins: [Cpu Processor](https://stocksnap.io/photo/cpu-processor-9YQOWPBCGM), Tim Sullivan, CC0 1.0.
* circuit: [Computer Circuit Board Macro](https://www.rawpixel.com/image/5966842/computer-circuit-board-macro), Unknown, CC0 1.0, via rawpixel.
* test-chamber: [Environmental Testing](https://images.nasa.gov/details/PIA04419), NASA JPL, NASA media, not subject to US copyright.
* vacuum-chamber: [1301127](https://images.nasa.gov/details/1301127), EMMETT GIVEN, NASA media, not subject to US copyright.
* scope: [Tube and beam control knobs of Dual-beam Cathode Ray Oscillograph 322-A, DuMont Laboratories, c. 1950s](https://commons.wikimedia.org/wiki/File:Tube_and_beam_control_knobs_of_Dual-beam_Cathode_Ray_Oscillograph_322-A,_DuMont_Laboratories,_c._1950s.jpg), Daderot, CC0.

### Preview wallpapers

Aurora, Deep Ocean, Ember, Forest Mist, Ice, Nebula, Neon Dusk and Synth Horizon come from the supplied MOD//CAST generic wallpaper collection.
