[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / ErrorCode

# Enumeration: ErrorCode

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:15

HTTP 状态码与业务错误码枚举

## Remarks

包含标准 HTTP 状态码及业务扩展码，用于统一错误处理
- 1xx: 信息响应
- 2xx: 成功响应
- 3xx: 重定向
- 4xx: 客户端错误
- 5xx: 服务器错误
- 499: 客户端断开（自定义，非标准 HTTP 状态码）

## Enumeration Members

### Aborted

> **Aborted**: `499`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:89

499 - 客户端断开连接（非标准 HTTP 状态码）

***

### Accepted

> **Accepted**: `202`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:25

202 - 请求已接收，正在异步处理

***

### BadGateway

> **BadGateway**: `502`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:97

502 - 作为网关或代理时收到无效响应

***

### BadRequest

> **BadRequest**: `400`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:43

400 - 请求语法错误或参数无效

***

### Conflict

> **Conflict**: `409`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:61

409 - 请求与资源当前状态冲突

***

### Continue

> **Continue**: `100`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:17

100 - 服务器已收到请求的初始部分，客户端应继续发送请求

***

### Corruption

> **Corruption**: `409`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:63

409 - 资源冲突/损坏（Conflict 的业务语义别名）

***

### Created

> **Created**: `201`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:23

201 - 请求成功且已创建新资源

***

### FailedDependency

> **FailedDependency**: `424`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:79

424 - 因依赖资源请求失败而无法完成

***

### Forbidden

> **Forbidden**: `403`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:51

403 - 服务器拒绝访问，无权限

***

### Found

> **Found**: `302`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:33

302 - 资源临时移动到新位置

***

### GatewayTimeout

> **GatewayTimeout**: `504`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:101

504 - 作为网关或代理时等待上游服务器响应超时

***

### Gone

> **Gone**: `410`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:65

410 - 资源已被永久删除，不会再出现

***

### InternalError

> **InternalError**: `500`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:91

500 - 服务器内部错误

***

### InvalidArgument

> **InvalidArgument**: `400`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:45

400 - 参数无效（同 BadRequest）

***

### Locked

> **Locked**: `423`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:77

423 - 资源被锁定

***

### MethodNotAllowed

> **MethodNotAllowed**: `405`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:55

405 - 请求方法不允许对该资源使用

***

### MovedPermanently

> **MovedPermanently**: `301`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:31

301 - 资源已永久移动到新位置

***

### NoContent

> **NoContent**: `204`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:27

204 - 请求成功，无返回内容

***

### NotAcceptable

> **NotAcceptable**: `406`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:57

406 - 服务器无法返回请求可接受的格式

***

### NotFound

> **NotFound**: `404`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:53

404 - 请求的资源不存在

***

### NotImplemented

> **NotImplemented**: `501`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:93

501 - 服务器不支持请求的功能/方法

***

### NotModified

> **NotModified**: `304`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:37

304 - 资源未修改，可使用缓存

***

### NotSupported

> **NotSupported**: `501`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:95

501 - 功能不支持，因尚未实现（NotImplemented 的业务语义别名）

***

### OfflineCacheMiss

> **OfflineCacheMiss**: `512`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:103

512 - 离线缓存未命中，资源不在离线缓存中

***

### OK

> **OK**: `200`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:21

200 - 请求成功

***

### PartialContent

> **PartialContent**: `206`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:29

206 - 服务器返回部分资源（用于断点续传）

***

### PayloadTooLarge

> **PayloadTooLarge**: `413`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:69

413 - 请求体过大

***

### PaymentRequired

> **PaymentRequired**: `402`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:49

402 - 预留用于未来使用（如支付）

***

### PermanentRedirect

> **PermanentRedirect**: `308`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:41

308 - 永久重定向，保持请求方法不变

***

### PreconditionFailed

> **PreconditionFailed**: `412`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:67

412 - 请求头中的前提条件不满足

***

### RequestHeaderFieldsTooLarge

> **RequestHeaderFieldsTooLarge**: `431`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:85

431 - 请求头过大

***

### RequestTimeout

> **RequestTimeout**: `408`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:59

408 - 请求超时

***

### SeeOther

> **SeeOther**: `303`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:35

303 - 应使用 GET 方法重定向到另一个资源

***

### ServiceUnavailable

> **ServiceUnavailable**: `503`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:99

503 - 服务器暂时不可用（维护或过载）

***

### SwitchingProtocols

> **SwitchingProtocols**: `101`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:19

101 - 服务器正在切换协议

***

### TemporaryRedirect

> **TemporaryRedirect**: `307`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:39

307 - 临时重定向，保持请求方法不变

***

### TooEarly

> **TooEarly**: `425`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:81

425 - 服务器不愿意冒险处理可能重复的请求

***

### TooManyRequests

> **TooManyRequests**: `429`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:83

429 - 请求频率超过限制

***

### Unauthorized

> **Unauthorized**: `401`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:47

401 - 需要身份认证或认证失败

***

### UnavailableForLegalReasons

> **UnavailableForLegalReasons**: `451`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:87

451 - 因法律原因资源不可用

***

### UnprocessableEntity

> **UnprocessableEntity**: `422`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:75

422 - 请求格式正确但语义错误，无法处理

***

### UnsupportedMediaType

> **UnsupportedMediaType**: `415`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:73

415 - 服务器不支持请求的媒体类型

***

### UriTooLong

> **UriTooLong**: `414`

Defined in: @isdk/ai-tools/packages/common-error/dist/index.d.ts:71

414 - 请求 URI 过长
