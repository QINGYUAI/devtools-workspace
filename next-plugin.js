/**
 * Next.js 插件：Chrome DevTools Automatic Workspace Folders
 * 
 * 在 Next.js 开发服务器启动时自动创建配置文件
 */

const { createWorkspaceConfig } = require('./src/index');

/**
 * Next.js 插件配置函数
 * @param {Object} nextConfig - Next.js 配置对象
 * @param {Object} options - 插件选项
 * @param {string} options.root - 项目根目录（默认：process.cwd()）
 * @param {string} options.uuid - 自定义 UUID（可选）
 * @param {boolean} options.force - 是否强制覆盖（默认：false）
 * @returns {Object} Next.js 配置对象
 */
function withDevtoolsWorkspace(nextConfig = {}, options = {}) {
  // 创建配置文件
  const result = createWorkspaceConfig({
    root: options.root || process.cwd(),
    uuid: options.uuid,
    force: options.force || false
  });

  if (result.success) {
    console.log('[next-devtools-workspace] ✓ 配置文件已创建:', result.path);
  } else if (result.message === '配置文件已存在') {
    console.log('[next-devtools-workspace] ℹ 配置文件已存在:', result.path);
  } else {
    console.warn('[next-devtools-workspace] ⚠', result.message);
  }

  return nextConfig;
}

module.exports = withDevtoolsWorkspace;
