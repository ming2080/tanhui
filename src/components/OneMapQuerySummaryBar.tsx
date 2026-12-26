import React from 'react';
import type { OneMapQuerySummary } from '../types';

interface OneMapQuerySummaryBarProps {
  summary: OneMapQuerySummary;
}

/** 一张图检索结果汇总条：合计规模、合计年吸收量与平均 NDVI 随筛选结果联动 */
export const OneMapQuerySummaryBar: React.FC<OneMapQuerySummaryBarProps> = ({ summary }) => (
  <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px] bg-emerald-950/50 rounded-lg p-1.5 border border-emerald-900/60 mb-1.5">
    <div>
      <span className="text-slate-500 block text-[8px]">合计规模</span>
      <span className="text-slate-200 font-bold">{summary.totalAreaMu}万亩</span>
    </div>
    <div>
      <span className="text-slate-500 block text-[8px]">合计年吸收量</span>
      <span className="text-teal-300 font-bold">{(summary.totalAnnualCO2 / 1000).toFixed(1)}kt</span>
    </div>
    <div>
      <span className="text-slate-500 block text-[8px]">平均NDVI</span>
      <span className="text-emerald-400 font-bold">{summary.avgNdvi.toFixed(2)}</span>
    </div>
  </div>
);
