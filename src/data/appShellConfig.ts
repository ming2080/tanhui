import type { AppShellConfig, AppViewRoute } from '../types';

/**
 * 应用外壳配置：默认视图、登录布局、提示时长与顶栏文案集中维护，
 * App 只负责按配置渲染与切换，不再散落写死字符串。
 */
export const appShellConfig: AppShellConfig = {
  defaultView: 'settings',
  portalView: 'portal',
  defaultLoginLayout: 'split',
  toastDurationMs: 3500,
  headerTitle: '碳汇管理智能系统',
  headerSubtitle: '国家生态碳汇数字化云门户',
  toasts: {
    backToPortal: '已切换至系统功能导航中枢',
    logout: '您已安全退出碳汇管理智能系统',
    loginSuccess: '登录成功，已进入碳汇中枢大厅',
    termsAccepted: '您已同意平台服务协议与隐私安全承诺',
    passwordReset: '安全凭证重置成功！请使用新密码登录',
    toOneMap: '正在载入碳汇一张图遥感底座...',
    toProjectDev: '正在载入碳汇项目开发管理...',
    toValueCalc: '已切换至碳汇价值核算系统',
  },
};

/**
 * 门户模块路由表：模块编号、目标视图与载入提示同源维护。
 * 未命中路由的模块仍走模块详情弹窗，与原有行为一致。
 */
export const appViewRoutes: AppViewRoute[] = [
  { moduleId: 'one_map', view: 'onemap', toast: '正在载入碳汇一张图遥感底座...' },
  { moduleId: 'project_dev', view: 'project_dev', toast: '正在载入碳汇项目开发管理全流程平台...' },
  { moduleId: 'value_calc', view: 'value_calc', toast: '正在载入碳汇价值核算系统...' },
  { moduleId: 'trading', view: 'trading', toast: '正在载入林业碳汇产品交易系统...' },
  { moduleId: 'finance', view: 'finance', toast: '正在载入碳汇金融服务系统...' },
  { moduleId: 'assessment', view: 'assessment', toast: '正在载入碳汇评估系统...' },
  { moduleId: 'industry', view: 'industry', toast: '正在载入碳汇项目产业服务系统...' },
  { moduleId: 'settings', view: 'settings', toast: '正在载入碳汇系统设置与权限管理...' },
];

/** 按门户模块编号查路由，未命中返回 undefined（走详情弹窗） */
export function findAppViewRoute(moduleId: string): AppViewRoute | undefined {
  return appViewRoutes.find((route) => route.moduleId === moduleId);
}
