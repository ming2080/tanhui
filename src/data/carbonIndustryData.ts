import { ChartAxisScale, PeakControlRankingItem } from '../types';

// ======================= 碳达峰管控数据（各地市达峰进度排名，2026 最新核算） =======================
export const PEAK_CONTROL_RANKING: PeakControlRankingItem[] = [
  { rank: 1, city: '合肥市', progress: 93, tag: '省会先锋', targetLimit: 3200, actualControl: 2980, reductionRate: '-7.2%', expectedPeakYear: '2027年', status: '超前推进', updatedAt: '2026-11-11' },
  { rank: 2, city: '芜湖市', progress: 80, tag: '沿江制造', targetLimit: 4500, actualControl: 4320, reductionRate: '-5.4%', expectedPeakYear: '2028年', status: '超前推进', updatedAt: '2026-11-11' },
  { rank: 3, city: '淮北市', progress: 75, tag: '矿区转型', targetLimit: 2800, actualControl: 2580, reductionRate: '-6.1%', expectedPeakYear: '2028年', status: '达标在控', updatedAt: '2026-11-11' },
  { rank: 4, city: '滁州市', progress: 65, tag: '光伏产业', targetLimit: 3400, actualControl: 3150, reductionRate: '-4.6%', expectedPeakYear: '2028年', status: '达标在控', updatedAt: '2026-11-11' },
  { rank: 5, city: '安庆市', progress: 55, tag: '沿江生态', targetLimit: 3600, actualControl: 3340, reductionRate: '-3.8%', expectedPeakYear: '2029年', status: '达标在控', updatedAt: '2026-11-11' },
  { rank: 6, city: '马鞍山市', progress: 50, tag: '钢铁减碳', targetLimit: 5000, actualControl: 4850, reductionRate: '-3.2%', expectedPeakYear: '2029年', status: '重点监管', updatedAt: '2026-11-11' },
  { rank: 7, city: '淮南市', progress: 40, tag: '能源基地', targetLimit: 2900, actualControl: 2620, reductionRate: '-2.9%', expectedPeakYear: '2029年', status: '重点监管', updatedAt: '2026-11-11' },
  { rank: 8, city: '蚌埠市', progress: 35, tag: '新材料基', targetLimit: 4000, actualControl: 3850, reductionRate: '-2.1%', expectedPeakYear: '2030年前', status: '重点监管', updatedAt: '2026-11-11' },
  { rank: 9, city: '阜阳市', progress: 30, tag: '现代农业', targetLimit: 3100, actualControl: 2920, reductionRate: '-1.8%', expectedPeakYear: '2030年前', status: '重点监管', updatedAt: '2026-11-11' },
  { rank: 10, city: '宿州市', progress: 28, tag: '平原林网', targetLimit: 2600, actualControl: 2480, reductionRate: '-1.5%', expectedPeakYear: '2030年前', status: '重点监管', updatedAt: '2026-11-11' },
];

export interface PeakControlStats {
  /** 全省平均达峰进度：各地市进度简单均值，保留一位小数 */
  avgProgress: number;
  /** 达峰目标限额合计（万吨） */
  totalTargetLimit: number;
  /** 2026 实际管控量合计（万吨） */
  totalActualControl: number;
  /** 推进合规率：实际管控量占目标限额，保留一位小数 */
  complianceRate: number;
  /** 超前推进地市数 */
  aheadCount: number;
  /** 达标在控地市数 */
  onTrackCount: number;
  /** 重点监管地市数 */
  watchCount: number;
}

/** 由各地市达峰排名记录实时汇总全省推进度与合规率：空记录时各项归零，避免除零 */
export function calcPeakControlStats(ranking: PeakControlRankingItem[]): PeakControlStats {
  if (ranking.length === 0) {
    return { avgProgress: 0, totalTargetLimit: 0, totalActualControl: 0, complianceRate: 0, aheadCount: 0, onTrackCount: 0, watchCount: 0 };
  }
  const totalTargetLimit = ranking.reduce((sum, item) => sum + item.targetLimit, 0);
  const totalActualControl = ranking.reduce((sum, item) => sum + item.actualControl, 0);
  const avgProgress = Math.round((ranking.reduce((sum, item) => sum + item.progress, 0) / ranking.length) * 10) / 10;
  const complianceRate = totalTargetLimit > 0
    ? Math.round((totalActualControl / totalTargetLimit) * 1000) / 10
    : 0;
  return {
    avgProgress,
    totalTargetLimit,
    totalActualControl,
    complianceRate,
    aheadCount: ranking.filter((item) => item.status === '超前推进').length,
    onTrackCount: ranking.filter((item) => item.status === '达标在控').length,
    watchCount: ranking.filter((item) => item.status === '重点监管').length,
  };
}

// 成效趋势图坐标轴：最大值与 7 档刻度由趋势序列计算得出（向上取整到整齐刻度，保留原 7 档结构）
function niceAxisStep(raw: number): number {
  if (raw <= 0) return 1;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / mag;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * mag;
}

/** 林业单位碳达峰成效趋势图 Y 轴：最大值与 7 档刻度由月度趋势值计算得出，空序列时归零 */
export function peakTrendAxisScale(values: number[]): ChartAxisScale {
  const rawMax = values.length === 0 ? 0 : Math.max(...values);
  const step = niceAxisStep(rawMax / 6);
  const max = step * 6;
  return { max, ticks: [0, step, step * 2, step * 3, step * 4, step * 5, max] };
}

/** 6 档坐标轴（5 等分、降序刻度）：最大值与刻度由当前序列计算得出，空序列时最大值归 5 */
export function axisScaleFiveTicks(values: number[]): ChartAxisScale {
  const rawMax = values.length === 0 ? 0 : Math.max(...values);
  const step = niceAxisStep(rawMax / 5);
  const max = step * 5;
  return { max, ticks: [max, step * 4, step * 3, step * 2, step, 0] };
}
