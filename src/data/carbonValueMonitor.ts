import type {
  MonitorDensityBand,
  MonitorForestDetail,
  MonitorQuarter,
  MonitorRegion,
  MonitorYearSummary,
} from '../types';

/** 动态监测地图区域标注：名称与碳密度集中维护，林详情的碳密度取自成都市中心监测网格 */
export const MONITOR_REGIONS: MonitorRegion[] = [
  { id: 'aba', name: '阿坝藏族羌族自治州', carbonDensity: 138.5, positionClassName: 'top-[18%] left-[42%]', toneClassName: 'bg-emerald-900/40 border-emerald-500/40 text-emerald-300' },
  { id: 'ganzi', name: '甘孜藏族自治州', carbonDensity: 152.0, positionClassName: 'top-[24%] left-[28%]', toneClassName: 'bg-emerald-700/40 border-emerald-400/40 text-emerald-200' },
  { id: 'mianyang', name: '绵阳市', carbonDensity: 124.6, positionClassName: 'top-[35%] left-[38%]', toneClassName: 'bg-emerald-600/50 border-emerald-400/50 text-white' },
  { id: 'ruoergai', name: '阿坝州若尔盖湿地', carbonDensity: 145.2, positionClassName: 'top-[32%] left-[18%]', toneClassName: 'bg-emerald-800/40 border-emerald-500/40 text-emerald-300' },
  { id: 'chengdu-grid', name: '成都市中心监测网格', carbonDensity: 110.3, positionClassName: 'top-[52%] left-[45%]', toneClassName: 'bg-emerald-500/60 border-emerald-300/60 text-white shadow-lg cursor-pointer', opensForestDetail: true },
  { id: 'yaan', name: '雅安市', carbonDensity: 146.2, positionClassName: 'top-[68%] left-[25%]', toneClassName: 'bg-emerald-700/50 border-emerald-400/50 text-white' },
  { id: 'liangshan', name: '凉山彝族自治州', carbonDensity: 165.1, positionClassName: 'top-[75%] left-[65%]', toneClassName: 'bg-emerald-600/40 border-emerald-400/40 text-white' },
];

/** 动态监测林详情：碳密度不重复写死，渲染时按 regionId 从区域标注取 */
export const MONITOR_FOREST_DETAIL: MonitorForestDetail = {
  regionId: 'chengdu-grid',
  carbonStock: 451,
  changePercent: 3.2,
  mainPoolLabel: '地上生物量',
  mainPoolPercent: 64,
};

/** 碳储量密度图例分档：由高到低排列，区间与色块同源维护 */
export const MONITOR_DENSITY_BANDS: MonitorDensityBand[] = [
  { label: '> 150', minDensity: 150, maxDensity: null, swatchClassName: 'bg-emerald-950 border-emerald-800' },
  { label: '120 ~ 150', minDensity: 120, maxDensity: 150, swatchClassName: 'bg-emerald-900 border-emerald-700' },
  { label: '100 ~ 120', minDensity: 100, maxDensity: 120, swatchClassName: 'bg-emerald-700 border-emerald-600' },
  { label: '80 ~ 100', minDensity: 80, maxDensity: 100, swatchClassName: 'bg-emerald-600 border-emerald-500' },
  { label: '60 ~ 80', minDensity: 60, maxDensity: 80, swatchClassName: 'bg-emerald-500 border-emerald-400' },
  { label: '40 ~ 60', minDensity: 40, maxDensity: 60, swatchClassName: 'bg-teal-500 border-teal-400' },
  { label: '20 ~ 40', minDensity: 20, maxDensity: 40, swatchClassName: 'bg-lime-600 border-lime-500' },
  { label: '< 20', minDensity: 0, maxDensity: 20, swatchClassName: 'bg-amber-600 border-amber-500' },
];

/** 各年季度碳储量增长监测：年份下拉由此表推导，切换年份季度量、条形与汇总同步联动 */
export const MONITOR_QUARTERS_BY_YEAR: Record<string, MonitorQuarter[]> = {
  '2026': [
    { quarter: '第一季度', volume: 12450, colorClassName: 'bg-emerald-500' },
    { quarter: '第二季度', volume: 14800, colorClassName: 'bg-teal-400' },
    { quarter: '第三季度', volume: 16300, colorClassName: 'bg-emerald-400' },
    { quarter: '第四季度', volume: 18200, colorClassName: 'bg-teal-300', isForecast: true },
  ],
  '2025': [
    { quarter: '第一季度', volume: 10800, colorClassName: 'bg-emerald-500' },
    { quarter: '第二季度', volume: 12950, colorClassName: 'bg-teal-400' },
    { quarter: '第三季度', volume: 14100, colorClassName: 'bg-emerald-400' },
    { quarter: '第四季度', volume: 15600, colorClassName: 'bg-teal-300' },
  ],
  '2024': [
    { quarter: '第一季度', volume: 9650, colorClassName: 'bg-emerald-500' },
    { quarter: '第二季度', volume: 11200, colorClassName: 'bg-teal-400' },
    { quarter: '第三季度', volume: 12480, colorClassName: 'bg-emerald-400' },
    { quarter: '第四季度', volume: 13900, colorClassName: 'bg-teal-300' },
  ],
};

/** 可选监测年份：由季度数据表年份倒序推导，新增年份自动出现在下拉中 */
export const MONITOR_YEARS: string[] = Object.keys(MONITOR_QUARTERS_BY_YEAR).sort((a, b) => Number(b) - Number(a));

/** 季度条形宽度：当季量占全年峰值的比例（峰值季占满 98%，与原展示口径一致） */
export function monitorQuarterBarPercent(quarters: MonitorQuarter[], volume: number): number {
  const peak = Math.max(...quarters.map((item) => item.volume), 0);
  return peak > 0 ? Math.round((volume / peak) * 98) : 0;
}

/** 全年季度汇总：合计、季均与末季较首季增幅均由季度清单推导 */
export function summarizeMonitorYear(quarters: MonitorQuarter[]): MonitorYearSummary {
  const totalVolume = quarters.reduce((sum, item) => sum + item.volume, 0);
  const first = quarters[0]?.volume ?? 0;
  const last = quarters[quarters.length - 1]?.volume ?? 0;
  return {
    totalVolume,
    averageVolume: quarters.length > 0 ? Math.round(totalVolume / quarters.length) : 0,
    lastVsFirstPercent: first > 0 ? Number((((last - first) / first) * 100).toFixed(1)) : 0,
  };
}

/** 图例每档的区域计数：按区域标注碳密度落入的区间推导，随标注增减自动更新 */
export function countRegionsInBand(regions: MonitorRegion[], band: MonitorDensityBand): number {
  return regions.filter(
    (region) =>
      region.carbonDensity >= band.minDensity &&
      (band.maxDensity === null || region.carbonDensity < band.maxDensity),
  ).length;
}

/** 密度最高区域：图例汇总行展示，随标注数据推导 */
export function densestMonitorRegion(regions: MonitorRegion[]): MonitorRegion | null {
  return regions.reduce<MonitorRegion | null>(
    (best, region) => (best === null || region.carbonDensity > best.carbonDensity ? region : best),
    null,
  );
}
