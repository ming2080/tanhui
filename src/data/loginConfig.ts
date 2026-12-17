import { LoginConfig } from '../types';

/**
 * 登录页配置：登录卡与左侧展示区的文案、默认账号、兜底身份统一在此维护，
 * 组件只负责渲染；占位提示与一键重置文案由 defaultUsername 推导，
 * 修改默认账号后两处自动跟随，不再各处写死。
 */
export const LOGIN_CONFIG: LoginConfig = {
  channelBadge: '安全认证通道',
  title: '欢迎登录',
  subtitle: '请输入账号与密码登录碳汇管理智能系统',
  usernameLabel: '用户账号',
  passwordLabel: '登录密码',
  forgotPasswordLabel: '忘记密码？',
  rememberLabel: '记住登录账号',
  submitLabel: '登 录 系 统',
  submittingLabel: '正在验证登录...',
  securityNote: '等保三级安全认证 · 国密加密通道',
  defaultUsername: 'admin',
  defaultPassword: 'admin',
  fallbackRole: 'admin',
  fallbackRoleName: '超级管理员',
  fallbackDepartment: '国家碳汇管理智能运营中心',
  authDelayMs: 300,
  platformName: '国家碳汇大数据平台',
  onlineBadge: '通量基准线在线',
  engineBadge: 'MRV Remote Sensing Cloud Engine',
  systemTitle: '碳汇管理智能系统',
  systemDescription:
    '融合高分辨率多源遥感、样地实测通量反演与 MRV 核算方法学，构筑可溯源、高精度的国家级碳资产全生命周期数字底座。',
  showcaseFeatures: [
    { icon: 'activity', label: '通量动态反演', iconClass: 'text-emerald-400' },
    { icon: 'layers', label: '遥感一张图底图', iconClass: 'text-cyan-400' },
    { icon: 'cpu', label: '自动价值核算', iconClass: 'text-amber-400' },
  ],
};
