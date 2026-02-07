/**
 * Chrome DevTools Automatic Workspace Folders 插件
 * 
 * 自动创建 .well-known/appspecific/com.chrome.devtools.json 配置文件
 * 使 Chrome DevTools 能够自动连接到项目工作区
 */

const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

/**
 * 创建 DevTools 工作区配置文件
 * @param {Object} options - 配置选项
 * @param {string} options.root - 项目根目录路径（默认为当前工作目录）
 * @param {string} options.uuid - 自定义 UUID（可选，默认自动生成）
 * @param {boolean} options.force - 是否强制覆盖已存在的配置文件（默认：false）
 * @returns {Object} 返回创建的配置信息
 */
function createWorkspaceConfig(options = {}) {
  const {
    root = process.cwd(),
    uuid = uuidv4(),
    force = false
  } = options;

  // 确保路径是绝对路径
  const rootPath = path.isAbsolute(root) ? root : path.resolve(root);
  
  // 构建配置文件路径
  const jsonPath = path.join(rootPath, '.well-known', 'appspecific', 'com.chrome.devtools.json');
  
  // 检查文件是否已存在
  if (fs.existsSync(jsonPath) && !force) {
    const existingConfig = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    return {
      success: false,
      message: '配置文件已存在',
      path: jsonPath,
      config: existingConfig
    };
  }

  // 创建目录结构
  const dirPath = path.dirname(jsonPath);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  // 创建配置对象
  const config = {
    workspace: {
      root: rootPath,
      uuid: uuid
    }
  };

  // 写入配置文件
  fs.writeFileSync(jsonPath, JSON.stringify(config, null, 2), 'utf-8');

  return {
    success: true,
    message: '配置文件创建成功',
    path: jsonPath,
    config: config
  };
}

/**
 * 删除 DevTools 工作区配置文件
 * @param {string} root - 项目根目录路径（默认为当前工作目录）
 * @returns {Object} 返回删除结果
 */
function removeWorkspaceConfig(root = process.cwd()) {
  const rootPath = path.isAbsolute(root) ? root : path.resolve(root);
  const jsonPath = path.join(rootPath, '.well-known', 'appspecific', 'com.chrome.devtools.json');
  
  if (!fs.existsSync(jsonPath)) {
    return {
      success: false,
      message: '配置文件不存在',
      path: jsonPath
    };
  }

  fs.unlinkSync(jsonPath);
  
  // 如果目录为空，尝试删除目录
  const dirPath = path.dirname(jsonPath);
  try {
    if (fs.readdirSync(dirPath).length === 0) {
      fs.rmdirSync(dirPath);
      const parentDir = path.dirname(dirPath);
      if (fs.readdirSync(parentDir).length === 0) {
        fs.rmdirSync(parentDir);
      }
    }
  } catch (e) {
    // 忽略删除目录时的错误
  }

  return {
    success: true,
    message: '配置文件已删除',
    path: jsonPath
  };
}

/**
 * 检查配置文件是否存在
 * @param {string} root - 项目根目录路径（默认为当前工作目录）
 * @returns {Object} 返回检查结果
 */
function checkWorkspaceConfig(root = process.cwd()) {
  const rootPath = path.isAbsolute(root) ? root : path.resolve(root);
  const jsonPath = path.join(rootPath, '.well-known', 'appspecific', 'com.chrome.devtools.json');
  
  if (!fs.existsSync(jsonPath)) {
    return {
      exists: false,
      path: jsonPath
    };
  }

  const config = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  
  return {
    exists: true,
    path: jsonPath,
    config: config
  };
}

/**
 * 自动初始化 - 智能检测项目类型并创建配置
 * @param {Object} options - 配置选项
 * @param {string} options.root - 项目根目录（默认：当前工作目录）
 * @param {boolean} options.force - 是否强制覆盖（默认：false）
 * @returns {Object} 初始化结果
 */
function autoInit(options = {}) {
  const { detectProjectType } = require('./detect-project');
  const projectInfo = detectProjectType(options.root);
  
  const result = createWorkspaceConfig({
    root: projectInfo.root,
    uuid: options.uuid,
    force: options.force || false
  });

  return {
    ...result,
    projectInfo: projectInfo
  };
}

module.exports = {
  createWorkspaceConfig,
  removeWorkspaceConfig,
  checkWorkspaceConfig,
  autoInit
};
