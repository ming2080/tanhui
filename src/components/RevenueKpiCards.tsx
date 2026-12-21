import React from 'react';
import { ChevronDown, TrendingUp } from 'lucide-react';
import type { RevenueSummary } from '../types';

interface RevenueKpiCardsProps {
  /** 由当前筛选命中的行政区划汇总得出，未筛选时为全部区划 */
  summary: RevenueSummary;
}

const RING_CIRCUMFERENCE = 251.2;

const KPI_CARDS: { label: string; unit: string; pick: (s: RevenueSummary) => number }[] = [
  { label: '闲散林地育林面积', unit: '亩', pick: (s) => s.totalForestryArea },
  { label: '社会增收面积', unit: '万元', pick: (s) => s.totalSocialArea },
  { label: '育林活动增收金额', unit: '万元', pick: (s) => s.totalForestryIncome },
  { label: '育林活动收入金额', unit: '万元', pick: (s) => s.totalSocialIncome },
];

/** 增收统计 KPI 组：4 张指标卡与环比圆环共用同一份筛选汇总 */
export const RevenueKpiCards: React.FC<RevenueKpiCardsProps> = ({ summary }) => {
  const ringRatio = Math.min(Math.max(summary.avgGrowthRate / 100, 0), 1);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
      <div className="sm:col-span-8 grid grid-cols-2 gap-3">
        {KPI_CARDS.map((card) => (
          <div
            key={card.label}
            className="bg-[#091126] border border-[#18284c] rounded-xl p-3.5 shadow-xl relative overflow-hidden flex flex-col justify-between hover:border-emerald-500/40 transition-colors"
          >
            <div className="flex items-start justify-between">
              <span className="text-xs font-medium text-slate-300">{card.label}</span>
              <div
                className="w-5 h-6 bg-[#00c88c] flex items-center justify-center text-white shrink-0 shadow-sm"
                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 75%, 0% 100%)' }}
              >
                <ChevronDown className="w-3.5 h-3.5 -mt-1 text-white" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline">
              <span className="text-2xl font-bold font-mono text-[#00c88c] tracking-tight">
                {card.pick(summary).toLocaleString()}
              </span>
              <span className="text-xs text-slate-300 ml-1.5">{card.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sm:col-span-4 bg-[#091126] border border-[#18284c] rounded-xl p-3.5 shadow-xl flex flex-col justify-between items-center hover:border-emerald-500/40 transition-colors">
        <div className="w-full text-left">
          <span className="text-xs font-medium text-slate-300">增收环比情况</span>
        </div>

        <div className="relative w-28 h-28 flex items-center justify-center my-1">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="transparent" stroke="#1e293b" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#00c88c"
              strokeWidth="10"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE * (1 - ringRatio)}
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-sm font-bold font-mono text-[#38bdf8] tracking-tight">
              {summary.avgGrowthRate.toFixed(2)}%
            </span>
            <TrendingUp className="w-3.5 h-3.5 text-[#38bdf8] mt-0.5" />
          </div>
        </div>

        <div className="text-[11px] text-slate-400 text-center pb-0.5">育林增收环比去年</div>
      </div>
    </div>
  );
};
