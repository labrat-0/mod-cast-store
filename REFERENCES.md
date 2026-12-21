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
