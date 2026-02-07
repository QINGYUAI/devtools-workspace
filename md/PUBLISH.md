# 发布指南

## 📊 发布前检查清单

- [x] ✅ package.json 配置完整
- [x] ✅ README.md 文档完整
- [x] ✅ LICENSE 文件存在
- [x] ✅ 所有插件文件已创建
- [x] ✅ .npmignore 配置正确
- [x] ✅ 包内容验证通过（npm pack --dry-run）

## 🚀 发布步骤

### 1. 创建 Granular Access Token

由于 npm 已撤销经典令牌，必须使用 **Granular Access Token**：

1. **访问令牌页面**：
   ```
   https://www.npmjs.com/settings/qingyuai/tokens
   ```

2. **点击 "Generate New Token"**

3. **选择 "Granular Access Token"**

4. **配置令牌**：
   - **Token Name**: `devtools-workspace-publish`
   - **Expiration**: 90 天（或根据需要）
   - **Package Access**: 
     - 选择 **"Specific packages"**
     - 输入：`devtools-workspace`
   - **Permissions**: 
     - ✅ **Read and Publish**（必须勾选）
   - ⚠️ **重要**：勾选 **"Bypass 2FA"** 或 **"Allow publishing without 2FA"**
     - 这个选项允许在没有 2FA 的情况下发布包

5. **点击 "Generate Token"**

6. **立即复制生成的令牌**（格式类似：`npm_xxxxxxxxxxxxxxxxxxxxx`）
   ⚠️ **重要**：令牌只显示一次，请立即保存！

### 2. 使用令牌登录

#### 方法 A: 配置令牌（推荐）

```bash
npm config set //registry.npmjs.org/:_authToken [你的令牌]
npm whoami  # 验证登录
```

#### 方法 B: 使用 npm login

```bash
npm login --auth-type=legacy
```

然后输入：
- **Username**: `qingyuai`
- **Password**: `[你的 Granular Access Token]` ⚠️ 注意：这里输入的是令牌，不是密码！
- **Email**: `[你的 npm 邮箱]`

### 3. 验证登录

```bash
npm whoami
```

应该显示：`qingyuai`

### 4. 发布包

```bash
cd D:\MyWeb\automatic-workspace-folders-hello-world-main\plugin

# 如果使用原始包名
npm publish

# 如果使用作用域包名
npm publish --access public
```

### 5. 验证发布

发布成功后：

```bash
npm view devtools-workspace
```

或访问：
https://www.npmjs.com/package/devtools-workspace

## 🔍 常见问题

### Q: 为什么需要 Granular Access Token？

A: npm 已撤销经典令牌（Classic tokens），现在必须使用 Granular Access Token。

### Q: 为什么需要 Bypass 2FA？

A: 如果账号启用了 2FA，发布包时需要令牌启用 "Bypass 2FA" 选项，否则会提示权限不足。

### Q: 令牌登录失败怎么办？

A: 检查：
1. 令牌类型是否为 "Granular Access Token"
2. Package Access 是否包含 `devtools-workspace`
3. Permissions 是否包含 "Read and Publish"
4. 是否启用了 "Bypass 2FA"

### Q: 包名被占用怎么办？

A: 使用作用域包名：
```json
{
  "name": "@qingyuai/devtools-workspace"
}
```
然后使用 `npm publish --access public` 发布。

## 📝 版本管理

### 更新版本号

```bash
# 补丁版本（1.0.0 -> 1.0.1）
npm version patch

# 次要版本（1.0.0 -> 1.1.0）
npm version minor

# 主要版本（1.0.0 -> 2.0.0）
npm version major
```

然后发布：

```bash
npm publish
```

## ✅ 发布后操作

### 1. 创建 Git 标签

```bash
git tag v1.0.0
git push origin v1.0.0
```

### 2. 更新 CHANGELOG.md

记录版本更新内容。

### 3. 测试安装

在另一个项目中测试安装：

```bash
npm install --save-dev devtools-workspace
npx devtools-workspace --help
```

## 🎯 完整命令序列

```bash
# 1. 创建 Granular Access Token（在浏览器中）
# 访问：https://www.npmjs.com/settings/qingyuai/tokens

# 2. 配置令牌
npm config set //registry.npmjs.org/:_authToken [你的令牌]

# 3. 验证登录
npm whoami

# 4. 发布
cd D:\MyWeb\automatic-workspace-folders-hello-world-main\plugin
npm publish

# 5. 验证发布
npm view devtools-workspace
```
