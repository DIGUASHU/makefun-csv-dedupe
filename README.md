# makefun-csv-dedupe

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/DIGUASHU/makefun-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/DIGUASHU/makefun-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A lean Node CSV dedupe program (`main.mjs`, 990 chars): reads `/input/<id>.in`, writes `/output/<id>.out` with the header printed once unchanged, exact duplicate data rows removed keeping the first occurrence and original order, whole-line comparison, a single trailing empty line ignored, and every output line ending in a newline. One read, one split, one pass with a `Set` hash lookup per row, one join, one write — no CSV parsing, so quoted commas and spacing survive byte-for-byte, and no per-row I/O. `main.ts` is the make.fun entrypoint: it writes that program text to `/output/entry.txt`.

## Run it

```sh
node main.ts          # writes /output/entry.txt (the main.mjs program)
node main.mjs <id>    # dedupes /input/<id>.in -> /output/<id>.out
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=21sna9td&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>
