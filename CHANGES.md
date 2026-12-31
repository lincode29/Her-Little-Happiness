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

## Stage 2: unified Jelajah search and title bar icons
- Added music-search.js: one search over title, artist, category, mood and activity (every word must match).
- script.js: removed the Kategori/Mood/Aktivitas accordion and "Reset pilihan"; their data stays.
- music-plus.js, music-shared.js: expose their live data to search; shared data is refetched when Jelajah opens.
- music-studio.js/.css: search and timer icons in the title bar replace the two text tabs.
- index.html, sw.js: load and cache the new file. No database changes.

Tested at 360px and 1280px with mocked Supabase data: the five fields, partial/case/multi-word, no result, mood change, edit and delete, favorite and play for a local song, keyboard access to the timer icon, icons hidden on the Mood page.
Not tested: your real Supabase data, favorite/play for shared songs, Saran Lagu entries in results, static SONGS entries, tablets, real devices.
Limitation: songs uploaded to Musikku have no mood or activity fields, so they match by title, artist and category only.

## Stage 3
- Musikku upload/edit form: Mood and Aktivitas checkboxes (old songs keep working), and .m4a accepted.
- Saved queues: name, save, open, overwrite, delete. Deleted local songs are skipped. Stored in this browser only.
- Shuffle history now resets when a new queue is opened.

Tested at 360px and 1280px (mocked Supabase): local mood/activity search and edit, shared favorite/play, shuffle, the three repeat modes, removing the playing track, "stop" and "finish song" timer actions, timer restore after reload, saved queues.
Not tested: M4A playback, real Supabase, tablets, real devices.

## Stage 4: Pustaka tab
- New music-library.js: filters, sorting, multi-select actions, playlists, play history, statistics, recommendations, duplicate check, drag-to-reorder queue.
- script.js, music-plus.js, music-shared.js, music-studio.js/.css, index.html, sw.js updated. No database changes.
- Playlists use the same storage as Musik Publik playlists, so they can mix both sources (the Musik Publik tab shows only the public songs in them). History and playlists stay in this browser.
- Fixed: floating buttons covered the mini player on phones.

Tested in headless Chromium (mocked Supabase): sorting, filters, bulk queue/favorite/playlist/delete, mixed playlist after reload, remove from and delete playlist, play all, history and clear, statistics, duplicate detection, drag with mouse.
Not tested: touch drag on a real phone, real Supabase, tablets.
Still missing from the full brief (main items): multi-file upload, upload progress, automatic metadata reading, playlist rename/description/artwork/reordering, sort by duration, resume last position, backup export, next/previous keyboard shortcuts.

## Stage 5
- New music-extra.js: multi-file upload with progress and ID3 title/artist reading, playlist rename/description/image/song order, "Lanjutkan mendengarkan" (never autoplays), data backup and restore (no audio files), Shift+N / Shift+P.
- 50 MB per-file limit for local audio (new limit). Duration sorting added to Pustaka. Tabs now wrap on narrow phones.
- Playlist details, durations and resume position are stored in this browser.

Tested at 360px and 1280px in headless Chromium: the features above except the 50 MB limit. ID3 reading was checked with one generated MP3 and the filename fallback.
Still outside this work: album/genre/year metadata, embedded cover art, admin page changes, Supabase security audit, full-site regression, real-device testing.

## Mini player dan navigasi Koleksi
- Mini player: ⏮, ⏯, ⏭, ⋮ (Favorit, Acak, Ulangi, Tambah ke Playlist).
- Bar Semua/Favorit/Playlist tidak sticky lagi.
- Cache sw.js naik ke hlh-v8.

## Sinkron Putar/Jeda
- Tombol mini player mengikuti status audio asli (ikon Putar/Jeda).
- Header Music Corner dibuat solid agar tab koleksi tertutup saat digulir. Cache hlh-v9.
- Tab Semua/Favorit/Playlist memakai gaya chip Pustaka. Cache hlh-v10.
- Tab Semua/Favorit/Playlist kini sticky di bawah header (menggantikan perilaku gulir di belakang header). Cache hlh-v11.
- Musik Publik: ambil semua baris bertahap, tampil per 100, unduh dari menu ⋮, putar offline. Cache hlh-v12.
- Antrean dan Favorit masuk menu ⋮ Musik Publik; Musikku tampil per 100; daftar publik tampil sebelum semua termuat. Cache hlh-v13.
- Download Manager terpusat: Download di semua menu ⋮ termasuk mini player, batal, daftar Downloaded Music, salinan lokal diprioritaskan. Cache hlh-v14.
- Lima kontrol ikon di pemutar utama; subbagian Downloaded di Musik Publik (otomatis saat offline). Cache hlh-v15.
- Baris atas: Favorit, Sebelumnya, Putar, Berikutnya, menu; baris bawah: Antrean, Download, Putar berikutnya. Sampul disimpan lokal dan ditanam ke MP3. Cache hlh-v16.
- Tab Downloaded pindah ke bar atas sebagai Unduhan; tab Katalog dihapus. Cache hlh-v17.
- Kartu hasil Jelajah kini punya menu ⋮ berisi Download. Cache hlh-v18.
- Urutan lengkap (6 opsi), filter Kategori/Mood/Aktivitas di Musikku, ikon Antrean/Putar selanjutnya/Playlist di daftar lagu, antrean tanpa duplikat. Cache hlh-v19.
- Musikku: tombol Semua sebaris dengan filter; aksi lagu Favorit, Antrean, Putar/Jeda (tengah), Putar selanjutnya, Playlist. Cache hlh-v20.
- Musik Publik dan Diputar (antrean, terakhir diputar): Favorit, Antrean, Putar/Jeda, Putar selanjutnya, Playlist. Cache hlh-v21.
- Perbaikan offline: cache versi lama dihapus, batas tunggu sinyal lemah, audio unduhan siap dalam ketukan yang sama. Cache hlh-v22.
- Daftar Unduhan muncul walau internet mati tapi tersambung; terbuka otomatis saat offline; tombol Putar semua. Cache hlh-v23.
