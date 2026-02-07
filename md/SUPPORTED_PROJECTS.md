# 支持的项目类型

`devtools-workspace` 插件支持所有类型的项目，包括但不限于：

## 🚀 构建工具

### Vite
```javascript
// vite.config.js
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';
export default {
  plugins: [vitePluginDevtoolsWorkspace()]
}
```

### Webpack
```javascript
// webpack.config.js
const WebpackDevtoolsWorkspacePlugin = require('devtools-workspace/webpack-plugin');
module.exports = {
  plugins: [new WebpackDevtoolsWorkspacePlugin()]
}
```

### Rollup
```javascript
// rollup.config.js
import rollupPluginDevtoolsWorkspace from 'devtools-workspace/rollup-plugin';
export default {
  plugins: [rollupPluginDevtoolsWorkspace()]
}
```

### Parcel
使用 CLI 或 API：
```bash
npx devtools-workspace auto
```

## ⚛️ 框架

### Next.js
```javascript
// next.config.js
const withDevtoolsWorkspace = require('devtools-workspace/next-plugin');
module.exports = withDevtoolsWorkspace({});
```

### Create React App
```bash
# 在 package.json 中添加
{
  "scripts": {
    "postinstall": "devtools-workspace auto"
  }
}
```

### Vue CLI
```bash
# 使用 CLI
npx devtools-workspace auto
```

### Angular
```bash
# 使用 CLI
npx devtools-workspace auto
```

### Svelte / SvelteKit
```bash
# 使用 CLI
npx devtools-workspace auto
```

### Nuxt.js
```bash
# 使用 CLI
npx devtools-workspace auto
```

## 📦 静态服务器

### serve
```bash
# package.json
{
  "scripts": {
    "postinstall": "devtools-workspace auto",
    "start": "serve"
  }
}
```

### http-server
```bash
# package.json
{
  "scripts": {
    "postinstall": "devtools-workspace auto",
    "start": "http-server"
  }
}
```

## 🎯 通用项目

对于任何其他类型的项目，都可以使用：

### CLI 方式
```bash
npx devtools-workspace auto
```

### API 方式
```javascript
const { createWorkspaceConfig } = require('devtools-workspace');
createWorkspaceConfig({ root: './my-project' });
```

### npm scripts
```json
{
  "scripts": {
    "postinstall": "devtools-workspace auto"
  }
}
```

## 🔍 自动检测

插件会自动检测项目类型：

- ✅ 检测 `package.json` 中的依赖
- ✅ 检测配置文件（`vite.config.js`, `webpack.config.js` 等）
- ✅ 检测框架特征文件（`next.config.js`, `angular.json` 等）
- ✅ 支持所有 Node.js 项目

使用 `devtools-workspace auto` 命令可以自动检测并配置，无需手动指定项目类型。

## 📝 示例项目

查看 `examples/` 目录获取各种项目类型的完整示例：

- `vite-example/` - Vite 项目示例
- `webpack-example/` - Webpack 项目示例
- `rollup-example/` - Rollup 项目示例
- `next-example/` - Next.js 项目示例
- `node-example.js` - Node.js API 使用示例
