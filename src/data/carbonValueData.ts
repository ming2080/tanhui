import type { CarbonMarketSource, CarbonPriceType, ForestType, SinkCertStatus } from '../types';

/** 碳价值页各筛选维度的规范顺序：筛选下拉只展示当前记录中实际出现的值，并按此顺序排列 */
export const PRICE_TYPE_ORDER: CarbonPriceType[] = ['市场价', '指导价', '挂牌价', '协议价'];
export const MARKET_SOURCE_ORDER: CarbonMarketSource[] = [
  '全国碳市场',
  '北京绿交所',
  '广东碳汇市场',
  'CCER',
  '海峡股权交易中心',
  '四川碳交所',
  '重庆碳交所',
];
export const FOREST_TYPE_ORDER: ForestType[] = ['乔木林', '杉木林', '阔叶林', '针阔混交林'];
export const SINK_CERT_STATUS_ORDER: SinkCertStatus[] = ['待审定', '已核证', '已签发'];

/**
 * 由当前记录推导筛选下拉选项：取记录中实际出现的值去重后按规范顺序排列，
 * 规范顺序之外的未知值按出现先后追加；当前选中值即使已无对应记录也保留，避免下拉变空。
 */
export function deriveFilterOptions<T extends string>(
  values: T[],
  order: readonly T[],
  selected: string,
): T[] {
  const present = new Set<T>(values);
  const options = order.filter((value) => present.has(value));
  values.forEach((value) => {
    if (!options.includes(value)) options.push(value);
  });
  if (selected !== 'all' && !options.includes(selected as T)) {
    options.push(selected as T);
  }
  return options;
}
