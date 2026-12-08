import type {
  BankDisbursementRank,
  ChartAxisScale,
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
