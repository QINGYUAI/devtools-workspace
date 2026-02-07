# 使用指南

## 快速开始

### 1. 安装插件

```bash
npm install --save-dev devtools-workspace
```

### 2. 创建配置文件

#### 方式 A: 使用 CLI（推荐）

```bash
npx devtools-workspace init
```

#### 方式 B: 在 package.json 中添加脚本

```json
{
  "scripts": {
    "postinstall": "devtools-workspace init"
  }
}
```

#### 方式 C: 使用 Vite 插件

在 `vite.config.js` 中：

```javascript
import { defineConfig } from 'vite';
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';

export default defineConfig({
  plugins: [
    vitePluginDevtoolsWorkspace()
  ]
});
```

### 3. 启动开发服务器

```bash
npm start
# 或
npm run dev
```

### 4. 在 Chrome DevTools 中连接

1. 在 Chrome Canary 中打开 `http://localhost:3000`
2. 打开 DevTools (F12)
3. 在 Sources 面板中找到 Workspace 标签页
4. 点击项目旁边的 "Connect" 按钮
5. 在权限提示中点击 "Allow"

## 详细用法

### CLI 命令

#### `init` - 创建配置文件

```bash
# 基本用法
npx devtools-workspace init

# 指定项目根目录
npx devtools-workspace init --root ./my-project

# 强制覆盖已存在的配置
npx devtools-workspace init --force

# 指定自定义 UUID
npx devtools-workspace init --uuid "your-uuid-here"
```

#### `check` - 检查配置

```bash
# 检查当前目录
npx devtools-workspace check

# 检查指定目录
npx devtools-workspace check --root ./my-project
```

#### `remove` - 删除配置

```bash
# 删除当前目录的配置
npx devtools-workspace remove

# 删除指定目录的配置
npx devtools-workspace remove --root ./my-project
```

### 编程 API

```javascript
const {
  createWorkspaceConfig,
  checkWorkspaceConfig,
  removeWorkspaceConfig
} = require('devtools-workspace');

// 创建配置
const result = createWorkspaceConfig({
  root: './my-project',
  uuid: 'optional-uuid',
  force: false
});

// 检查配置
const check = checkWorkspaceConfig('./my-project');

// 删除配置
const remove = removeWorkspaceConfig('./my-project');
```

### Vite 插件配置

```javascript
import vitePluginDevtoolsWorkspace from 'devtools-workspace/vite-plugin';

export default {
  plugins: [
    vitePluginDevtoolsWorkspace({
      root: process.cwd(),    // 可选
      uuid: 'custom-uuid',   // 可选
      force: false           // 可选
    })
  ]
}
```

## 常见问题

### Q: 配置文件创建在哪里？

A: 配置文件创建在项目根目录的 `.well-known/appspecific/com.chrome.devtools.json`

### Q: 需要提交配置文件到 Git 吗？

A: 建议添加到 `.gitignore`，因为：
- 路径是绝对路径，不同开发者路径不同
- UUID 是随机生成的，每次创建可能不同

### Q: 支持哪些构建工具？

A: 
- ✅ Vite（通过插件）
- ✅ 任何 Node.js 项目（通过 CLI 或 API）
- ⏳ Webpack（计划中）
- ⏳ Rollup（计划中）

### Q: 为什么在 DevTools 中看不到项目？

A: 检查以下几点：
1. 确保使用 Chrome Canary M-135+
2. 确保访问的是 `localhost`（不是 127.0.0.1 或其他域名）
3. 确保功能标志已启用（M-136+ 默认启用）
4. 检查配置文件路径是否正确
5. 查看浏览器控制台是否有错误信息

## 故障排除

### 配置文件已存在

如果看到 "配置文件已存在" 的错误，使用 `--force` 参数：

```bash
npx devtools-workspace init --force
```

### 路径问题

确保使用绝对路径。插件会自动将相对路径转换为绝对路径：

```javascript
// 这些都可以
createWorkspaceConfig({ root: './project' });
createWorkspaceConfig({ root: '/absolute/path' });
createWorkspaceConfig({ root: process.cwd() });
```

### Chrome 功能标志

如果使用 M-135，需要在 `chrome://flags` 中启用：
- `devtools-project-settings`
- `devtools-automatic-workspace-folders`

或使用命令行：

```bash
google-chrome-canary --enable-features=DevToolsWellKnown,DevToolsAutomaticFileSystems
```
