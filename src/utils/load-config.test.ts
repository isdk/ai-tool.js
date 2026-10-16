import { mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import path from 'path'

import {expandPath, loadProjectConfig, PROJECT_CONFIG_NAME} from './load-config'

describe('load-config', () => {
  it('should expandPath', () => {
    const s = expandPath('$A', {A: 12})
    expect(s).toBe('12')
  })

  it('should load the project config file (.ai.config.yaml) of a directory', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ai-config-'))
    try {
      writeFileSync(path.join(dir, PROJECT_CONFIG_NAME + '.yaml'), 'logLevel: debug\nagentDirs:\n  - ./dist\n')
      expect(loadProjectConfig(dir)).toEqual({logLevel: 'debug', agentDirs: ['./dist']})
    } finally {
      rmSync(dir, {recursive: true, force: true})
    }
  })

  it('should load .ai.config.json, and .yaml wins if both exist', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ai-config-'))
    try {
      writeFileSync(path.join(dir, PROJECT_CONFIG_NAME + '.json'), JSON.stringify({logLevel: 'warn', model: 'test-model'}))
      expect(loadProjectConfig(dir)).toEqual({logLevel: 'warn', model: 'test-model'})

      writeFileSync(path.join(dir, PROJECT_CONFIG_NAME + '.yaml'), 'logLevel: debug\n')
      expect(loadProjectConfig(dir)).toEqual({logLevel: 'debug'})
    } finally {
      rmSync(dir, {recursive: true, force: true})
    }
  })

  it('should return undefined if there is no project config file', () => {
    const dir = mkdtempSync(path.join(tmpdir(), 'ai-config-'))
    try {
      expect(loadProjectConfig(dir)).toBeUndefined()
    } finally {
      rmSync(dir, {recursive: true, force: true})
    }
  })
})
