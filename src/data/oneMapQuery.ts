import type {
  OneMapFilterOption,
  OneMapQueryFilter,
  OneMapQuerySummary,
  SpatialFeature,
} from '../types';

/** 一张图空间要素清单（生态样地）：检索筛选、地图标记与汇总的同源数据 */
export const SPATIAL_FEATURES: SpatialFeature[] = [
  {
    id: 1,
    name: '观湖亭',
    level: '一级',
    type: '湿地生态景观样地',
    location: '合肥市 · 巢湖国家湿地公园',
    x: 61,
    y: 53,
    desc: '环巢湖森林生态防护林带与水生植被碳库观测点',
    areaMu: 12.8,
    ndvi: 0.88,
    annualCO2: 14200,
  },
  {
    id: 2,
    name: '芷岸花汀',
    level: '一级',
    type: '阔叶水源涵养林',
    location: '六安市 · 大别山北麓森林样地',
    x: 48,
    y: 58,
    desc: '淠河水源地高郁闭度落叶阔叶红松混交固碳区',
    areaMu: 24.5,
    ndvi: 0.91,
    annualCO2: 28600,
  },
  {
    id: 3,
    name: '湿地遗址',
    level: '一级',
    type: '泥炭沼泽与泛区样地',
    location: '蚌埠市 · 淮河水系生态廊道',
    x: 58,
    y: 33,
    desc: '淮河中游湿地生态蓄水碳汇与草本沼泽监测区',
    areaMu: 18.2,
    ndvi: 0.84,
    annualCO2: 19800,
  },
  {
    id: 4,
    name: '文化园',
    level: '一级',
    type: '近自然群落示范样地',
    location: '芜湖市 · 鸠兹生态林斑',
    x: 69,
    y: 61,
    desc: '沿江丘陵次生常绿落叶阔叶混交林生物量观测站',
    areaMu: 15.6,
    ndvi: 0.86,
    annualCO2: 17500,
  },
  {
    id: 5,
    name: '百鸟滩',
    level: '二级',
    type: '湿地候鸟栖息水禽林',
    location: '安庆市 · 菜子湖湿地自然保护区',
    x: 52,
    y: 71,
    desc: '长江下游浅水湖泊湿地植被与滩涂蓝碳通量塔',
    areaMu: 31.4,
    ndvi: 0.89,
    annualCO2: 34200,
  },
  {
    id: 6,
    name: '杨树林',
    level: '二级',
    type: '速生防护用材林',
    location: '宿州市 · 黄河故道防风固沙林',
    x: 56,
    y: 19,
    desc: '淮北平原农田防护林网与深根系速生杨高蓄积区',
    areaMu: 22.0,
    ndvi: 0.82,
    annualCO2: 23100,
  },
];

/** 保护等级规范顺序与展示文案：清单出现新等级时自动排在规范顺序之后 */
const LEVEL_ORDER = ['一级', '二级', '三级'];
const LEVEL_LABELS: Record<string, string> = {
  一级: '一级核心样地',
  二级: '二级扩展样地',
  三级: '三级培育样地',
};

/** 等级快筛选项：由当前要素的保护等级推导并带条数，无要素的等级不出现 */
export function buildLevelOptions(features: SpatialFeature[]): OneMapFilterOption[] {
  const counts = new Map<string, number>();
  for (const feature of features) counts.set(feature.level, (counts.get(feature.level) ?? 0) + 1);
  const known = LEVEL_ORDER.filter((level) => counts.has(level));
  const unknown = [...counts.keys()].filter((level) => !LEVEL_ORDER.includes(level));
  return [...known, ...unknown].map((level) => ({
    value: level,
    label: LEVEL_LABELS[level] ?? `${level}样地`,
    count: counts.get(level) ?? 0,
  }));
}

/** 样地类型筛选选项：由当前要素的类型推导并带条数，新增类型自动出现 */
export function buildTypeOptions(features: SpatialFeature[]): OneMapFilterOption[] {
  const counts = new Map<string, number>();
  for (const feature of features) counts.set(feature.type, (counts.get(feature.type) ?? 0) + 1);
  return [...counts.entries()].map(([type, count]) => ({ value: type, label: type, count }));
}

/** 图层要素检索：名称、描述、保护等级与样地类型四条件同时生效 */
export function filterSpatialFeatures(
  features: SpatialFeature[],
  filter: OneMapQueryFilter,
): SpatialFeature[] {
  return features.filter((feature) => {
    const matchesName = !filter.name || feature.name.includes(filter.name);
    const matchesDesc = !filter.desc || feature.desc.includes(filter.desc);
    const matchesLevel = filter.level === 'all' || feature.level === filter.level;
    const matchesType = filter.type === 'all' || feature.type === filter.type;
    return matchesName && matchesDesc && matchesLevel && matchesType;
  });
}

/** 检索结果汇总：合计规模、合计年吸收量与平均 NDVI 均由筛选结果推导 */
export function summarizeSpatialFeatures(features: SpatialFeature[]): OneMapQuerySummary {
  const totalAreaMu = features.reduce((sum, feature) => sum + feature.areaMu, 0);
  const totalAnnualCO2 = features.reduce((sum, feature) => sum + feature.annualCO2, 0);
  const avgNdvi = features.length
    ? features.reduce((sum, feature) => sum + feature.ndvi, 0) / features.length
    : 0;
  return {
    totalItems: features.length,
    totalAreaMu: Math.round(totalAreaMu * 10) / 10,
    totalAnnualCO2,
    avgNdvi: Math.round(avgNdvi * 100) / 100,
  };
}
