import { CarbonPriceRecord, CarbonProject, CarbonProjectCategory, CarbonProjectStatus, DemoAccount, EcosystemCarbonStockLayer, HourlyFluxPoint, HourlyFluxSummary, ProjectCategoryOption, ProjectListSummary, ProjectSortKey, ProjectSortOption, ProjectStatusMeta, ProjectStatusOption, QualityDimensions, RealtimeTelemetry, UserRoleInfo } from '../types';

/** 24 小时涡度通量（NEE）逐小时通量：日间 6–18 时光合吸收为负、夜间呼吸释放为正，与总览看板曲线原公式一致 */
export function calcHourlyFlux(hour: number): number {
  if (hour >= 6 && hour <= 18) {
    const peak = Math.sin(((hour - 6) / 12) * Math.PI);
    return -6.8 * peak - 1.2 + Math.sin(hour) * 0.4;
  }
  return 1.8 + Math.cos(hour) * 0.5;
}

/** 项目清单筛选汇总：项目数、合计面积、合计年固碳量与平均 NDVI 均由当前筛选后的项目列表计算（空列表时各项为 0） */
export function summarizeProjects(projects: CarbonProject[]): ProjectListSummary {
  const totalAreaHectares = projects.reduce((sum, p) => sum + p.areaHectares, 0);
  const totalAnnualSequestration = projects.reduce((sum, p) => sum + p.annualCO2Sequestration, 0);
  const avgNdvi =
    projects.length > 0
      ? Number(
          (projects.reduce((sum, p) => sum + p.ndvIndex, 0) / projects.length).toFixed(3),
        )
      : 0;
  const statusCounts: Record<CarbonProjectStatus, number> = { active: 0, verifying: 0, trading: 0 };
  projects.forEach((p) => { statusCounts[p.status] += 1; });
  return {
    projectCount: projects.length,
    totalAreaHectares,
    totalAnnualSequestration,
    avgNdvi,
    statusCounts,
  };
}

// 项目生态类型规范顺序：筛选按钮按此排列，未在清单中出现的类型不展示、新增类型自动出现
export const PROJECT_CATEGORY_ORDER: CarbonProjectCategory[] = ['林业碳汇', '海洋蓝碳', '湿地草地', '退耕还林'];

/** 项目分类筛选选项：全部项目置首，其余按规范顺序只列当前清单中实际存在的类型，条数由清单推导 */
export function buildProjectCategoryOptions(projects: CarbonProject[]): ProjectCategoryOption[] {
  return [
    { value: 'all', label: '全部项目', count: projects.length },
    ...PROJECT_CATEGORY_ORDER.filter((category) =>
      projects.some((project) => project.category === category),
    ).map((category) => ({
      value: category,
      label: category,
      count: projects.filter((project) => project.category === category).length,
    })),
  ];
}

/** 项目资产状态展示元数据：状态文案与配色集中维护，清单行直接按状态取用 */
export const PROJECT_STATUS_META: Record<CarbonProjectStatus, ProjectStatusMeta> = {
  trading: { label: '挂牌交易中', className: 'text-emerald-400 font-medium' },
  verifying: { label: '第三方核证中', className: 'text-amber-400 font-medium' },
  active: { label: '遥感在轨监测', className: 'text-teal-300 font-medium' },
};

/** 项目资产状态规范顺序：状态筛选按钮按此排列，未在清单中出现的状态不展示 */
export const PROJECT_STATUS_ORDER: CarbonProjectStatus[] = ['trading', 'verifying', 'active'];

/** 项目状态筛选选项：全部状态置首，其余按规范顺序只列清单中实际存在的状态，条数由清单推导 */
export function buildProjectStatusOptions(projects: CarbonProject[]): ProjectStatusOption[] {
  return [
    { value: 'all', label: '全部状态', count: projects.length },
    ...PROJECT_STATUS_ORDER.filter((status) => projects.some((p) => p.status === status)).map((status) => ({
      value: status,
      label: PROJECT_STATUS_META[status].label,
      count: projects.filter((p) => p.status === status).length,
    })),
  ];
}

/** 项目清单排序选项 */
export const PROJECT_SORT_OPTIONS: ProjectSortOption[] = [
  { value: 'default', label: '默认顺序' },
  { value: 'area', label: '面积从高到低' },
  { value: 'sequestration', label: '年固碳从高到低' },
  { value: 'ndvi', label: 'NDVI 从高到低' },
];

/** 按所选方式排序项目清单（不改原数组，默认顺序原样返回副本） */
export function sortProjects(projects: CarbonProject[], sortKey: ProjectSortKey): CarbonProject[] {
  const sorted = [...projects];
  if (sortKey === 'area') sorted.sort((a, b) => b.areaHectares - a.areaHectares);
  else if (sortKey === 'sequestration') sorted.sort((a, b) => b.annualCO2Sequestration - a.annualCO2Sequestration);
  else if (sortKey === 'ndvi') sorted.sort((a, b) => b.ndvIndex - a.ndvIndex);
  return sorted;
}

/** 在管样地覆盖说明：样地简称取各项目所在地分隔符后一段并去重，随项目清单增减自动更新 */
export function buildProjectCoverageLabel(projects: CarbonProject[]): string {
  const sites = Array.from(
    new Set(projects.map((project) => project.location.split('·').pop()?.trim() ?? project.location)),
  );
  return sites.length ? `覆盖${sites.join('、')}样地` : '暂无在管样地';
}

/** 24 小时通量序列（0–23 时整点） */
export function buildHourlyFluxSeries(): HourlyFluxPoint[] {
  return Array.from({ length: 24 }, (_, hour) => ({ hour, flux: calcHourlyFlux(hour) }));
}

/** 通量序列汇总：当前整点通量、日间峰值吸收（日间最小值）、夜间平均释放（夜间均值） */
export function summarizeHourlyFlux(series: HourlyFluxPoint[], currentHour: number): HourlyFluxSummary {
  const current = series.find((p) => p.hour === currentHour) ?? series[0];
  const dayFluxes = series.filter((p) => p.hour >= 6 && p.hour <= 18).map((p) => p.flux);
  const nightFluxes = series.filter((p) => p.hour < 6 || p.hour > 18).map((p) => p.flux);
  const avg = (values: number[]) =>
    values.length ? values.reduce((sum, v) => sum + v, 0) / values.length : 0;
  return {
    currentHour,
    currentFlux: current.flux,
    peakAbsorption: Math.min(...dayFluxes),
    nightAvgRelease: avg(nightFluxes),
  };
}

// 价格管理里无默认价且无生效中记录时，价值估算的兜底基准碳价（元/tCO2e）
export const DEFAULT_CARBON_PRICE_FALLBACK = 52;

/** 解析碳储量价值估算的基准碳价：默认价记录优先，其次取首条生效中记录，否则用兜底价 */
export function resolveDefaultCarbonPrice(records: CarbonPriceRecord[]): { unitPrice: number; label: string } {
  const record =
    records.find((r) => r.isDefault) ?? records.find((r) => r.status === '生效中');
  if (!record) {
    return { unitPrice: DEFAULT_CARBON_PRICE_FALLBACK, label: '全国碳市场·市场价' };
  }
  return { unitPrice: record.unitPrice, label: `${record.marketSource}·${record.priceType}` };
}

/** 五个质量维度的等权均值即综合得分（四舍五入取整），与预置项目的原硬编码分一致 */
export function calcOverallQualityScore(dimensions: QualityDimensions): number {
  const scores = Object.values(dimensions).map((d) => d.score);
  return Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
}

/** 综合得分映射质量等级：90 分及以上卓越、85 分及以上优秀、80 分及以上优良 */
export function resolveQualityGrade(overallScore: number): string {
  if (overallScore >= 90) return 'AAA (卓越)';
  if (overallScore >= 85) return 'AAA (优秀)';
  if (overallScore >= 80) return 'AA+ (优良)';
  if (overallScore >= 70) return 'AA (良好)';
  return 'A (待提升)';
}

// 动态监测页“碳储量分布图”生态系统碳储量层级构成（乔木林 / 竹林生态 / 灌木与草地）
export const ECOSYSTEM_CARBON_STOCK_LAYERS: EcosystemCarbonStockLayer[] = [
  { id: 'arbor', name: '乔木林', shortName: '乔木林', value: 32150 },
  { id: 'bamboo', name: '竹林生态', shortName: '竹林', value: 11480 },
  { id: 'shrub', name: '灌木与草地', shortName: '灌草', value: 4930 },
];

/** 生态系统碳储量层级构成汇总：总计为各层碳储量之和，各层占比为层值占总计（保留一位小数），与原硬编码展示值一致（总计 48,560；占比 66.2%/23.6%/10.2%） */
export function calcEcosystemCarbonStock(layers: EcosystemCarbonStockLayer[]): {
  total: number;
  layers: (EcosystemCarbonStockLayer & { percent: number })[];
} {
  const total = layers.reduce((sum, layer) => sum + layer.value, 0);
  return {
    total,
    layers: layers.map((layer) => ({
      ...layer,
      percent: total > 0 ? Number(((layer.value / total) * 100).toFixed(1)) : 0,
    })),
  };
}

// 一张图碳排放页全省碳排放总量（万吨），与排放总量卡片与明细台账原硬编码展示值一致
export const PROVINCE_TOTAL_EMISSION = 5690;

/** 各类排放占比：类值占排放总量（保留一位小数），与原硬编码展示值一致（10.0%/9.9%/1.8%） */
export function calcEmissionShare(value: number, total: number): number {
  return total > 0 ? Number(((value / total) * 100).toFixed(1)) : 0;
}

export const USER_ROLES: UserRoleInfo[] = [
  {
    id: 'admin',
    name: '碳汇项目业主',
    nameEn: 'Project Developer',
    tag: '林权/开发方',
    desc: '负责林班地块录入、通量塔传感运维与生物质蓄积量盘查',
  },
  {
    id: 'auditor',
    name: '第三方MRV核查机构',
    nameEn: 'MRV Verification Body',
    tag: '核算/认证方',
    desc: '执行卫星遥感NDVI复核、现场样地实测与减排量核证报告签署',
  },
  {
    id: 'trader',
    name: '控排履约/交易企业',
    nameEn: 'Compliance Entity / Trader',
    tag: '资产/配额买方',
    desc: 'CCER碳配额询价竞买、注销减排凭证与ESG双碳信息披露',
  },
  {
    id: 'regulator',
    name: '生态环境监管部门',
    nameEn: 'Regulatory Authority',
    tag: '主管/监管方',
    desc: '区域双碳考核基准线跟踪、碳交易市场合规监察与防重计核验',
  },
];

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'admin',
    roleName: '超级管理员',
    username: 'admin',
    password: 'admin',
    phone: '13800108866',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    department: '国家碳汇管理智能运营中心',
  },
  {
    role: 'auditor',
    roleName: '高级MRV核查评估专家',
    username: 'auditor.lin@mrv-cert.org',
    password: 'Verify@2026Carbon',
    phone: '13910223344',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    department: '中环联合碳中和认证研究院',
  },
  {
    role: 'trader',
    roleName: '能源集团碳资产交易员',
    username: 'trader.wang@chinapower.com',
    password: 'Trade#Carbon2026',
    phone: '13766889900',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    department: '华能碳资产管理投资事业部',
  },
];

export const INITIAL_TELEMETRY: RealtimeTelemetry = {
  co2FluxPPM: 418.6,
  totalForestBiomass: 1485.4, // 1485.4 万吨
  annualReductionTons: 3824500, // 382.45 万吨 CO2e
  todayIncrementalCO2: 12480, // 今日吸收固碳量 吨
  sensorCount: 1684,
  totalSensorCount: 1688, // 通量塔总数
  ndviAverage: 0.842,
};

export const CARBON_PROJECTS: CarbonProject[] = [
  {
    id: 'PRJ-2026-F01',
    name: '塞罕坝百万亩机械林场碳汇示范工程',
    location: '河北承德 · 塞罕坝',
    category: '林业碳汇',
    areaHectares: 74600,
    annualCO2Sequestration: 864000,
    ndvIndex: 0.885,
    status: 'trading',
    updateTime: '10分钟前',
  },
  {
    id: 'PRJ-2026-B02',
    name: '胶州湾海草床与盐沼蓝碳增汇试验区',
    location: '山东青岛 · 胶州湾',
    category: '海洋蓝碳',
    areaHectares: 12400,
    annualCO2Sequestration: 215000,
    ndvIndex: 0.762,
    status: 'active',
    updateTime: '24分钟前',
  },
  {
    id: 'PRJ-2026-W03',
    name: '若尔盖高寒泥炭湿地碳库保护修复项目',
    location: '四川阿坝 · 若尔盖',
    category: '湿地草地',
    areaHectares: 48900,
    annualCO2Sequestration: 540000,
    ndvIndex: 0.814,
    status: 'verifying',
    updateTime: '1小时前',
  },
  {
    id: 'PRJ-2026-F04',
    name: '武夷山国家公园阔叶红松林碳通量观测区',
    location: '福建南平 · 武夷山',
    category: '林业碳汇',
    areaHectares: 35200,
    annualCO2Sequestration: 412000,
    ndvIndex: 0.912,
    status: 'active',
    updateTime: '2小时前',
  },
];

export const METHODOLOGY_STANDARDS = [
  { name: 'CCER-01-001', title: '造林碳汇方法学 (v2.1)' },
  { name: 'ISO 14064-2', title: '项目温室气体减排量核证标准' },
  { name: 'IPCC GPG-LULUCF', title: '国家土地利用碳汇清单指南' },
  { name: 'VCS VM0007', title: '湿地与红树林修复碳计量导则' },
];
