# Music Corner update (stage 1)

Run locally: `python3 -m http.server 8000`, open http://localhost:8000.
Deploy: commit to the GitHub Pages repo as before. No build step, dependencies, new environment variables or database migration.
Backup: keep your original ZIP.

## Added
- music-studio.js / music-studio.css: tabs, mini player, spinning cover, mute, Space/M keys, sleep timer.

## Modified
- script.js (player section only): queue (next, add, up/down, remove, clear), sequential/repeat all/repeat one, non-destructive shuffle, skip failed tracks, empty categories no longer stop playback.
- music-shared.js, music-plus.js: "Berikutnya" and "+ Antrean" buttons.
- index.html: loads the two new files. sw.js: new cache version and file list.
- Deleted: none.

## Tested (headless Chromium, 360px and 1280px)
Upload 3 WAV files, add/play next, play, next, move up, remove from queue, timer pause/resume and "pause" on expiry. No page errors or horizontal overflow.

## Not tested
Supabase library and admin, shuffle, repeat modes, "stop" and "finish song" timer actions, removing the playing track, reload restore, real Android device, other site pages.

## Not built yet
Combined library (search, filters, sorting, bulk actions, duplicates, statistics), saved queues, drag and drop, history/recently played, recommendations, M4A upload, playlists for local tracks, new admin features.

## Check yourself
The repo has no SQL file, so Supabase RLS and storage policies were not audited. Confirm only admins can insert, update or delete songs, tags and files in the `music` bucket. That bucket serves public URLs, so don't put private audio in it. Local uploads stay in this browser only.
