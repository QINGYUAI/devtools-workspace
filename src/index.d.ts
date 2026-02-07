/**
 * Chrome DevTools Automatic Workspace Folders 类型定义
 */

/**
 * 创建配置选项
 */
export interface CreateWorkspaceConfigOptions {
  /** 项目根目录路径（默认为当前工作目录） */
  root?: string;
  /** 自定义 UUID（可选，默认自动生成） */
  uuid?: string;
  /** 是否强制覆盖已存在的配置文件（默认：false） */
  force?: boolean;
}

/**
 * 工作区配置对象
 */
export interface WorkspaceConfig {
  workspace: {
    /** 项目根目录的绝对路径 */
    root: string;
    /** UUID v4 格式的标识符 */
    uuid: string;
  };
}

/**
 * 创建配置结果
 */
export interface CreateWorkspaceConfigResult {
  /** 是否成功 */
  success: boolean;
  /** 结果消息 */
  message: string;
  /** 配置文件路径 */
  path: string;
  /** 配置对象（如果成功） */
  config?: WorkspaceConfig;
}

/**
 * 检查配置结果
 */
export interface CheckWorkspaceConfigResult {
  /** 配置文件是否存在 */
  exists: boolean;
  /** 配置文件路径 */
  path: string;
  /** 配置对象（如果存在） */
  config?: WorkspaceConfig;
}

/**
 * 删除配置结果
 */
export interface RemoveWorkspaceConfigResult {
  /** 是否成功 */
  success: boolean;
  /** 结果消息 */
  message: string;
  /** 配置文件路径 */
  path: string;
}

/**
 * 项目类型信息
 */
export interface ProjectInfo {
  /** 项目根目录 */
  root: string;
  /** 项目类型 */
  type: string;
  /** 构建工具 */
  buildTool: string | null;
  /** 框架 */
  framework: string | null;
  /** 是否有 package.json */
  hasPackageJson: boolean;
  /** 配置文件列表 */
  configFiles: string[];
}

/**
 * 自动初始化结果
 */
export interface AutoInitResult extends CreateWorkspaceConfigResult {
  /** 项目类型信息 */
  projectInfo?: ProjectInfo;
}

/**
 * 创建 DevTools 工作区配置文件
 * @param options - 配置选项
 * @returns 返回创建的配置信息
 */
export function createWorkspaceConfig(
  options?: CreateWorkspaceConfigOptions
): CreateWorkspaceConfigResult;

/**
 * 删除 DevTools 工作区配置文件
 * @param root - 项目根目录路径（默认为当前工作目录）
 * @returns 返回删除结果
 */
export function removeWorkspaceConfig(root?: string): RemoveWorkspaceConfigResult;

/**
 * 检查配置文件是否存在
 * @param root - 项目根目录路径（默认为当前工作目录）
 * @returns 返回检查结果
 */
export function checkWorkspaceConfig(root?: string): CheckWorkspaceConfigResult;

/**
 * 自动初始化 - 智能检测项目类型并创建配置
 * @param options - 配置选项
 * @returns 返回初始化结果
 */
export function autoInit(options?: CreateWorkspaceConfigOptions): AutoInitResult;
