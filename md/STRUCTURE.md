# 项目结构

```
plugin/
├── bin/
│   └── devtools-workspace.js    # CLI 命令行工具入口
├── src/
│   └── index.js                 # 核心功能模块（API）
├── examples/
│   ├── node-example.js          # Node.js API 使用示例
│   └── vite-example/
│       └── vite.config.js       # Vite 插件使用示例
├── vite-plugin.js               # Vite 插件
├── package.json                 # npm 包配置
├── README.md                    # 主要文档
├── USAGE.md                     # 使用指南
├── CHANGELOG.md                 # 更新日志
├── LICENSE                      # MIT 许可证
└── .gitignore                   # Git 忽略文件

```

## 文件说明

### 核心文件

- **`src/index.js`**: 核心功能模块，提供编程 API
  - `createWorkspaceConfig()` - 创建配置文件
  - `checkWorkspaceConfig()` - 检查配置文件
  - `removeWorkspaceConfig()` - 删除配置文件

- **`bin/devtools-workspace.js`**: CLI 命令行工具
  - `init` - 创建配置文件
  - `check` - 检查配置文件
  - `remove` - 删除配置文件

- **`vite-plugin.js`**: Vite 插件，自动在开发服务器启动时创建配置

### 文档文件

- **`README.md`**: 主要文档，包含安装、使用方法和 API 参考
- **`USAGE.md`**: 详细使用指南和常见问题
- **`CHANGELOG.md`**: 版本更新日志

### 示例文件

- **`examples/node-example.js`**: Node.js API 使用示例
- **`examples/vite-example/vite.config.js`**: Vite 插件配置示例

## 发布到 npm

### 准备工作

1. 确保所有文件都在 `package.json` 的 `files` 字段中列出
2. 更新版本号：`npm version patch|minor|major`
3. 确保测试通过

### 发布步骤

```bash
# 1. 登录 npm
npm login

# 2. 检查包信息
npm pack --dry-run

# 3. 发布
npm publish

# 4. 验证发布
npm view devtools-workspace
```

### 包内容

发布到 npm 的包将包含：
- `src/` - 核心代码
- `bin/` - CLI 工具
- `vite-plugin.js` - Vite 插件
- `README.md` - 文档
- `LICENSE` - 许可证

## 开发

### 本地测试

```bash
# 安装依赖
npm install

# 测试 CLI
node bin/devtools-workspace.js init
node bin/devtools-workspace.js check

# 测试 API
node examples/node-example.js
```

### 链接到本地项目测试

```bash
# 在插件目录
npm link

# 在测试项目目录
npm link devtools-workspace
```
