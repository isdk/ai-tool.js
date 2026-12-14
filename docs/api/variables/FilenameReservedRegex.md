[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / FilenameReservedRegex

# Variable: FilenameReservedRegex

> `const` **FilenameReservedRegex**: `RegExp`

Defined in: @isdk/util/dist/index.d.ts:474

Regular expression pattern for reserved characters in a filename.

Matches characters that are not allowed in filenames across operating systems:
`<`, `>`, `:`, `"`, `/`, `\\`, `|`, `?`, `*`, and control characters `\u0000-\u001F`.

**Important:** Do not use the `g` flag on this regex directly. When a regex with the `g` flag is executed
multiple times, it will begin where it left off on the last match.
Use filenameReservedRegex instead for repeated matching.
