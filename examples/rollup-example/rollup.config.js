import rollupPluginDevtoolsWorkspace from '../../rollup-plugin.js';

export default {
  input: 'src/index.js',
  output: {
    file: 'dist/bundle.js',
    format: 'iife'
  },
  plugins: [
    rollupPluginDevtoolsWorkspace({
      // root: process.cwd(),  // 可选，默认当前目录
      // uuid: 'custom-uuid',  // 可选，默认自动生成
      // force: false           // 可选，是否强制覆盖
    })
  ]
};
