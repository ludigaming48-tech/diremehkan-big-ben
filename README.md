# big-ben — serial "Yang Diremehkan, Ternyata…"

Komposisi: `BigBenShort` (Remotion 4 + Three.js, 1080×1920, 30 fps, 1906 frame = 63.520 dtk).
Dibuat dari template Kentang v3 (`../template/`, lihat `../SETUP.md`).

- Dunia 3D: `src/videos/big-ben/` (world/paint/build/cast/lights/grade/story/words/Bridge).
- Audio: `../audio/mix.wav` — TIDAK ikut di repo ini; mux di VM setelah render.

## Cara render

1. Tab **Actions** > **Render BigBenShort chunks** > **Run workflow** > mode `test`
   (30 frame pertama — validasi pipeline: npm ci + Chrome + BigBenShort jalan).
2. Kalau test lolos, Run workflow > mode `full` (10 job paralel).
3. Download 10 artifact `big-ben-p*.zip`, taruh di `out/big-ben/frames-*/`,
   rakit mp4 bisu, lalu mux `../audio/mix.wav` di VM:
   `ffmpeg -framerate 30 -i out/big-ben/frames-%04d.jpg -i ../audio/mix.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest big-ben-final.mp4`
   (lalu loudnorm -14 LUFS seperti Kentang v3 bila perlu).

## Rentang chunk (dihitung dari TOTAL=1906, bukan copy-paste Kentang)

| chunk | range |
|-------|-------|
| p01 | 0-190 |
| p02 | 191-381 |
| p03 | 382-572 |
| p04 | 573-763 |
| p05 | 764-954 |
| p06 | 955-1145 |
| p07 | 1146-1336 |
| p08 | 1337-1527 |
| p09 | 1528-1718 |
| p10 | 1719-1905 |

Tidak ada mining / crypto — ini render video biasa (Remotion + Three.js).
