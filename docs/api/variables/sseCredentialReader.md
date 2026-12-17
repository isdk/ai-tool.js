[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / sseCredentialReader

# Variable: sseCredentialReader

> `const` **sseCredentialReader**: [`RpcCredentialReader`](../type-aliases/RpcCredentialReader.md)

Defined in: @isdk/ai-tools/packages/tool-event/dist/index.d.ts:264

One reader for both planes: `rpc-session-token` header → `session_token` query →
`authorization` bearer.

Install it on the RPC transport — `new HttpServerToolTransport({ identity,
credentialReader: sseCredentialReader })` — so the stream request and the `$sub` /
`$publish` calls that follow it resolve to the same identity. With tool-rpc's default
reader the stream's query credential is invisible to the policy, and every reconnect
mints a new session.

The `authorization` fallback keeps an externally issued bearer token working under the
same reader. The RFC 7235 parsing of that value is tool-rpc's own
(`parseBearerCredential`), not a copy: two readers that disagree about the same header
would mean the stream request and the RPC calls behind it resolving to different
identities.
