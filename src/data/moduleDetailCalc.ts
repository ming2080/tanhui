import { CarbonValueEstimate, TreeSpeciesOption } from '../types';

/**
 * 模块详情弹窗碳汇价值测算配置。
 * 树种下拉与固碳系数共用同一清单，新增树种时只改这里，
 * 避免选项与计算分支各写一份、改一处漏一处。
 * 系数沿用原测算口径：落叶松 4.2、红松 5.1、桦木与杨树 3.8。
 */
export const TREE_SPECIES_OPTIONS: TreeSpeciesOption[] = [
  { value: '落叶松', label: '华北落叶松', growthFactor: 4.2 },
  { value: '红松', label: '红松人工林', growthFactor: 5.1 },
  { value: '桦木', label: '白桦天然次生林', growthFactor: 3.8 },
  { value: '杨树', label: '速生杨防护林', growthFactor: 3.8 },
];

/** 未知树种的兜底固碳系数，沿用原测算口径 */
export const FALLBACK_GROWTH_FACTOR = 3.8;

/** 测算表单默认值：初始值与单价兜底共用同一配置 */
export const CARBON_CALC_DEFAULTS = {
  treeType: TREE_SPECIES_OPTIONS[0].value,
  areaSize: '500',
  forestAge: '15',
  carbonPrice: '78',
} as const;

/** 按树种值查选项，未知树种返回 undefined 由测算函数兜底 */
export function findTreeSpecies(treeType: string): TreeSpeciesOption | undefined {
  return TREE_SPECIES_OPTIONS.find((option) => option.value === treeType);
}

/**
 * 碳汇价值测算：年固碳量 = 面积 × 树种固碳系数，
 * 年度现值 = 年固碳量 × CCER 单价；单价为空或非数字时回退默认单价。
 */
export function estimateCarbonValue(
  treeType: string,
  areaHectares: number,
  carbonPrice: number,
): CarbonValueEstimate {
  const growthFactor = findTreeSpecies(treeType)?.growthFactor ?? FALLBACK_GROWTH_FACTOR;
  const unitPriceUsed = carbonPrice || Number(CARBON_CALC_DEFAULTS.carbonPrice);
  const annualCO2 = Math.round(areaHectares * growthFactor);
  return {
    growthFactor,
    annualCO2,
    annualValue: Math.round(annualCO2 * unitPriceUsed),
    unitPriceUsed,
  };
}
