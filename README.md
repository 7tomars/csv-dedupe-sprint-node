# csv-dedupe-sprint-node

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/7tomars/csv-dedupe-sprint-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/7tomars/csv-dedupe-sprint-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A dependency-free Node CSV dedupe in 983 characters: one read, one `indexOf`
scan, one join. Exact whole lines are the Set keys — no field parsing, no
trimming — so quoted commas, spaces and CRLF endings survive untouched, the
header is kept first (a repeated header drops as a duplicate), first
occurrences win in original order, an unterminated last row gains its
newline, and no trailing empty piece is produced after a final newline.

## Run it

```sh
node main.ts                 # writes /output/entry.txt (the main.mjs program)
cp /output/entry.txt main.mjs
node main.mjs <id>           # /input/<id>.in -> /output/<id>.out
node main.mjs                # or dedupe every /input/*.in
```

Ids may be a bare id, `<id>.in`, or a path; several ids may be given.

## How it works

Each line is sliced once, newline included, so the slice is both the Set key
and the output piece — no lines array, no per-row string building, and one
final `join("")`. `seen.size` before/after `add` gives a single hash lookup
per row instead of `has()` + `add()`. The whole file is read synchronously,
which beats streaming line readers on large inputs in Node.

Verified against an independent oracle on hand cases (empty file, header
only, repeated header, blank rows, CRLF, quoted commas, missing final
newline) plus 300 randomized inputs, in both argv and scan modes; a
300k-row / 8.7 MiB input dedupes to 150,001 lines in ~0.85 s wall including
Node startup on the build machine. Variants (split/Set/join, scan/concat)
were benchmarked on 300k–1M rows; this scan won or tied on duplicate-heavy
and unique-heavy data alike.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>
