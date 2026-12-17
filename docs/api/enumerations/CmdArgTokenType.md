[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / CmdArgTokenType

# Enumeration: CmdArgTokenType

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:57](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L57)

CmdArgToken types for lexical analysis.

## Enumeration Members

### ASSIGN

> **ASSIGN**: `"ASSIGN"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:62](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L62)

Assignment operator (default: '=' or ':')

***

### COMMA

> **COMMA**: `"COMMA"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:60](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L60)

Argument delimiter (default: ',')

***

### EOF

> **EOF**: `"EOF"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:58](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L58)

***

### IDENTIFIER

> **IDENTIFIER**: `"IDENTIFIER"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:78](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L78)

Valid JS identifier (excluding reserved words like true/false)

***

### L\_BRACE

> **L\_BRACE**: `"L_BRACE"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:72](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L72)

Left curly brace '{'

***

### L\_BRACKET

> **L\_BRACKET**: `"L_BRACKET"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:68](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L68)

Left square bracket '['

***

### L\_PAREN

> **L\_PAREN**: `"L_PAREN"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:64](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L64)

Left parenthesis '('

***

### R\_BRACE

> **R\_BRACE**: `"R_BRACE"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:74](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L74)

Right curly brace '}'

***

### R\_BRACKET

> **R\_BRACKET**: `"R_BRACKET"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:70](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L70)

Right square bracket ']'

***

### R\_PAREN

> **R\_PAREN**: `"R_PAREN"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:66](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L66)

Right parenthesis ')'

***

### RAW

> **RAW**: `"RAW"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:80](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L80)

Raw text segment, used for expressions or unquoted strings

***

### STRING

> **STRING**: `"STRING"`

Defined in: [@isdk/ai-tools/packages/ai-tool/src/utils/command-parser/types.ts:76](https://github.com/isdk/ai-tool.js/blob/99ea904bbfed48bf26e0e565fee3387302d048f4/src/utils/command-parser/types.ts#L76)

Quoted string "..." or '...' or `...`
