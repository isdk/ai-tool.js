# Contributing

Please feel free to file GitHub Issues or propose Pull Requests. We're always happy to discuss improvements to this library!

## Line Endings

The repository is normalized to LF (see [`.gitattributes`](./.gitattributes)): text files are stored with LF in Git and checked out with LF on every platform. These attributes take precedence over your local `core.autocrlf` setting, but configuring it consistently avoids confusing checkout warnings:

```shell
git config --global core.autocrlf input   # Linux / macOS
git config --global core.autocrlf false   # Windows
```

Please do not commit files with CRLF line endings — some tests assert exact file sizes and content hashes, so a converted fixture breaks the suite on other machines. If you add a binary asset (images, fonts, models, `*.wasm`, archives), make sure its extension is listed as `binary` in `.gitattributes` so Git never rewrites its bytes; Windows scripts (`*.bat`, `*.cmd`) are the one exception and are kept as CRLF.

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
