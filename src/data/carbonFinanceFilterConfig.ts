/** 碳金融筛选下拉的规范顺序：仅决定已有选项的排列，选项本身由当前记录推导，未知取值排在后面 */
export const LOAN_TYPE_ORDER = ['质押贷', '信用贷', '抵押贷'];

export const LOAN_APPLICATION_REGION_ORDER = [
  '肥西县',
  '肥东县',
  '长丰县',
  '庐江县',
  '巢湖市',
  '蜀山区',
  '包河区',
  '庐阳区',
  '瑶海区',
  '高新区',
];

export const REPAYMENT_METHOD_ORDER = [
  '等额本金',
  '等额本息',
  '先息后本',
  '按期还本付息',
  '一次性还本付息',
];

export const LOAN_APPLICATION_STATUS_ORDER = [
  '待审核',
  '审核中',
  '审批通过',
  '待放款',
  '已放款',
  '已结清',
  '已驳回',
];

export const INSURANCE_TYPE_ORDER = ['碳汇保险', '林木保险', '政策性保险'];

export const INSURANCE_SERVICE_STATUS_ORDER = ['申请中', '生效中', '已过期'];
