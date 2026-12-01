import { createEmptyReadableStream } from './create-empty-stream'

describe('createEmptyReadableStream', () => {
  test('is immediately closed and yields no chunks', async () => {
    const reader = createEmptyReadableStream().getReader()

    expect(await reader.read()).toEqual({ done: true, value: undefined })
  })

  test('can be piped without hanging', async () => {
    await expect(
      createEmptyReadableStream().pipeTo(new WritableStream()),
    ).resolves.toBeUndefined()
  })
})
