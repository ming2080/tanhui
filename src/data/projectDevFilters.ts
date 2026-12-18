import type { ProjectDevFilterOption } from '../types';

/**
 * 由当前记录的字段值推导筛选下拉选项：
 * 只保留实际出现的取值（零条的词表项不展示），按规范顺序排列，
 * 词表外的新值按首次出现顺序排在后面；每项带当前条数。
 * 记录增删后选项与计数自动跟随，不再写死。
 */
export function buildCountedFilterOptions(
  values: string[],
  preferredOrder: string[] = [],
  labels: Record<string, string> = {}
): ProjectDevFilterOption[] {
  const counts = new Map<string, number>();
  const firstSeenOrder: string[] = [];
  for (const value of values) {
    if (!value) continue;
    if (!counts.has(value)) firstSeenOrder.push(value);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  const orderedValues = [
    ...preferredOrder.filter((value) => counts.has(value)),
    ...firstSeenOrder.filter((value) => !preferredOrder.includes(value)),
  ];

  return orderedValues.map((value) => ({
    value,
    label: labels[value] ?? value,
    count: counts.get(value) ?? 0,
  }));
}
