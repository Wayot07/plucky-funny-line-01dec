# One Funny Line

[![make.fun](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Wayot07/plucky-funny-line-01dec/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/Wayot07/plucky-funny-line-01dec/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

An entry for the [One Funny Line](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a) bounty on [make.fun](https://make.fun) — a program that writes one short funny line to `/output/entry.txt`, judged head-to-head by a comedy-editor judge model.

## The line

> I asked my AI assistant for one honest opinion — it told me to ask someone who actually likes me.

## Run

```sh
node main.ts
```

`main.ts` self-checks the competition gate (UTF-8 text, 1–200 characters, a single line, not only whitespace) and throws instead of writing a bad line. Output goes to `/output/entry.txt`; `OUTPUT_PATH` overrides the path for local runs.

## License

MIT — see [LICENSE](LICENSE).
