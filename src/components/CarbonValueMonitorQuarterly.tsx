import React from 'react';
import {
  MONITOR_QUARTERS_BY_YEAR,
  MONITOR_YEARS,
  monitorQuarterBarPercent,
  summarizeMonitorYear,
} from '../data/carbonValueMonitor';

interface CarbonValueMonitorQuarterlyProps {
  monitorYear: string;
  onMonitorYearChange: (year: string) => void;
}

/** 动态监测-碳储量统计卡：年份下拉、季度条形与全年汇总同源联动 */
export const CarbonValueMonitorQuarterly: React.FC<CarbonValueMonitorQuarterlyProps> = ({
  monitorYear,
  onMonitorYearChange,
}) => {
  const quarters = MONITOR_QUARTERS_BY_YEAR[monitorYear] ?? [];
  const summary = summarizeMonitorYear(quarters);

  return (
    <div className="absolute top-4 right-4 z-20 w-[380px] bg-slate-950/90 border border-emerald-900/80 rounded-2xl p-4 shadow-2xl backdrop-blur-md space-y-3">
      <div className="flex items-center justify-between pb-2 border-b border-emerald-950">
        <div className="flex items-center gap-2">
          <span className="w-1 h-3.5 bg-emerald-500 rounded-full" />
          <span className="text-xs font-bold text-white tracking-wide">碳储量统计</span>
        </div>
        <select
          value={monitorYear}
          onChange={(e) => onMonitorYearChange(e.target.value)}
          className="px-2 py-1 bg-slate-900 border border-emerald-950 rounded text-slate-200 text-[11px] outline-none font-mono cursor-pointer"
        >
          {MONITOR_YEARS.map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-300">
        <span className="text-emerald-400 font-medium">季度碳储量增长监测</span>
        <span className="text-[10px] font-mono text-slate-400">单位: tCO₂e</span>
      </div>

      {/* Quarterly Breakdown Bars */}
      <div className="space-y-2.5 pt-1">
        {quarters.map((item) => (
          <div key={item.quarter} className="bg-slate-900/90 border border-emerald-950/80 rounded-xl p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-medium">
                {item.quarter}{item.isForecast ? '(预测)' : ''}
              </span>
              <span className="font-mono font-bold text-emerald-400">{item.volume.toLocaleString()} tCO₂e</span>
            </div>
            <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${item.colorClassName}`}
                style={{ width: `${monitorQuarterBarPercent(quarters, item.volume)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 全年汇总：合计、季均与末季较首季增幅由季度量推导，随年份切换联动 */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-emerald-950 text-[10px] font-mono text-slate-400">
        <span>全年合计 <span className="text-emerald-300 font-bold">{summary.totalVolume.toLocaleString()}</span></span>
        <span>季均 <span className="text-emerald-300 font-bold">{summary.averageVolume.toLocaleString()}</span></span>
        <span>末季较首季 <span className="text-emerald-300 font-bold">+{summary.lastVsFirstPercent}%</span></span>
      </div>
    </div>
  );
};
