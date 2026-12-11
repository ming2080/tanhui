import type {
  BankDisbursementRank,
  ChartAxisScale,
  InsuranceTimePoint,
  LoanAuditBreakdown,
  LoanProduct,
  LoanServiceApplication,
  ProductDisbursementShare,
} from '../types';

/** 时间趋势图 Y 轴整齐刻度步长：与达峰管控页坐标轴同一取整规则（1 / 2 / 2.5 / 5 / 10 × 数量级） */
function niceTimeStep(raw: number): number {
  if (raw <= 0) return 1;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / mag;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * mag;
}

/** 时间趋势图 Y 轴：5 档刻度（4 等分、降序）由当前序列计算得出，空序列时最大值归 4 */
export function timeAxisScale(values: number[]): ChartAxisScale {
  const rawMax = values.length === 0 ? 0 : Math.max(...values);
  const step = niceTimeStep(rawMax / 4);
  const max = step * 4;
  return { max, ticks: [max, step * 3, step * 2, step, 0] };
}

/** 参保统计月度时间序列（按月升序）：参保金额与参保企业数同源，图表与当期值徽章共用 */
export const INSURANCE_TIME_SERIES: InsuranceTimePoint[] = [
  { month: '25-11', fullDate: '2025年11月', amount: 12, companies: 4, growth: '基准' },
  { month: '25-12', fullDate: '2025年12月', amount: 20, companies: 6, growth: '+1.2%' },
  { month: '26-01', fullDate: '2026年01月', amount: 25, companies: 8, growth: '+3.5%' },
  { month: '26-02', fullDate: '2026年02月', amount: 32, companies: 9, growth: '-5.0%' },
  { month: '26-03', fullDate: '2026年03月', amount: 40, companies: 12, growth: '+2.1%' },
  { month: '26-04', fullDate: '2026年04月', amount: 58, companies: 16, growth: '+7.8%' },
  { month: '26-05', fullDate: '2026年05月', amount: 70, companies: 19, growth: '+4.0%' },
  { month: '26-06', fullDate: '2026年06月', amount: 78, companies: 22, growth: '-3.2%' },
  { month: '26-07', fullDate: '2026年07月', amount: 116, companies: 29, growth: '+12.5%' },
  { month: '26-08', fullDate: '2026年08月', amount: 122, companies: 31, growth: '+6.1%' },
  { month: '26-09', fullDate: '2026年09月', amount: 156, companies: 38, growth: '+8.4%' },
  { month: '26-10', fullDate: '2026年10月(近期/最新)', amount: 186, companies: 45, growth: '+15.2%' },
];

/** 参保统计最新月度点：序列末位即最新月，当期值徽章与“近期”标记的取值来源 */
export function getLatestInsurancePoint(): InsuranceTimePoint {
  return INSURANCE_TIME_SERIES[INSURANCE_TIME_SERIES.length - 1];
}

/** 参保统计时间趋势图序列：按所选指标取值、按所选排序排列，最新月带 isRecent 标记 */
export function getInsuranceTimePoints(
  metric: 'amount' | 'company',
  sort: 'desc' | 'asc',
): { month: string; fullDate: string; val: number; growth: string; isRecent?: boolean }[] {
  const latest = getLatestInsurancePoint();
  const ordered = sort === 'desc' ? [...INSURANCE_TIME_SERIES].reverse() : [...INSURANCE_TIME_SERIES];
  return ordered.map((point) => ({
    month: point.month,
    fullDate: point.fullDate,
    val: metric === 'amount' ? point.amount : point.companies,
    growth: point.growth,
    ...(point.month === latest.month ? { isRecent: true } : {}),
  }));
}

/** 审批通过类状态：审批通过 / 待放款 / 已放款 / 已结清（与申贷 KPI 口径一致） */
const APPROVED_STATUSES: LoanServiceApplication['status'][] = ['审批通过', '待放款', '已放款', '已结清'];

/** 产品类型放款占比：已放款金额按贷款产品类型汇总，产品类型取对应贷款产品记录 */
export function summarizeLoanAudit(applications: LoanServiceApplication[]): LoanAuditBreakdown {
  const totalCount = applications.length;
  const approvedCount = applications.filter((app) => APPROVED_STATUSES.includes(app.status)).length;
  const reviewingCount = applications.filter((app) => app.status === '审核中').length;
  const pendingCount = applications.filter((app) => app.status === '待审核').length;
  const rejectedCount = applications.filter((app) => app.status === '已驳回').length;
  const rate = (count: number) => (totalCount > 0 ? (count / totalCount) * 100 : 0);
  return {
    totalCount,
    approvedCount,
    reviewingCount,
    pendingCount,
    rejectedCount,
    approvedRate: rate(approvedCount),
    reviewingRate: rate(reviewingCount),
    pendingRate: rate(pendingCount),
    rejectedRate: rate(rejectedCount),
  };
}

/** 产品类型放款占比：已放款金额按贷款产品类型汇总，产品类型取对应贷款产品记录 */
export function summarizeDisbursementByProduct(
  applications: LoanServiceApplication[],
  products: LoanProduct[],
): { totalDisbursed: number; shares: ProductDisbursementShare[] } {
  const productTypeOf = (app: LoanServiceApplication): string => {
    const matched = products.find((p) => p.productName === app.productName);
    if (matched) return matched.productType;
    if (app.productName.includes('质押')) return '质押贷';
    if (app.productName.includes('信用')) return '信用贷';
    if (app.productName.includes('抵押')) return '抵押贷';
    return '其他';
  };
  const totals = new Map<string, number>();
  applications.forEach((app) => {
    if (app.disbursedAmount <= 0) return;
    const type = productTypeOf(app);
    totals.set(type, (totals.get(type) ?? 0) + app.disbursedAmount);
  });
  const totalDisbursed = [...totals.values()].reduce((sum, v) => sum + v, 0);
  // 图例顺序固定为质押贷 / 信用贷 / 抵押贷，其余类型依次附后
  const orderedTypes = ['质押贷', '信用贷', '抵押贷'];
  const extraTypes = [...totals.keys()].filter((t) => !orderedTypes.includes(t));
  const shares: ProductDisbursementShare[] = [...orderedTypes, ...extraTypes]
    .filter((t) => totals.has(t))
    .map((productType) => {
      const disbursedAmount = totals.get(productType) ?? 0;
      return {
        productType,
        disbursedAmount,
        shareRate: totalDisbursed > 0 ? (disbursedAmount / totalDisbursed) * 100 : 0,
      };
    });
  return { totalDisbursed, shares };
}

/** 承办金融机构放款排行：按已放款金额降序取前 5 家，仅含已放款银行，核心产品取该行放款最大的一笔 */
export function rankBanksByDisbursement(applications: LoanServiceApplication[]): BankDisbursementRank[] {
  const byBank = new Map<string, { total: number; topApp: LoanServiceApplication }>();
  applications.forEach((app) => {
    if (app.disbursedAmount <= 0) return;
    const entry = byBank.get(app.bankName);
    if (!entry) {
      byBank.set(app.bankName, { total: app.disbursedAmount, topApp: app });
    } else {
      entry.total += app.disbursedAmount;
      if (app.disbursedAmount > entry.topApp.disbursedAmount) entry.topApp = app;
    }
  });
  return [...byBank.entries()]
    .map(([bankName, entry]) => ({
      bankName,
      productName: entry.topApp.productName,
      disbursedAmount: entry.total,
    }))
    .sort((a, b) => b.disbursedAmount - a.disbursedAmount)
    .slice(0, 5)
    .map((item, idx) => ({ rank: idx + 1, ...item }));
}
