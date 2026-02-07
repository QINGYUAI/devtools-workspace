/**
 * Webpack 插件：Chrome DevTools Automatic Workspace Folders
 * 
 * 在 Webpack 开发服务器启动时自动创建配置文件
 */

const { createWorkspaceConfig } = require('./src/index');

/**
 * Webpack 插件类
 */
class WebpackDevtoolsWorkspacePlugin {
  constructor(options = {}) {
    this.options = {
      root: options.root || process.cwd(),
      uuid: options.uuid,
      force: options.force || false,
      ...options
    };
    this.configCreated = false;
  }

  apply(compiler) {
    // 在编译开始前创建配置文件
    compiler.hooks.beforeRun.tap('WebpackDevtoolsWorkspacePlugin', () => {
      if (!this.configCreated) {
        this.createConfig();
      }
    });

    // 也监听 watch 模式
    compiler.hooks.watchRun.tap('WebpackDevtoolsWorkspacePlugin', () => {
      if (!this.configCreated) {
        this.createConfig();
      }
    });
  }

  createConfig() {
    const result = createWorkspaceConfig({
      root: this.options.root,
      uuid: this.options.uuid,
      force: this.options.force
    });

    if (result.success) {
      console.log('[webpack-devtools-workspace] ✓ 配置文件已创建:', result.path);
    } else if (result.message === '配置文件已存在') {
      console.log('[webpack-devtools-workspace] ℹ 配置文件已存在:', result.path);
    } else {
      console.warn('[webpack-devtools-workspace] ⚠', result.message);
    }

    this.configCreated = true;
  }
}

module.exports = WebpackDevtoolsWorkspacePlugin;
