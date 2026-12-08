import type { ChartAxisScale } from '../types';

/** 碳价趋势预测年份 (2026 ~ 2033 近期及未来趋势预测，对应 image_6a27124b.png) */
export const PRICE_TREND_YEARS = [2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

/** 碳价趋势预测数据点：保守 / 基准 / 乐观三条情景序列（元/tCO2e） */
export const PRICE_TREND_DATA = {
  conservative: [15, 22, 28, 45, 52, 58, 68, 80],
  baseline: [20, 32, 38, 50, 60, 68, 78, 90],
  optimistic: [28, 42, 52, 60, 70, 78, 88, 100],
};

/** 碳价趋势预测图 Y 轴：最大值与 6 档刻度（5 等分、降序）由三条预测序列的最大值计算得出，步长向上取整到 20（当前序列最大值 100 → 轴最大值 100，刻度 100/80/60/40/20/0） */
export function priceTrendAxisScale(): ChartAxisScale {
  const allValues = [
    ...PRICE_TREND_DATA.conservative,
    ...PRICE_TREND_DATA.baseline,
    ...PRICE_TREND_DATA.optimistic,
  ];
  const rawMax = Math.max(...allValues);
  const step = Math.max(20, Math.ceil(rawMax / 5 / 20) * 20);
  const max = step * 5;
  return { max, ticks: [max, step * 4, step * 3, step * 2, step, 0] };
}
