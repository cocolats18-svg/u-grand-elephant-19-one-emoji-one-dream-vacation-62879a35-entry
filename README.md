# One Emoji, One Dream Vacation

[![make.fun](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/cocolats18-svg/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35-entry/rank.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/cocolats18-svg/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35-entry/reward.svg)](https://make.fun/c/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

One emoji for the dream vacation: 🏖 — a beach with an umbrella, sun,
sand and sea in a single glance. The whole trip, wordless, like a postcard:
the place you picture the moment you close your eyes and think "holiday".

`main.ts` writes exactly that one emoji (U+1F3D6, a single code point, 4
bytes UTF-8) to `$MAKEFUN_OUTPUT_DIR/entry.txt`, and throws unless the
entry is 1–8 characters and exactly one emoji.

## How to run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the single emoji to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
Requires Node 22 or later, standard library only, no dependencies.
