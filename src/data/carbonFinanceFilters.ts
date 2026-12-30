import type { CarbonFinanceFilterOption } from '../types';

/**
 * 碳金融筛选选项：由当前记录的取值推导并带条数。
 * 值取记录原值，与各列表既有的 includes / 精确匹配筛选一致；
 * 新增、批量导入或编辑出新取值后，下拉自动出现该选项。
 * preferredOrder 只决定已有选项的排列顺序，未知取值按首次出现顺序附后。
 */
export function buildCarbonFinanceFilterOptions(
  values: string[],
  preferredOrder: string[] = [],
): CarbonFinanceFilterOption[] {
  const counts = new Map<string, number>();
  for (const value of values) {
    const trimmed = value.trim();
    if (!trimmed) continue;
    counts.set(trimmed, (counts.get(trimmed) ?? 0) + 1);
  }
  const known = preferredOrder.filter((value) => counts.has(value));
  const unknown = [...counts.keys()].filter((value) => !preferredOrder.includes(value));
  return [...known, ...unknown].map((value) => ({
    value,
    label: value,
    count: counts.get(value) ?? 0,
  }));
}
