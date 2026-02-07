const WebpackDevtoolsWorkspacePlugin = require('../../webpack-plugin.js');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: __dirname + '/dist'
  },
  plugins: [
    new WebpackDevtoolsWorkspacePlugin({
      // root: process.cwd(),  // 可选，默认当前目录
      // uuid: 'custom-uuid',  // 可选，默认自动生成
      // force: false           // 可选，是否强制覆盖
    })
  ],
  devServer: {
    port: 3000,
    open: true
  }
};
