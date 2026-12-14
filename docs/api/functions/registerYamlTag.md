[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / registerYamlTag

# ~~Function: registerYamlTag()~~

> **registerYamlTag**(`tags`): `void`

Defined in: @isdk/util/dist/index.d.ts:372

Registers custom YAML tags to be used in parsing and stringifying YAML content.

## Parameters

### tags

`"map"` \| `"null"` \| `"binary"` \| `ScalarTag` \| `CollectionTag` \| `"bool"` \| `"float"` \| `"floatExp"` \| `"floatNaN"` \| `"floatTime"` \| `"int"` \| `"intHex"` \| `"intOct"` \| `"intTime"` \| `"merge"` \| `"omap"` \| `"pairs"` \| `"seq"` \| `"set"` \| `"timestamp"` \| `Tags`

A single tag or an array of tags to register.

## Returns

`void`

## Example

```typescript
import { registerYamlTag } from './yaml';

const customTag = {
  tag: '!custom',
  resolve: (value) => `resolved-${value}`,
};
registerYamlTag(customTag);
```
