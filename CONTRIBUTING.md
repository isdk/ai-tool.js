# Contributing

Please feel free to file GitHub Issues or propose Pull Requests. We're always happy to discuss improvements to this library!

## Line Endings

The repository is normalized to LF (see [`.gitattributes`](./.gitattributes)): text files are stored with LF in Git and checked out with LF on every platform. These attributes take precedence over your local `core.autocrlf` setting, but configuring it consistently avoids confusing checkout warnings:

```shell
git config --global core.autocrlf input   # Linux / macOS
git config --global core.autocrlf false   # Windows
```

Please do not commit files with CRLF line endings — some tests assert exact file sizes and content hashes, so a converted fixture breaks the suite on other machines. If you add a binary asset (images, fonts, models, `*.wasm`, archives), make sure its extension is listed as `binary` in `.gitattributes` so Git never rewrites its bytes; Windows scripts (`*.bat`, `*.cmd`) are the one exception and are kept as CRLF.

## Code Style

```shell
pnpm run style       # prettier --check + eslint
pnpm run style:fix   # prettier --write + eslint --fix
```

Linting uses ESLint 9's flat config in [`eslint.config.mjs`](./eslint.config.mjs), built on [`@antfu/eslint-config`](https://github.com/antfu/eslint-config) with the stylistic and opinionated layers switched off: ESLint only guards correctness, and TypeScript formatting is deliberately not enforced. Prettier covers Markdown, JSON and YAML only: `pnpm run format` checks them, `pnpm run format:fix` rewrites them. Never run bare `prettier "<glob>"` — without `--check`/`--write` it prints every matched file and skips `.prettierignore`, which pulls in the whole `.cache` model directory.

The codebase carries years of unlinted code, so keep the rule set narrow: when a new rule floods the log, disable that layer in `eslint.config.mjs` (with a comment) instead of mass-editing sources. Mark intentional violations with an inline `eslint-disable` and a `--` reason rather than changing the code.

## Documentation

References to code point at files and symbols, never at line numbers: write "`CmdArgParser.parse()` in `src/utils/command-parser/parser.ts`", never that same path with a line number appended. A line number drifts the moment anything above it moves, and a stale one is worse than none — it sends the reader to the wrong code with an air of authority. `tool-rpc`'s hand-written docs accumulated 141 such references, sampled 5–94 lines off, and they were deleted wholesale; a test there (`test/docs-line-refs.test.ts`) now fails the suite on any new one. A claim that really is about one specific line belongs in a test, not in prose.

## Testing

```shell
pnpm test
```

## Releasing

Releases are supposed to be done from `main`, version bumping is automated through [`commit-and-tag-version`](https://github.com/absolute-version/commit-and-tag-version) (run via `pnpm dlx`, so it is not a dev dependency). The `release` script also rebuilds the generated API docs under `docs/api` and commits them:

```shell
pnpm run release -- --dry-run  # verify output manually
pnpm run release               # follow the instructions from the output of this command
```
