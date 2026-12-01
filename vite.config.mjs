import wasm from "vite-plugin-wasm"

import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    wasm(),
  ],
  test: {
    // 低到能让“死锁/永不 resolve”这类 bug 快速失败（而不是烧掉几十秒），
    // 慢用例（例如加载 HF tokenizer）在自己的 describe 上单独加 timeout。
    testTimeout: 10_000,
    globals: true,
    setupFiles: [
      "./setupVitest.mjs",
    ],
  },
})
