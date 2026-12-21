# Store roadmap

## Available locally

61 RAT 2 plugins in 15 categories (Scene layouts, bar mods and Icons packs), a model-readable framework guide, an inline JSON feed and offline validation. The TV renderer owns playback and supported widget types.

## Next release

- Publish a reviewed HTTPS catalog after owner approval. Keep the bundled catalog available offline. Show provenance, version, update details and compatibility before install.
- Run catalog validation and the phone compiler on each proposed plugin. Test all presets against a TV fixture and reject unsupported types and unknown fields.
- Add visual previews for each category. Let the agent describe required screen space and flag conflicts before adding a plugin.

## Future tools

- Allow users to export a selected group of widgets as a reusable plugin. Strip private text, images and profile data during export unless explicitly selected.
- Expand the next-event widget with reminders. Add daily briefing and service-health widgets using the app's existing data providers. Each new type needs a bounded refresh interval, stale-data handling and a renderer update.
- Add grouped movement, anchor points and snapping, multi-step undo and workspace previews. Preserve one video player and honor quiet motion.
- Add a review queue for community submissions, reproducible snapshots and version rollback. Keep remote plugins declarative and isolate provider credentials from every plugin.
