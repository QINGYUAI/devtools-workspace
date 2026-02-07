/**
 * Rollup 插件：Chrome DevTools Automatic Workspace Folders
 * 
 * 在 Rollup 构建时自动创建配置文件
 */

const { createWorkspaceConfig } = require('./src/index');

/**
 * Rollup 插件工厂函数
 * @param {Object} options - 插件选项
 * @param {string} options.root - 项目根目录（默认：process.cwd()）
 * @param {string} options.uuid - 自定义 UUID（可选）
 * @param {boolean} options.force - 是否强制覆盖（默认：false）
 * @returns {Object} Rollup 插件对象
 */
function rollupPluginDevtoolsWorkspace(options = {}) {
  let configCreated = false;

  return {
    name: 'rollup-plugin-devtools-workspace',
    
    // 在构建开始时创建配置文件
    buildStart() {
      if (!configCreated) {
        const result = createWorkspaceConfig({
          root: options.root || process.cwd(),
          uuid: options.uuid,
          force: options.force || false
        });

        if (result.success) {
          this.info(`[rollup-plugin-devtools-workspace] ✓ 配置文件已创建: ${result.path}`);
        } else if (result.message === '配置文件已存在') {
          this.info(`[rollup-plugin-devtools-workspace] ℹ 配置文件已存在: ${result.path}`);
        } else {
          this.warn(`[rollup-plugin-devtools-workspace] ⚠ ${result.message}`);
        }

        configCreated = true;
      }
    }
  };
}

module.exports = rollupPluginDevtoolsWorkspace;
