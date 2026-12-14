import type { AsyncTaskId } from '@isdk/tool-func';
import { toDateTime, dateToText } from './to-datetime';

export const AITextGenerationFinishReasons = [
  'stop',           // model generated stop sequence
  'length',         // model generated maximum number of tokens
  'content_filter', // content filter violation stopped the model
  'tool_calls',     // model triggered tool calls
  'function_call',  //
  'abort',          // aborted by user or timeout for stream
  'error',          // model stopped because of an error
  'other', null,    // model stopped for other reasons
] as const
export type AITextGenerationFinishReason = typeof AITextGenerationFinishReasons[number]

/**
 * What a provider says one call cost.
 *
 * `promptTokens` is the size of the prompt that call sent, `completionTokens` the size of what the
 * model made. Both are counted by the tokenizer of the model that answered, which is why they are the
 * only token counts in this data worth measuring the next prompt from: a count made with another
 * tokenizer is an estimate, and an estimate has to say so.
 */
export interface UsageInfo {
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  /** metrics a provider names itself, e.g. the engine's own cumulative counters */
  [key: string]: any;
}

export interface AIResult<TValue = any, TOptions = any> {
  /**
   * The generated value.
   */
  content?: TValue;

  /**
   * The reason why the generation stopped.
   */
  finishReason?: AITextGenerationFinishReason;
  /**
   * What the call cost, in the tokens of the model that answered it. A provider that can measure a call
   * answers it here — never by writing it back into the options that asked for the call.
   */
  usage?: UsageInfo;
  /**
   * The size of the context window the model ran this call in, when the provider knows it: what the
   * prompt had to fit into, not what it cost. An OpenAI-shaped answer carries no window, so a
   * provider that learned one from its server names it here - llama.cpp's `GET /props`, the size
   * the local engine's sequence was built with.
   */
  contextSize?: number;
  options?: TOptions
  /**
   * for stream mode
   */
  stop?: boolean
  taskId?: AsyncTaskId; // for stream chunk
  [name: string]: any
}

// human: user role;  ai: assistant role ; generic means customize role
// 'function' is deprecated by OpenAI use 'tool' instead
export const AIMessageTypes = ['human', 'ai', 'generic', 'system', 'tool'] as const
export type AIMessageType = typeof AIMessageTypes[number]

// the tool calls in the message, eg, {role: 'assistant', tool_calls: [{type: "function", function: {name: "getCurrentLocation", arguments: "{}"}, id: "123"}}
// the result of the tool called: {role: 'tool', , tool_call_id: "", name: 'the tool name', content: JSON.stringify(tool_result)}}
// https://github.com/openai/openai-node/blob/master/README.md
export const AIChatRoles = ['user', 'assistant', 'system', 'tool'] as const
export type AIChatRole = (typeof AIChatRoles[number]) | (string & {})
export const StrangeHumanName = '陌生人'

export interface AIChatToolDefinition {
  name?: string;
  type: 'function',
  function: {
    name: string;
    description?: string;
    parameters?: any; // JSON Schema
  },
}

export type AIChatMessageParam =
  | AIChatMessageParamBase
  | AIChatSystemMessageParam
  | AIChatUserMessageParam
  | AIChatAssistantMessageParam
  | AIChatToolMessageParam

export interface AIChatMessageParamBase {
  role: AIChatRole
  /**
   * The identity of an interaction record, stamped by the runtime when the message enters the
   * interaction view: `<scriptId>-<nonce>-<seq>`, so a record says which script made it. Never derived
   * from the content, never ordered by time, and never used as a sort key.
   */
  mid?: string;
  /**
   * The record is folded away from the LLM projection. The archive keeps the row, so a folded record
   * stays readable back. Folded records are a prefix of the interaction view: see
   * `ai-tool-agent` `projectMessages`.
   */
  _omitted?: boolean;
  /**
   * Marks a summary row: the row the folded records were summarized into. A summary row carries its
   * own id here and never carries `_omitted`, unless it has been folded into a newer summary; a
   * folded record carries the id of the summary that covers it.
   */
  _summary?: string;
  /**
   * The time range a summary row covers — the records it folded, not the moment it was made (a
   * summary's `createdAt` is its birth, same clock as its `mid`). The journal can derive this from
   * its `omittedMids[]`, but `appendLog` is an optional capability: the archive row stays
   * self-describing on its own.
   */
  _summaryFrom?: string;
  _summaryTo?: string;
  /**
   * What the call that answered with this record cost, in the tokens of the model that made it:
   * `promptTokens` is the prompt that ended here, `completionTokens` what the model made of it. Stamped
   * by the runtime on the assistant record it pushes, so the size of a prompt stays auditable from the
   * history archive, and the next prompt is measured from here instead of counted again.
   */
  usage?: UsageInfo;
  toRole?: string|string[]|Record<string,  Partial<AIChatMessageParam>>
  replies?: Record<string, Partial<AIChatMessageParam>>
  private?: boolean
  tools?: AIChatToolDefinition[]
  thinking?: string
  [name: string]: any
}

export interface AIChatSystemMessageParam extends AIChatMessageParamBase{
  role: 'system';
  content: string;
  templateFormat?: string;
}

export interface AIChatUserMessageParam extends AIChatMessageParamBase {
  role: 'user';
  content: string | Array<AIChatContentPart>;
  // the message creation time
  createdAt?: Date|string;
  updatedAt?: Date|string;
  // point to the character card
  charId?: string;
  // the message sent from
  from?: 'speech' | string;
  templateFormat?: string;
}

export type AIChatContentPart =
  | AIChatContentPartBase
  | AIChatContentPartText
  | AIChatContentPartImage;

export interface AIChatContentPartBase {
  type: 'text' | 'image_url' | string;
  [name: string]: any;
}

export interface AIChatContentPartImage extends AIChatContentPartBase {
  type: 'image_url';
  image_url: {
    url: string;
  };
}

export interface AIChatContentPartText extends AIChatContentPartBase {
  type: 'text';
  text: string;
}

export interface AIChatAssistantMessageParam extends AIChatMessageParamBase {
  role: 'assistant';
  content?: string | null;
  tool_calls?: Array<AIChatMessageToolCall>;
  // the message creation time
  createdAt?: Date|string;
  updatedAt?: Date|string;
  templateFormat?: string;
}

export interface AIChatMessageToolCall {
  type: 'function';
  id?: string;
  function: {
    name: string;
    arguments?: string|any;
    description?: string;
  };
}

export interface AIChatToolMessageParam extends AIChatMessageParamBase {
  role: 'tool';
  content: string;
  tool_call_id?: string;
  templateFormat?: string;
}

export interface AIChatToolParam {
  type: string;
  [key: string]: any;
}

export interface AIChatToolFuncParam extends AIChatToolParam {
  type: 'function';
  function: AIChatToolFunc;
}

export interface AIChatToolFunc {
  name: string;
  description?: string;
  parameters?: any
  strict?: boolean;
}

export type AIChatToolChoiceParam = 'auto'| 'none' | 'required' | AIChatToolChoiceObject

export interface AIChatToolChoiceObject {
  type: string
  [key: string]: any
}

export interface AIChatToolChoiceFuncObject extends AIChatToolChoiceObject {
  type: 'function'
  function: AIChatToolTypeObject
}

export interface AIChatToolTypeObject {
  name: string
}

export function messagesToText(messages: AIChatMessageParamBase[]) {
  let result = ''
  for (const msg of messages) {
    if (msg.content) {
      result += msg.role.toLowerCase() + ':'
      let createdAt = msg.createdAt
      if (createdAt) {
        const dt = toDateTime(createdAt)
        if (dt) {result += ' ['+ dateToText(dt) + ']'}
      }
      result += ' ' + msg.content + '\n'
    }
  }
  return result
}

/**
 * Capabilities detected for a chat template (ChatML-like) with respect to
 * OpenAI-compatible function/tool calling in llama.cpp-style pipelines.
 *
 * Each flag describes what the template can (or must) do when rendering messages/tools,
 * so your caller can adapt message shaping, tool-calling strategy, and fallbacks.
 *
 * Detection is typically performed by rendering small “probe” conversations against
 * the template and inspecting the resulting text.
 *
 */
export type AIChatTemplateCaps = {
  /**
   * Whether the template requires OpenAI-style "typed content" parts instead of a plain string.
   *
   * @remarks
   * - true: A message like `{ content: "..." }` is ignored, while
   *   `{ content: [{ type: "text", text: "..." }] }` renders correctly.
   * - false: Both plain strings and typed parts render.
   *
   * @impact
   * - If true, wrap all string content as text parts before rendering:
   *   `{ content: [{ type: "text", text }] }`.
   *
   * @example
   * if (caps.requiresTypedContent && typeof msg.content === "string") {
   *   msg.content = [{ type: "text", text: msg.content }];
   * }
   */
  requiresTypedContent: boolean;

  /**
   * Whether the template actually includes role=system messages in the rendered prompt.
   *
   * @remarks
   * - true: You can pass `messages: [{ role: "system", ... }, ...]` and expect
   *   the system text to appear at the top of the prompt.
   * - false: The template ignores system; move your “system rules” into the first user/assistant turn or edit the template.
   *
   * @impact
   * - If false, critical behavior instructions should be injected via the template itself
   *   or merged into the first turn.
   */
  supportsSystemRole: boolean;

  /**
   * Whether the template consumes the top-level `tools` array (function catalog) and renders it into the prompt.
   *
   * @remarks
   * - true: The model sees a readable list of available functions (names, descriptions, schemas).
   * - false: The template doesn’t show the catalog; tool-calling can still work, but the model
   *   may be less aware of function options unless you add guidance text.
   *
   * @impact
   * - If false, consider adding a short “How to call tools” section or a generated example to the template.
   */
  supportsTools: boolean;

  /**
   * Whether the template properly renders an assistant message that contains `tool_calls` (OpenAI format).
   *
   * @remarks
   * - true: An assistant message with `tool_calls: [{ type: "function", function: { name, arguments }}, ...]`
   *   gets serialized in the template’s tool-call section.
   * - false: The template does not serialize tool calls correctly; switch template/handler,
   *   fall back to a Generic handler, or use the “pure JSON intent” two-turn strategy.
   *
   * @impact
   * - If false, do not rely on OpenAI `tool_calls` in a single assistant turn.
   */
  supportsToolCalls: boolean;

  /**
   * Whether the template expects `function.arguments` to be a JSON object (not a JSON-string literal).
   *
   * @remarks
   * - true: Pass arguments as an object: `{ arguments: { ... } }`. Supplying a stringified JSON may double-escape or break parsing.
   * - false: Both object and string are accepted (object is still recommended for stricter grammar alignment).
   *
   * @impact
   * - Honor this when constructing assistant messages that contain `tool_calls`.
   *
   * @example
   * const args = caps.requiresObjectArguments ? { city: "SF" } : JSON.stringify({ city: "SF" });
   */
  requiresObjectArguments: boolean;

  /**
   * Whether a single assistant message can contain multiple tool calls and be rendered correctly.
   *
   * @remarks
   * - true: The template can serialize an array of calls in one assistant turn.
   * - Note this only opens the possibility; the runtime must also allow it
   *   (e.g., request `parallel_tool_calls: true` and use a grammar with an array top rule),
   *   and the model must actually choose to emit multiple calls.
   * - false: Even if the API flag is set, only 0/1 call will practically work per turn.
   *
   * @impact
   * - Enable/disable “same-turn multi-call” orchestration accordingly.
   */
  supportsParallelToolCalls: boolean;

  /**
   * Whether the template renders role=tool messages (tool/function execution results) back into the prompt context.
   *
   * @remarks
   * - true: The model can see tool outputs (often near the next assistant generation).
   * - false: Tool results aren’t visible; inject them as user/system text instead, or update the template to render tool messages.
   *
   * @impact
   * - Critical for the standard call→execute→return→answer loop to converge.
   */
  supportsToolResponses: boolean;

  /**
   * Whether the template surfaces `tool_call_id` when rendering role=tool results, enabling strict mapping back to the call.
   *
   * @remarks
   * - true: Each tool output can be visibly tied to its originating call (important for multi-call turns).
   * - false: The mapping is implicit; include the call id in the text or restrict to single calls per turn.
   *
   * @impact
   * - Strongly recommended when parallel/multiple tool calls are possible.
   */
  supportsToolCallId: boolean;

  /**
   * Whether the template forbids `assistant.content` being `null` (requires an empty string instead).
   *
   * @remarks
   * - true: Use `content: ""` as a placeholder when the assistant turn only carries `tool_calls`.
   * - false: `null` or `""` both work.
   *
   * @impact
   * - Prevents template branches from swallowing messages when content is `null`.
   */
  requiresNonNullContent: boolean;

  /**
   * A generated “how to call a tool” example snippet, inferred only when the template doesn’t render the tools catalog.
   *
   * @remarks
   * - Present when {@link ChatTemplateCaps.supportsTools} is false and the probe could
   *   derive a stable example by diffing “prefix only” vs “prefix + a fake tool call”.
   * - Useful to inject into the template/system text to teach the expected call format.
   *
   * @example
   * if (!caps.supportsTools && caps.toolCallExample) {
   *   system += "\n\nTool call example:\n" + caps.toolCallExample;
   * }
   */
  toolCallExample?: string;
};
