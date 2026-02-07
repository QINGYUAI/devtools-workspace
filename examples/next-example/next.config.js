const withDevtoolsWorkspace = require('../../next-plugin.js');

module.exports = withDevtoolsWorkspace({
  // 你的 Next.js 配置
  reactStrictMode: true,
}, {
  // 插件选项
  // root: process.cwd(),  // 可选，默认当前目录
  // uuid: 'custom-uuid',  // 可选，默认自动生成
  // force: false           // 可选，是否强制覆盖
});
