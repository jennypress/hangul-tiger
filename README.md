# Hangul with the Tiger — QR Audio Hub

Static website behind the 78 QR codes printed in **《Hangul with the Tiger》** (Jenny Press, 136 pp. adult Hangul workbook).

- **Live hub:** https://jennypress.github.io/hangul-tiger/hub
- **Track URL rule:** `https://jennypress.github.io/hangul-tiger/<track lowercase>` — e.g. `/a-02`, `/f-13`
- **QR 00 (hub):** https://jennypress.github.io/hangul-tiger/hub

## Tracks (78)

| Code | Tracks | Pages |
|---|---|---|
| QR 00 | Audio hub (welcome) | 2–5, 7–10, 127–134, 136 |
| A-01 – A-13 | Part 1 · The Vowels | 11–26 |
| B-01 – B-17 | Part 2 · The Consonants | 27–50 |
| C-01 – C-16 | Part 3 · Double Consonants & Compound Vowels | 51–70 |
| D-01 – D-11 | Part 4 · Final Consonants & Linking | 71–90 |
| E-01 – E-07 | Part 5 · Sound Change | 91–102 |
| F-01 – F-13 | Part 6 · Real Words | 103–126 |

Every track lives at `<track>/index.html` so the extensionless QR URL (`…/a-02`) resolves to a 200 OK page on GitHub Pages. Each page carries one MP3 at `audio/<track>.mp3` with a **Slow 0.75× / Normal 1×** playback toggle, previous/next navigation and a link back to the hub.

**Bilingual audio:** every instruction and explanation is spoken in English (`Aoede`), and only the Korean letters, words and example sentences are spoken in Korean (`ko-kr-podcaster-4`). Each track page lists its full audio script under **What you'll hear** (English guide lines + Korean words/sentences + the repeat list).

## Structure

```
hub/index.html      the Audio Hub (track directory + welcome track)
a-01 … f-13/        one page per track (QR destination)
audio/*.mp3         78 narrated tracks (≈58 min total)
assets/             style.css, app.js, cover, marks, favicon
404.html            friendly not-found page that redirects known track paths
```

No frameworks, no build step at runtime, no login, no cookies. `data/tracks.json` lists all tracks with pages and durations.

## Content source

Track text mirrors the printed pages: `assets/hangul-wb/wb/content_letters.py` (43 letter pages) and the page copy of the 136-page interior PDF. Pronunciation brackets follow 표준발음법; romanisation follows the Revised Romanization (국립국어원).

Audio is bilingual: English guidance in an English voice, Korean pronunciation in a Korean voice, joined with pauses for repetition. Scripts live at `sites/hangul-tiger-audio/scripts.json` (readable copies in `sites/hangul-tiger-audio/src/`, original Korean-only scripts kept in `src_kr/`).

## Edición en español

- **Centro de audio (ES):** https://jennypress.github.io/hangul-tiger/es/hub
- **Regla de URL:** `https://jennypress.github.io/hangul-tiger/es/<track lowercase>` — p. ej. `/es/a-02`, `/es/f-13`
- Todo vive bajo `es/` (`es/hub/`, `es/a-01 … f-13/`, `es/audio/*.mp3`, `es/assets/`); la edición en inglés de la raíz no cambia.
- El audio en español usa la misma pronunciación coreana (`ko-kr-podcaster-4`, con `a-03`/`a-04` ya ajustados) y guías habladas en español (`Sulafat`). El texto de las páginas y el guion de audio están en español.
- Generado por `sites/hangul-tiger-es/` (`scripts_es.py`, `gen_audio_es.py`, `build_site_es.py`).
