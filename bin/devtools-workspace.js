#!/usr/bin/env node

/**
 * Chrome DevTools Automatic Workspace Folders CLI 工具
 * 
 * 用法:
 *   devtools-workspace init [options]  - 创建配置文件
 *   devtools-workspace remove           - 删除配置文件
 *   devtools-workspace check            - 检查配置文件
 */

const { createWorkspaceConfig, removeWorkspaceConfig, checkWorkspaceConfig, autoInit } = require('../src/index');
const path = require('path');

// 解析命令行参数
const args = process.argv.slice(2);
const command = args[0];

function printUsage() {
  console.log(`
Chrome DevTools Automatic Workspace Folders CLI

用法:
  devtools-workspace init [options]  - 创建配置文件（自动检测项目类型）
    --root <path>                    - 指定项目根目录（默认：当前目录）
    --uuid <uuid>                    - 指定 UUID（默认：自动生成）
    --force                          - 强制覆盖已存在的配置文件

  devtools-workspace auto            - 自动初始化（智能检测并配置）
    --root <path>                    - 指定项目根目录（默认：当前目录）
    --force                          - 强制覆盖已存在的配置文件

  devtools-workspace remove          - 删除配置文件
    --root <path>                    - 指定项目根目录（默认：当前目录）

  devtools-workspace check           - 检查配置文件是否存在
    --root <path>                    - 指定项目根目录（默认：当前目录）

示例:
  devtools-workspace init              # 创建配置文件
  devtools-workspace auto              # 自动检测项目类型并配置
  devtools-workspace init --root ./my-project
  devtools-workspace init --force
  devtools-workspace remove
  devtools-workspace check
`);
}

function parseArgs(args) {
  const options = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--root' && i + 1 < args.length) {
      options.root = args[++i];
    } else if (arg === '--uuid' && i + 1 < args.length) {
      options.uuid = args[++i];
    } else if (arg === '--force') {
      options.force = true;
    }
  }
  return options;
}

// 执行命令
switch (command) {
  case 'init':
  case 'auto': {
    const options = parseArgs(args.slice(1));
    const result = command === 'auto' ? autoInit(options) : createWorkspaceConfig(options);
    
    if (result.success) {
      console.log('✓', result.message);
      console.log('  路径:', result.path);
      console.log('  根目录:', result.config.workspace.root);
      console.log('  UUID:', result.config.workspace.uuid);
      
      // 如果是自动检测，显示项目信息
      if (command === 'auto' && result.projectInfo) {
        console.log('\n  项目信息:');
        console.log('    类型:', result.projectInfo.type);
        if (result.projectInfo.buildTool) {
          console.log('    构建工具:', result.projectInfo.buildTool);
        }
        if (result.projectInfo.framework) {
          console.log('    框架:', result.projectInfo.framework);
        }
      }
    } else {
      console.log('✗', result.message);
      console.log('  路径:', result.path);
      console.log('  提示: 使用 --force 参数可以强制覆盖');
      process.exit(1);
    }
    break;
  }

  case 'remove': {
    const options = parseArgs(args.slice(1));
    const result = removeWorkspaceConfig(options.root);
    
    if (result.success) {
      console.log('✓', result.message);
      console.log('  路径:', result.path);
    } else {
      console.log('✗', result.message);
      console.log('  路径:', result.path);
      process.exit(1);
    }
    break;
  }

  case 'check': {
    const options = parseArgs(args.slice(1));
    const result = checkWorkspaceConfig(options.root);
    
    if (result.exists) {
      console.log('✓ 配置文件存在');
      console.log('  路径:', result.path);
      console.log('  根目录:', result.config.workspace.root);
      console.log('  UUID:', result.config.workspace.uuid);
    } else {
      console.log('✗ 配置文件不存在');
      console.log('  路径:', result.path);
      console.log('  提示: 运行 "devtools-workspace init" 创建配置文件');
      process.exit(1);
    }
    break;
  }

  case 'help':
  case '--help':
  case '-h':
    printUsage();
    break;

  default:
    if (!command) {
      printUsage();
    } else {
      console.error(`错误: 未知命令 "${command}"`);
      printUsage();
      process.exit(1);
    }
}
