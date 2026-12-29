import type { AssessmentProjectOption, AssessmentScenarioDetail, ChartAxisScale, SensitivityVariable } from '../types';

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

/** 碳汇评估页预置评估项目（原写死在组件内，现抽至数据模块；情景总碳汇量见 scenarioTotalSink） */
export const PRESET_ASSESSMENT_PROJECTS: AssessmentProjectOption[] = [
  {
    id: 'p1',
    name: '黄山市新安江流域常绿针阔混交造林碳汇示范项目',
    district: '黄山市',
    enterprise: '黄山生态林业发展集团有限公司',
    projectType: 'CCER造林碳汇 (林业类温室气体自愿减排项目)',
    treeSpecies: '马尾松、杉木、麻栎、毛竹混交林 (林龄12~18年)',
    areaMu: 12500,
    dimensions: {
      authenticity: { score: 92, grade: 'A+' },
      additionality: { score: 85, grade: 'A-' },
      permanence: { score: 80, grade: 'B+' },
      consistency: { score: 90, grade: 'A' },
      completeness: { score: 88, grade: 'A-' },
    },
    valueMetrics: {
      totalCarbonStock: 129.36,
      currentValueWan: 782.12,
      annualValueWan: 89.09,
      carbonPrice: 50.0,
      irr: 9.2,
      npvWan: 86.0,
      paybackYears: 12,
      scenarios: {
        conservative: {
          priceDesc: '¥30/tCO2e (CCER底部价)',
          annualSink: 128.65,
          years: 30,
          totalValueWan: 115.89,
          irr: 5.8,
          npvWan: 23.5,
          paybackYears: 17.2,
        },
        baseline: {
          priceDesc: '¥50/tCO2e (现货基准价)',
          annualSink: 156.4,
          years: 30,
          totalValueWan: 234.6,
          irr: 9.2,
          npvWan: 86.0,
          paybackYears: 12.0,
        },
        optimistic: {
          priceDesc: '¥80/tCO2e (绿色金融溢价)',
          annualSink: 185.2,
          years: 30,
          totalValueWan: 444.48,
          irr: 13.8,
          npvWan: 165.2,
          paybackYears: 8.5,
        },
      },
    },
  },
  {
    id: 'p2',
    name: '六安市大别山金寨水土涵养林生态增汇工程',
    district: '六安市',
    enterprise: '安徽省金寨林业生态开发总公司',
    projectType: 'CCER森林抚育碳汇 (国家核证自愿减排量)',
    treeSpecies: '落叶松、油茶、黄山松、栓皮栎混交林',
    areaMu: 18200,
    dimensions: {
      authenticity: { score: 95, grade: 'A+' },
      additionality: { score: 89, grade: 'A' },
      permanence: { score: 88, grade: 'A-' },
      consistency: { score: 92, grade: 'A+' },
      completeness: { score: 91, grade: 'A+' },
    },
    valueMetrics: {
      totalCarbonStock: 188.5,
      currentValueWan: 1120.45,
      annualValueWan: 132.8,
      carbonPrice: 52.5,
      irr: 11.4,
      npvWan: 124.6,
      paybackYears: 10,
      scenarios: {
        conservative: {
          priceDesc: '¥35/tCO2e (CCER底部保底价)',
          annualSink: 165.0,
          years: 30,
          totalValueWan: 173.25,
          irr: 6.8,
          npvWan: 38.2,
          paybackYears: 15.6,
        },
        baseline: {
          priceDesc: '¥52.5/tCO2e (现货基准均价)',
          annualSink: 198.5,
          years: 30,
          totalValueWan: 312.64,
          irr: 11.4,
          npvWan: 124.6,
          paybackYears: 10.0,
        },
        optimistic: {
          priceDesc: '¥85/tCO2e (碳金融创新溢价)',
          annualSink: 235.0,
          years: 30,
          totalValueWan: 599.25,
          irr: 15.6,
          npvWan: 218.4,
          paybackYears: 7.6,
        },
      },
    },
  },
  {
    id: 'p3',
    name: '宣城市敬亭山中幼林抚育碳汇增量提升项目',
    district: '宣城市',
    enterprise: '宣城市敬亭山国家森林经营开发公司',
    projectType: 'VCS/CCER双认证森林经营碳汇项目',
    treeSpecies: '杉木人工林、湿地松、毛竹立体经营林',
    areaMu: 9600,
    dimensions: {
      authenticity: { score: 88, grade: 'A-' },
      additionality: { score: 82, grade: 'B+' },
      permanence: { score: 79, grade: 'B+' },
      consistency: { score: 87, grade: 'A-' },
      completeness: { score: 84, grade: 'B+' },
    },
    valueMetrics: {
      totalCarbonStock: 96.2,
      currentValueWan: 568.3,
      annualValueWan: 68.5,
      carbonPrice: 48.0,
      irr: 8.5,
      npvWan: 62.4,
      paybackYears: 13,
      scenarios: {
        conservative: {
          priceDesc: '¥28/tCO2e (CCER底部保底价)',
          annualSink: 95.0,
          years: 30,
          totalValueWan: 79.8,
          irr: 5.2,
          npvWan: 18.5,
          paybackYears: 18.4,
        },
        baseline: {
          priceDesc: '¥48/tCO2e (现货基准均价)',
          annualSink: 118.0,
          years: 30,
          totalValueWan: 169.92,
          irr: 8.5,
          npvWan: 62.4,
          paybackYears: 13.0,
        },
        optimistic: {
          priceDesc: '¥75/tCO2e (区域碳普惠溢价)',
          annualSink: 142.0,
          years: 30,
          totalValueWan: 319.5,
          irr: 12.2,
          npvWan: 118.0,
          paybackYears: 9.8,
        },
      },
    },
  },
  {
    id: 'p4',
    name: '合肥市环巢湖湿地与水源涵养林碳汇工程',
    district: '合肥市',
    enterprise: '庐江县汤池林场林业碳汇合作社',
    projectType: '湿地与防护林综合碳汇提升项目',
    treeSpecies: '池杉、水杉、枫杨、芦苇湿地复合植被',
    areaMu: 8500,
    dimensions: {
      authenticity: { score: 91, grade: 'A' },
      additionality: { score: 88, grade: 'A-' },
      permanence: { score: 85, grade: 'A-' },
      consistency: { score: 92, grade: 'A+' },
      completeness: { score: 89, grade: 'A' },
    },
    valueMetrics: {
      totalCarbonStock: 110.8,
      currentValueWan: 685.2,
      annualValueWan: 79.6,
      carbonPrice: 51.0,
      irr: 9.8,
      npvWan: 78.5,
      paybackYears: 11,
      scenarios: {
        conservative: {
          priceDesc: '¥32/tCO2e (CCER底部保底价)',
          annualSink: 108.0,
          years: 30,
          totalValueWan: 103.68,
          irr: 6.0,
          npvWan: 26.2,
          paybackYears: 16.8,
        },
        baseline: {
          priceDesc: '¥51/tCO2e (现货基准均价)',
          annualSink: 135.0,
          years: 30,
          totalValueWan: 206.55,
          irr: 9.8,
          npvWan: 78.5,
          paybackYears: 11.0,
        },
        optimistic: {
          priceDesc: '¥82/tCO2e (生态补偿政策溢价)',
          annualSink: 162.0,
          years: 30,
          totalValueWan: 398.52,
          irr: 14.2,
          npvWan: 148.6,
          paybackYears: 8.0,
        },
      },
    },
  },
];

/** 情景总碳汇量 (tCO2e)：由年均碳汇量与测算年限推导（当前各情景均为年均量 × 30 年，与原写死值一致） */
export function scenarioTotalSink(scenario: AssessmentScenarioDetail): number {
  return scenario.annualSink * scenario.years;
}

/** 尚无预置项目的可选行政区划（下拉保留展示，选中时不切换项目） */
const EXTRA_ASSESSMENT_DISTRICTS = ['安庆市', '池州市', '滁州市', '蚌埠市'];

/** 尚无预置项目的可选企业（下拉保留展示） */
const EXTRA_ASSESSMENT_ENTERPRISES = ['岳西县大别山翠兰林业专业合作社'];

/** 所属行政区划下拉选项：预置项目区划在前、无项目区划在后，去重后顺序与原写死选项一致 */
export const ASSESSMENT_DISTRICT_OPTIONS: string[] = [
  ...new Set([
    ...PRESET_ASSESSMENT_PROJECTS.map((p) => p.district),
    ...EXTRA_ASSESSMENT_DISTRICTS,
  ]),
];

/** 所属企业下拉选项：预置项目企业在前、无项目企业在后，去重后顺序与原写死选项一致 */
export const ASSESSMENT_ENTERPRISE_OPTIONS: string[] = [
  ...new Set([
    ...PRESET_ASSESSMENT_PROJECTS.map((p) => p.enterprise),
    ...EXTRA_ASSESSMENT_ENTERPRISES,
  ]),
];

/** 敏感性分析关键变量（原写死在组件内，现抽至数据模块；展示按影响度降序，方块数由影响度推导） */
export const SENSITIVITY_VARIABLES: SensitivityVariable[] = [
  { id: 'carbonPrice', name: '碳价', impactPercent: 45 },
  { id: 'sinkVolume', name: '碳汇量', impactPercent: 30 },
  { id: 'discountRate', name: '贴现率', impactPercent: 15 },
  { id: 'climateRisk', name: '气候风险', impactPercent: 10 },
];

/** 敏感性变量按影响度降序（tornado 排序由数据推导，新增变量自动排位） */
export const SORTED_SENSITIVITY_VARIABLES: SensitivityVariable[] = [...SENSITIVITY_VARIABLES].sort(
  (a, b) => b.impactPercent - a.impactPercent
);

/** 敏感性条形方块数：以最大影响度为满格 10 格按比例向下取整（当前 45/30/15/10 → 10/6/3/2 格，与原写死格数一致） */
export function sensitivityBlockCount(variable: SensitivityVariable): number {
  const maxImpact = Math.max(...SENSITIVITY_VARIABLES.map((v) => v.impactPercent));
  return Math.max(1, Math.floor((variable.impactPercent / maxImpact) * 10));
}

/** 敏感性汇总：变量个数、影响度合计与最大变量（结论区由汇总推导，不再写死） */
export const SENSITIVITY_SUMMARY = {
  variableCount: SENSITIVITY_VARIABLES.length,
  totalImpactPercent: SENSITIVITY_VARIABLES.reduce((sum, v) => sum + v.impactPercent, 0),
  topVariable: SORTED_SENSITIVITY_VARIABLES[0],
};

/** 敏感性结论波动参数：最大变量价格波动幅度与对应 NPV 波动幅度 (%) */
export const SENSITIVITY_CONCLUSION_SWING = {
  priceSwingPercent: 20,
  npvSwingPercent: 90,
};
