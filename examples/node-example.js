/**
 * Node.js 使用示例
 * 
 * 演示如何使用 devtools-workspace 的编程 API
 */

const {
  createWorkspaceConfig,
  checkWorkspaceConfig,
  removeWorkspaceConfig
} = require('../src/index');

// 示例 1: 创建配置文件
console.log('=== 创建配置文件 ===');
const createResult = createWorkspaceConfig({
  root: process.cwd(),
  force: false
});

if (createResult.success) {
  console.log('✓', createResult.message);
  console.log('  路径:', createResult.path);
  console.log('  根目录:', createResult.config.workspace.root);
  console.log('  UUID:', createResult.config.workspace.uuid);
} else {
  console.log('✗', createResult.message);
  if (createResult.config) {
    console.log('  现有配置:', createResult.config);
  }
}

console.log('\n=== 检查配置文件 ===');
const checkResult = checkWorkspaceConfig();
if (checkResult.exists) {
  console.log('✓ 配置文件存在');
  console.log('  路径:', checkResult.path);
  console.log('  根目录:', checkResult.config.workspace.root);
  console.log('  UUID:', checkResult.config.workspace.uuid);
} else {
  console.log('✗ 配置文件不存在');
  console.log('  路径:', checkResult.path);
}

// 取消注释下面的代码来删除配置文件
// console.log('\n=== 删除配置文件 ===');
// const removeResult = removeWorkspaceConfig();
// if (removeResult.success) {
//   console.log('✓', removeResult.message);
//   console.log('  路径:', removeResult.path);
// } else {
//   console.log('✗', removeResult.message);
// }
