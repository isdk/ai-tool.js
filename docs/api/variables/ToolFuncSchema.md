[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ToolFuncSchema

# Variable: ToolFuncSchema

> `const` **ToolFuncSchema**: `object`

Defined in: @isdk/ai-tools/packages/tool-func/dist/index.d.ts:1390

**`Internal`**

Defines the schema for `ToolFunc` properties, used by `AdvancePropertyManager`.
This controls how properties are assigned and exported.

## Type Declaration

### alias

> **alias**: `object`

#### alias.type

> **type**: `string`[]

### asyncFeatures

> **asyncFeatures**: `object`

#### asyncFeatures.type

> **type**: `string`

### depends

> **depends**: `object`

#### depends.exported

> **exported**: `boolean`

#### depends.type

> **type**: `string`

### description

> **description**: `object`

#### description.type

> **type**: `string`

### func

> **func**: `object`

#### func.type

> **type**: `string`

#### func.assign()

> **assign**(`value`, `dest`, `src?`, `name?`, `options?`): `string` \| `Function`

##### Parameters

###### value

`string` \| `Function`

###### dest

[`ToolFunc`](../classes/ToolFunc.md)

###### src?

[`ToolFunc`](../classes/ToolFunc.md)

###### name?

`string`

###### options?

`any`

##### Returns

`string` \| `Function`

### isApi

> **isApi**: `object`

#### isApi.type

> **type**: `string`

### name

> **name**: `object`

#### name.type

> **type**: `string`

### params

> **params**: `object`

#### params.type

> **type**: `string`

### result

> **result**: `object`

#### result.type

> **type**: `string`

### scope

> **scope**: `object`

Declared *before* `func` on purpose: `assign()` walks the schema in declaration order and the
`func` hook compiles a function-expression string against `dest.scope`, so the scope must
reach the instance first. Kept out of the exported data (`exported: false`) like `depends`:
it holds runtime references, not serializable metadata.

It is an accessor so that writing `tool.scope = ...` rebinds the func the way passing a new
scope to the constructor does, instead of leaving the func on the old bindings.

#### scope.exported

> **exported**: `boolean`

#### scope.type

> **type**: `string`

#### scope.get()

> **get**(`this`): `any`

##### Parameters

###### this

`any`

##### Returns

`any`

#### scope.set()

> **set**(`this`, `value`): `void`

##### Parameters

###### this

`any`

###### value

`any`

##### Returns

`void`

### scopeBind

> **scopeBind**: `object`

Declared *before* `scope` and `func`: `assign()` walks the schema in declaration order, and both
the func hook and the `scope` setter compile against the mode in force. Exported, unlike
`scope`, because it says how the exported func string has to be compiled wherever it runs; left
out of the record while it is still the default (`skipDefault`).

#### scopeBind.exported

> **exported**: `boolean`

#### scopeBind.type

> **type**: `string`

#### scopeBind.value

> **value**: `"snapshot"`

#### scopeBind.get()

> **get**(`this`): `any`

##### Parameters

###### this

`any`

##### Returns

`any`

#### scopeBind.set()

> **set**(`this`, `value`): `void`

##### Parameters

###### this

`any`

###### value

`any`

##### Returns

`void`

### setup

> **setup**: `object`

#### setup.type

> **type**: `string`

### stream

> **stream**: `object`

#### stream.type

> **type**: `string`

### tags

> **tags**: `object`

#### tags.type

> **type**: `string`[]

### title

> **title**: `object`

#### title.type

> **type**: `string`
