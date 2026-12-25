import {
  NeutralAnalysisSummary,
  NeutralDistrictOption,
  NeutralEnterpriseFilter,
  NeutralEnterpriseRecord,
  NeutralPageResult,
} from '../types';

/** 区划下拉规范顺序：仅决定排序，是否出现与条数由当前记录推导（无记录的亳州市不再出现） */
export const NEUTRAL_DISTRICT_ORDER = [
  '合肥市', '芜湖市', '马鞍山市', '铜陵市', '淮南市', '淮北市', '滁州市', '安庆市',
  '黄山市', '阜阳市', '宿州市', '六安市', '亳州市', '池州市', '宣城市', '蚌埠市',
];

/** 每页条数选项：分页控件与切片共用同一词表 */
export const NEUTRAL_PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

/** 按区划、企业名称与中和进度区间过滤：进度上下限为空或非数字时不生效 */
export function filterNeutralEnterprises(
  records: NeutralEnterpriseRecord[],
  filter: NeutralEnterpriseFilter,
): NeutralEnterpriseRecord[] {
  const keyword = filter.search.trim().toLowerCase();
  const min = filter.progressMin !== '' && !isNaN(Number(filter.progressMin)) ? Number(filter.progressMin) : null;
  const max = filter.progressMax !== '' && !isNaN(Number(filter.progressMax)) ? Number(filter.progressMax) : null;
  return records.filter((item) => {
    if (filter.district !== 'all' && item.district !== filter.district) return false;
    if (keyword && !item.enterpriseName.toLowerCase().includes(keyword) && !item.shortName.toLowerCase().includes(keyword)) return false;
    if (min !== null && item.progress < min) return false;
    if (max !== null && item.progress > max) return false;
    return true;
  });
}

/** 区划选项与条数由全部记录推导：按规范顺序排列，规范外区划按首次出现顺序追加 */
export function buildNeutralDistrictOptions(records: NeutralEnterpriseRecord[]): NeutralDistrictOption[] {
  const counts = new Map<string, number>();
  records.forEach((item) => counts.set(item.district, (counts.get(item.district) ?? 0) + 1));
  const ordered = [
    ...NEUTRAL_DISTRICT_ORDER.filter((district) => counts.has(district)),
    ...[...counts.keys()].filter((district) => !NEUTRAL_DISTRICT_ORDER.includes(district)),
  ];
  return ordered.map((district) => ({ value: district, label: district, count: counts.get(district) ?? 0 }));
}

/** 汇总随筛选结果联动：累计中和率 = 中和量合计 / 排放量合计，空结果归零避免除零 */
export function calcNeutralSummary(records: NeutralEnterpriseRecord[]): NeutralAnalysisSummary {
  const totalEmission = records.reduce((sum, item) => sum + item.carbonEmission, 0);
  const totalNeutralized = records.reduce((sum, item) => sum + item.neutralizedAmount, 0);
  return {
    totalItems: records.length,
    totalEmission,
    totalNeutralized,
    neutralRate: totalEmission > 0 ? Math.round((totalNeutralized / totalEmission) * 1000) / 10 : 0,
  };
}

/** 真实切片分页：总条数与总页数由筛选结果推导，当前页夹取到有效范围，不再循环复用记录凑页 */
export function paginateNeutralEnterprises(
  records: NeutralEnterpriseRecord[],
  page: number,
  pageSize: number,
): NeutralPageResult<NeutralEnterpriseRecord> {
  const totalItems = records.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  return {
    totalItems,
    totalPages,
    currentPage,
    items: records.slice(startIndex, startIndex + pageSize).map((item, idx) => ({
      ...item,
      displayId: startIndex + idx + 1,
    })),
  };
}

/** 页码窗口由总页数与当前页推导：首尾页常驻，中间窗口随当前页滑动，跳号处以省略号占位 */
export function buildNeutralPageNumbers(currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  const windowStart = Math.min(Math.max(2, currentPage - 2), totalPages - 5);
  const middle = Array.from({ length: 5 }, (_, idx) => windowStart + idx);
  const pages: Array<number | 'ellipsis'> = [1];
  if (middle[0] > 2) pages.push('ellipsis');
  pages.push(...middle);
  if (middle[middle.length - 1] < totalPages - 1) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}
