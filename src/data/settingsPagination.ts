import { SettingsPageNumber, SettingsPaginationSummary } from '../types';

/** 系统设置四页签共用的每页条数选项 */
export const SETTINGS_PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

/**
 * 由当前筛选后的总条数、页码与每页条数推导分页汇总：
 * 总页数至少 1 页，当前页钳制在 [1, 总页数] 内，筛选或删除后页码自动回落。
 */
export function calcSettingsPagination(
  total: number,
  page: number,
  pageSize: number,
): SettingsPaginationSummary {
  const safePageSize = pageSize > 0 ? pageSize : SETTINGS_PAGE_SIZE_OPTIONS[0];
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (currentPage - 1) * safePageSize;
  return {
    total,
    pageSize: safePageSize,
    totalPages,
    currentPage,
    startIndex,
    endIndex: Math.min(startIndex + safePageSize, total),
  };
}

/** 按分页汇总截取当前页记录，返回本页条目与汇总（序号偏移取 summary.startIndex） */
export function paginateSettingsList<T>(
  list: T[],
  page: number,
  pageSize: number,
): { items: T[]; summary: SettingsPaginationSummary } {
  const summary = calcSettingsPagination(list.length, page, pageSize);
  return { items: list.slice(summary.startIndex, summary.endIndex), summary };
}

/** 页码按钮序列：不超过 7 页全部展示，更多时保留首尾页与当前页邻域，间隔以省略号占位 */
export function buildSettingsPageNumbers(
  currentPage: number,
  totalPages: number,
): SettingsPageNumber[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = new Set<number>([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
  const result: SettingsPageNumber[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push('ellipsis');
    result.push(p);
  });
  return result;
}
