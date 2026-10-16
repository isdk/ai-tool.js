import { defaultsDeep, get as getByPath, omit, set as setByPath } from "lodash-es"
import path from 'path'
import { ConfigFile, expandObjEnv} from ".";

export const DEFAULT_CONFIG_NAME = '.ai'

// the project level config file (looked up in the current working directory), `.ai.config` + `.yaml|.yml|.json`
// it's `.ai.config` rather than `.ai` so it can't be mistaken for an AI script file
// (AIScriptExtNames are `.ai.yaml`/`.ai.yml`, while this one's multi level extname is `.config.yaml`)
export const PROJECT_CONFIG_NAME = '.ai.config'
export const ProjectConfigExtnames = ['.yaml', '.yml', '.json']

// in @oclif/core
type Config = any
export function loadConfigFile(filename: string, searchPaths: string[] = ['.']) {
  if (path.isAbsolute(filename)) {return ConfigFile.loadSync(filename)}

  const configs = searchPaths.map(p => {
    return ConfigFile.loadSync(path.resolve(p, filename))
  }).filter(Boolean);
  return defaultsDeep({}, ...configs.reverse())
}

/**
 * Loads the project level config file (`.ai.config.yaml`/`.ai.config.yml`/`.ai.config.json`) from `dir`,
 * which defaults to the current working directory.
 *
 * Note: `ConfigFile.loadSync` can't append the extension to `.ai.config` (path.extname of that name
 * is `.config`), so the extensions are tried one by one here.
 */
export function loadProjectConfig(dir: string = process.cwd(), basename?: string) {
  for (const extname of ProjectConfigExtnames) {
    const config = ConfigFile.loadSync(path.resolve(dir, (basename || PROJECT_CONFIG_NAME) + extname))
    if (config) { return config }
  }
}

export function expandConfig(config: any, defaultConfig?: any) {
  const processEnv = { ...process.env, ...defaultConfig }
  if (!processEnv.HOME) {
    processEnv.HOME = process.env.USERPROFILE
  }

  return expandObjEnv(config, {
    processEnv,
    parsed: processEnv
  })
}

export function loadConfig(filename: string, config: Config) {
  let defaultConfig = ConfigFile.loadSync(path.resolve(config.configDir, filename))
  if (!defaultConfig) {
    defaultConfig = {
      configDirs: ['$XDG_BIN_HOME', config.configDir, '$HOME'],
      brainDir: path.join(config.dataDir, 'brain'),
      agentDirs: [path.join(config.dataDir, 'agent')],
      promptDirs: [path.join(config.dataDir, 'prompt')],
      chatsDir: path.join(config.dataDir, 'log', 'chats'),
      inputsDir: path.join(config.dataDir, 'log', 'inputs'),
    }
  }
  const XDGConfigs = getXDGConfigs(config)
  for (const [key, value] of Object.entries(XDGConfigs)) {
    defaultConfig[key] = value
  }

  expandConfig(defaultConfig, defaultConfig)
  const searchPaths = defaultConfig.configDirs
  if (defaultConfig.AI_CONFIG_BASENAME) {
    filename = defaultConfig.AI_CONFIG_BASENAME
  }
  let result = expandConfig(loadConfigFile(filename, searchPaths), defaultConfig)
  // the project config of the current directory overrides the global config files
  const projectConfig = loadProjectConfig(process.cwd(), defaultConfig.AI_PROJECT_CONFIG_BASENAME)
  if (projectConfig) {
    expandConfig(projectConfig, defaultConfig)
    result = defaultsDeep(projectConfig, result)
  }
  defaultsDeep(result, omit(defaultConfig, Object.keys(XDGConfigs)))
  expandPathInObject(result)
  return result
}

export function loadAIConfig(config: Config) {
  return loadConfig(DEFAULT_CONFIG_NAME, config)
}

export function getXDGConfigs(config: Config) {
  const result = {
    XDG_CONFIG_HOME: config.configDir,
    XDG_DATA_HOME: config.dataDir,
    XDG_CACHE_HOME: config.cacheDir,
    XDG_BIN_HOME: path.dirname(config.options.root),
  }
  return result
}

export function expandPath(path: string, config?: any) {
  if (path.startsWith('~')) {
    path = '$HOME' + path.slice(1)
  }
  const result = expandConfig(path, config)
  return result
}

export function expandPaths(paths: string[], config?: any) {
  const result = paths.map(path => expandPath(path, config))
  return result
}

export function expandPathInObject(obj: any, pathKeys: string[] = ['configDirs', 'brainDir', 'agentDirs', 'promptDirs', 'chatsDir', 'inputsDir'], config?: any) {
  for (const key of pathKeys) {
    const value = getByPath(obj, key)
    if (!value) {continue}
    let newValue: string|string[]|undefined
    if (Array.isArray(value) && value.length) {
      newValue = expandPaths(value, config)
    } else if (typeof value === 'string') {
      newValue = expandPath(value, config)
    }
    if (newValue) {
      setByPath(obj, key, newValue)
    }
  }
}
