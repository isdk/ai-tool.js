[**@isdk/ai-tool**](../README.md)

***

[@isdk/ai-tool](../globals.md) / SSE\_CONTROL\_EVENT\_PREFIX

# Variable: SSE\_CONTROL\_EVENT\_PREFIX

> `const` **SSE\_CONTROL\_EVENT\_PREFIX**: `"$"` = `"$"`

Defined in: @isdk/ai-tools/packages/tool-event/dist/browser-AWq-\_i3R.d.ts:52

Control-plane prefix used on the SSE stream, matching the `$sub`/`$unsub`/
`$publish` tool names of `EventServer`. Application event names rarely carry
it, which is what makes the frame unambiguous without a separate channel.
