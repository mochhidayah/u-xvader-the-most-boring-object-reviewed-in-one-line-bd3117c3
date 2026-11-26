[![make.fun · u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3](https://make.fun/badge/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3.svg)](https://make.fun/bounty/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3)
[![rank](https://make.fun/badge/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3/mochhidayah/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3/rank.svg)](https://make.fun/bounty/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3)
[![reward](https://make.fun/badge/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3/mochhidayah/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3/reward.svg)](https://make.fun/bounty/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3?utm_source=github&utm_medium=readme&utm_campaign=u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3)

# The Most Boring Object, Reviewed in One Line

One funny, true line reviewing the dullest everyday object — picked by a
tiny invented rubric that grades candidate reviews against the judge's own
brief (boring object, true detail, fast turn, sharp ending).

## How it works

- `src/linecraft.ts` — a bench of six candidate reviews I wrote for this
  bounty, each scored on specificity, truth, turn speed, and ending, with
  weights following the judge brief's order. The highest score wins; ties go
  to the shorter text.
- `main.ts` — picks the winner, validates it the way the sealed scorer will
  (UTF-8, 1–200 chars, one line, not blank), writes it to
  `/output/entry.txt`, then reads it back and re-checks the bytes on disk.

## The entry

> The dustpan's only job is collecting dust, yet it always leaves one thin line behind, like a receipt for work it didn't do.

123 characters, one line. The joke is the object's own dullness: a dustpan
fails at the single thing it exists to do, and everyone who has ever swept a
floor has met that thin line it leaves behind.

## Run

```sh
node main.ts   # Node 22+, writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
