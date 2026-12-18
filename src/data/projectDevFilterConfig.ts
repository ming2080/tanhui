import type {
  DeclarationProjectStatus,
  DeclarationProjectType,
  MonitoringProjectStatus,
} from '../types';

/**
 * 项目开发页筛选词表：只规定规范顺序与状态文案，
 * 下拉里实际出现哪些选项、各自多少条，由当前记录推导（见 projectDevFilters）。
 * 新增记录带来新类型/地市/状态时会自动出现在下拉中，无需改这里；
 * 这里没有的新值会按首次出现顺序排在规范词表之后。
 */

/** 申报项目类型规范顺序（新建项目表单的类型下拉也共用此词表） */
export const DECLARATION_PROJECT_TYPES: DeclarationProjectType[] = [
  '毛竹林增汇',
  '森林经营碳汇',
  '造林碳汇',
  '湿地保护与恢复',
  '经济林碳汇',
  '草原改良碳汇',
];

/** 申报审核生命周期状态规范顺序与文案 */
export const DECLARATION_STATUS_ORDER: DeclarationProjectStatus[] = [
  'pending_review',
  'field_survey',
  'expert_review',
  'public_filing',
  'quota_issued',
  'need_revision',
];

export const DECLARATION_STATUS_LABELS: Record<DeclarationProjectStatus, string> = {
  pending_review: '待初审',
  field_survey: '样地实测中',
  expert_review: '专家评审中',
  public_filing: '公示备案中',
  quota_issued: '已签发配额',
  need_revision: '需补正',
};

/** 实施地市规范顺序（安徽省地市） */
export const PROJECT_CITY_ORDER: string[] = [
  '黄山市',
  '六安市',
  '安庆市',
  '池州市',
  '宣城市',
  '合肥市',
  '滁州市',
  '宿州市',
];

/** 监测审核状态规范顺序与文案 */
export const MONITORING_STATUS_ORDER: MonitoringProjectStatus[] = [
  'collecting',
  'verifying',
  'passed',
  'revision',
];

export const MONITORING_STATUS_LABELS: Record<MonitoringProjectStatus, string> = {
  collecting: '监测数据采集中',
  verifying: '第三方核查中',
  passed: '已通过监测核查',
  revision: '异常待复核',
};

/**
 * 监测/减排记录的项目类型词表：与申报类型是两套口径
 * （如「碳汇造林」对「造林碳汇」），下拉取值必须与记录原值一致才能筛中。
 */
export const RECORD_PROJECT_TYPE_ORDER: string[] = [
  '碳汇造林',
  '森林经营',
  '竹子造林',
  '竹林经营',
  '湿地保护与恢复',
  '经济林碳汇',
  '毛竹林增汇',
  '森林经营碳汇',
  '造林碳汇',
  '草原改良碳汇',
];

/** 减排核定状态文案规范顺序（筛选按 auditStatusText 匹配） */
export const REDUCTION_STATUS_TEXT_ORDER: string[] = [
  '待申请',
  '第三方核定',
  '公示',
  '国家发改委批准/备案',
  '通过',
  '不通过',
];
