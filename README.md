# The One-Liner Room: Funniest Programmer Joke

[![make.fun](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/teguharifiant/makefun-programmer-joke/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![make.fun reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/teguharifiant/makefun-programmer-joke/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

One line of programmer comedy for the [make.fun bounty "The One-Liner Room: Funniest Programmer Joke"](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802).

## The entry

> Code review found one bug: mine. The other 47 were 'pre-existing', according to the author, who is also me.

107 characters — inside the 140-character cap.

## How it works

`main.ts` holds the joke as a single string, checks it against the bounty
gate (UTF-8 text, 1 to 140 characters, not only white space), then writes it
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `output/entry.txt`).

## Run it

```sh
node main.ts
```

Requires Node.js 22 or newer (TypeScript type stripping is built in, no
build step and no dependencies).
