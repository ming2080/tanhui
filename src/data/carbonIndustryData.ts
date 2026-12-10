import { ChartAxisScale, CityPeakData, MonthlyEmission, PeakControlRankingItem, SectorGauge } from '../types';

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

// ======================= 各地达峰情况 / 重点行业指标 / 全年碳排放月度序列 =======================
// （原内联于 CarbonIndustryView.tsx，现下沉到数据层；数值与原内联一致）

/** 各地市预测达峰与实际排放（万吨） */
export const CITY_PEAK_DATA: CityPeakData[] = [
  { city: '合肥市', predicted: 3850, actual: 2980 },
  { city: '芜湖市', predicted: 6720, actual: 4320 },
  { city: '蚌埠市', predicted: 3380, actual: 3850 },
  { city: '淮南市', predicted: 2860, actual: 2620 },
  { city: '马鞍山', predicted: 5280, actual: 4850 },
  { city: '淮北市', predicted: 1650, actual: 2580 },
  { city: '铜陵市', predicted: 3920, actual: 3260 },
  { city: '安庆市', predicted: 3860, actual: 3340 },
  { city: '黄山市', predicted: 6720, actual: 5820 },
];

/** 碳达峰重点行业指标（万吨） */
export const SECTOR_GAUGES: SectorGauge[] = [
  { id: 'transport', name: '交通运输', value: 511, max: 650, color: '#00c88c', trackColor: '#0a231b', changeRate: '-3.8%', trend: 'down' },
  { id: 'building', name: '建筑行业', value: 129, max: 200, color: '#10b981', trackColor: '#0b261e', changeRate: '-1.5%', trend: 'down' },
  { id: 'finance', name: '金融行业', value: 153, max: 220, color: '#84cc16', trackColor: '#1d2a12', changeRate: '-0.8%', trend: 'down' },
  { id: 'mining', name: '矿产石油', value: 165, max: 250, color: '#818cf8', trackColor: '#181b3d', changeRate: '+2.1%', trend: 'up' },
  { id: 'catering', name: '餐饮服务', value: 142, max: 200, color: '#f97316', trackColor: '#301c10', changeRate: '-2.4%', trend: 'down' },
  { id: 'energy', name: '能源开发', value: 236, max: 320, color: '#06b6d4', trackColor: '#0b2733', changeRate: '+1.2%', trend: 'up' },
];

/** 全年 12 个月碳排放时间序列（2026-01 ~ 2026-12，其中 26-11 与 26-12 未到期数据为 0、无柱图） */
export const MONTHLY_EMISSIONS: MonthlyEmission[] = [
  { month: '2026-01', enterprise: 2320, industry: 4230, sector: 7410 },
  { month: '2026-02', enterprise: 2890, industry: 4560, sector: 7350 },
  { month: '2026-03', enterprise: 3420, industry: 4950, sector: 7280 },
  { month: '2026-04', enterprise: 3980, industry: 5320, sector: 7320 },
  { month: '2026-05', enterprise: 4250, industry: 5540, sector: 7460 },
  { month: '2026-06', enterprise: 4420, industry: 5680, sector: 7580 },
  { month: '2026-07', enterprise: 4720, industry: 5890, sector: 7650 },
  { month: '2026-08', enterprise: 4180, industry: 5620, sector: 7380 },
  { month: '2026-09', enterprise: 3820, industry: 5410, sector: 7050 },
  { month: '2026-10', enterprise: 3450, industry: 5260, sector: 6780 },
  { month: '2026-11', enterprise: 0, industry: 0, sector: 0, isPending: true },
  { month: '2026-12', enterprise: 0, industry: 0, sector: 0, isPending: true },
];

// ======================= 林业单位碳达峰顶部 KPI：分项数据与汇总推导 =======================

/** 各地市林业单位碳达峰项目数：项目总数与进行中数按地市分列（合计 230 项、进行中 210 项） */
export interface ForestryPeakProjectStat {
  city: string;
  total: number; // 该地市项目总数（项）
  inProgress: number; // 该地市进行中项目数（项）
}

export const FORESTRY_PEAK_PROJECTS_BY_CITY: ForestryPeakProjectStat[] = [
  { city: '合肥市', total: 32, inProgress: 30 },
  { city: '芜湖市', total: 30, inProgress: 28 },
  { city: '蚌埠市', total: 26, inProgress: 24 },
  { city: '淮南市', total: 24, inProgress: 22 },
  { city: '马鞍山市', total: 28, inProgress: 26 },
  { city: '淮北市', total: 20, inProgress: 18 },
  { city: '铜陵市', total: 24, inProgress: 22 },
  { city: '安庆市', total: 26, inProgress: 24 },
  { city: '黄山市', total: 20, inProgress: 16 },
];

/** 林业单位碳达峰值按固碳类型分列：达峰值与已中和量（万吨，合计达峰值 1860 万吨、中和 1236 万吨） */
export interface ForestryPeakValueStat {
  type: string;
  peakValue: number; // 该类型达峰值（万吨）
  neutralized: number; // 该类型已中和量（万吨）
}

export const FORESTRY_PEAK_VALUE_BY_TYPE: ForestryPeakValueStat[] = [
  { type: '造林固碳', peakValue: 520, neutralized: 360 },
  { type: '森林抚育', peakValue: 380, neutralized: 260 },
  { type: '竹林经营', peakValue: 290, neutralized: 190 },
  { type: '湿地保护', peakValue: 240, neutralized: 160 },
  { type: '退化林修复', peakValue: 230, neutralized: 140 },
  { type: '林业碳票', peakValue: 200, neutralized: 126 },
];

export interface ForestryPeakKpi {
  /** 林业单位碳达峰项目总数（项）：各地市项目数合计 */
  totalProjects: number;
  /** 进行中项目数（项）：各地市进行中数合计 */
  inProgressProjects: number;
  /** 在研转化率（%）：进行中占项目总数，保留一位小数 */
  conversionRate: number;
  /** 林业单位碳达峰值（万吨）：各固碳类型达峰值合计 */
  peakValue: number;
  /** 已中和量（万吨）：各固碳类型中和量合计 */
  neutralizedValue: number;
  /** 中和对冲率（%）：中和量占达峰值，保留一位小数 */
  offsetRate: number;
}

/** 顶部两张 KPI 卡由分项数据推导：项目数与在研转化率由各地市项目数合计，中和对冲率由各类型达峰值与中和量合计；空记录时各项归零，避免除零 */
export function calcForestryPeakKpi(
  projectsByCity: ForestryPeakProjectStat[],
  valueByType: ForestryPeakValueStat[],
): ForestryPeakKpi {
  const totalProjects = projectsByCity.reduce((sum, item) => sum + item.total, 0);
  const inProgressProjects = projectsByCity.reduce((sum, item) => sum + item.inProgress, 0);
  const peakValue = valueByType.reduce((sum, item) => sum + item.peakValue, 0);
  const neutralizedValue = valueByType.reduce((sum, item) => sum + item.neutralized, 0);
  return {
    totalProjects,
    inProgressProjects,
    conversionRate: totalProjects > 0
      ? Math.round((inProgressProjects / totalProjects) * 1000) / 10
      : 0,
    peakValue,
    neutralizedValue,
    offsetRate: peakValue > 0
      ? Math.round((neutralizedValue / peakValue) * 1000) / 10
      : 0,
  };
}
