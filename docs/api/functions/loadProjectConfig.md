[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / loadProjectConfig

# Function: loadProjectConfig()

> **loadProjectConfig**(`dir?`, `basename?`): `any`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/load-config.ts:31](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/load-config.ts#L31)

Loads the project level config file (`.ai.config.yaml`/`.ai.config.yml`/`.ai.config.json`) from `dir`,
which defaults to the current working directory.

Note: `ConfigFile.loadSync` can't append the extension to `.ai.config` (path.extname of that name
is `.config`), so the extensions are tried one by one here.

## Parameters

### dir?

`string` = `...`

### basename?

`string`

## Returns

`any`
