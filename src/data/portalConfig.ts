import type { PortalConfig } from '../types';

/**
 * 门户页配置：标题、顶栏/页脚文案、时钟与弧形布局参数统一在此维护，
 * 组件只负责渲染；页脚版权标题由 title 推导，改名后两处自动跟随，
 * 子系统数与状态拆分仍由模块清单汇总（getPortalSummary）实时计算。
 */
export const PORTAL_CONFIG: PortalConfig = {
  title: '碳汇管理智能系统',
  gridStatusText: '双碳大数据网格已联通',
  welcomePrefix: '欢迎您，',
  fallbackUsername: 'admin',
  logoutLabel: '退出',
  logoutTitle: '退出系统',
  moduleTooltip: '点击进入系统工作台',
  centerCubeLabel: '碳汇中枢',
  copyrightOwner: '国家林业与草原生态数据中心',
  algorithmStandard: '算法标准: IPCC 2006 / CCER 2.0',
  clockFallback: '2026-10-15 14:47:41',
  clockIntervalMs: 1000,
  arcStepPx: 16,
  statusLabels: {
    prefix: '系统状态',
    moduleUnit: '个子系统',
    normal: '正常',
    active: '活跃',
    syncing: '同步中',
    featureUnit: '项功能',
    categoryUnit: '个分类',
  },
};

/** 门户时钟文案：统一 YYYY-MM-DD HH:mm:ss 格式，顶栏每秒刷新共用同一推导 */
export const formatPortalClock = (date: Date): string => {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

/**
 * 子系统弧形布局纵向偏移：中心位置与最大距离由当前模块数推导，
 * 每档步长取配置 arcStepPx，增减子系统时自动适配、不再写死。
 */
export const getPortalArcOffset = (index: number, moduleCount: number): number => {
  const center = (moduleCount - 1) / 2;
  const maxDist = Math.max(center, 0.5);
  const distFromCenter = Math.abs(index - center);
  return (maxDist - distFromCenter) * PORTAL_CONFIG.arcStepPx;
};
