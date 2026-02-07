/**
 * Vite 插件：Chrome DevTools Automatic Workspace Folders
 * 
 * 在 Vite 开发服务器启动时自动创建配置文件
 */

const { createWorkspaceConfig } = require('./src/index');

/**
 * Vite 插件工厂函数
 * @param {Object} options - 插件选项
 * @param {string} options.root - 项目根目录（默认：process.cwd()）
 * @param {string} options.uuid - 自定义 UUID（可选）
 * @param {boolean} options.force - 是否强制覆盖（默认：false）
 * @returns {Object} Vite 插件对象
 */
function vitePluginDevtoolsWorkspace(options = {}) {
  let configCreated = false;

  return {
    name: 'vite-plugin-devtools-workspace',
    enforce: 'pre',
    
    // 在配置解析时创建配置文件
    configResolved() {
      if (!configCreated) {
        const result = createWorkspaceConfig({
          root: options.root,
          uuid: options.uuid,
          force: options.force || false
        });
        
        if (result.success) {
          console.log('[vite-plugin-devtools-workspace] ✓ 配置文件已创建:', result.path);
        } else if (result.message === '配置文件已存在') {
          console.log('[vite-plugin-devtools-workspace] ℹ 配置文件已存在:', result.path);
        } else {
          console.warn('[vite-plugin-devtools-workspace] ⚠', result.message);
        }
        
        configCreated = true;
      }
    }
  };
}

module.exports = vitePluginDevtoolsWorkspace;
module.exports.default = vitePluginDevtoolsWorkspace;
