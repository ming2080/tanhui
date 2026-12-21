import React from 'react';
import { RotateCcw } from 'lucide-react';
import { REVENUE_DEFAULT_YEAR, REVENUE_YEAR_OPTIONS } from '../data/revenueStats';
import type { CityStat } from '../types';

interface RevenueFilterBarProps {
  cities: CityStat[];
  districtFilter: string;
  yearFilter: string;
  /** 当前筛选命中的行政区划数，与 KPI 汇总口径一致 */
  filteredCount: number;
  onDistrictChange: (value: string) => void;
  onYearChange: (value: string) => void;
  onReset: () => void;
}

const selectClassName =
  'w-full px-3 py-1.5 bg-[#101a36] border border-[#1d2d57] text-slate-100 rounded focus:outline-none focus:border-[#00c88c] cursor-pointer';

/** 增收统计筛选条：区划选项由各市数据推导，年份选项与默认年份共用同一配置 */
export const RevenueFilterBar: React.FC<RevenueFilterBarProps> = ({
  cities,
  districtFilter,
  yearFilter,
  filteredCount,
  onDistrictChange,
  onYearChange,
  onReset,
}) => {
  const isFiltered = districtFilter !== '' || yearFilter !== REVENUE_DEFAULT_YEAR;
  return (
    <div className="bg-[#091126] border border-[#18284c] rounded-xl p-4 shadow-xl flex flex-wrap items-center gap-6 text-xs text-slate-300">
      <div className="flex items-center gap-3">
        <span className="font-normal text-slate-300">所属行政区划</span>
        <div className="relative min-w-[170px]">
          <select
            value={districtFilter}
            onChange={(e) => onDistrictChange(e.target.value)}
            className={selectClassName}
          >
            <option value="">请选择</option>
            {cities.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-normal text-slate-300">年份</span>
        <div className="relative min-w-[150px]">
          <select
            value={yearFilter}
            onChange={(e) => onYearChange(e.target.value)}
            className={selectClassName}
          >
            <option value="">请选择</option>
            {REVENUE_YEAR_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <span className="text-[11px] text-slate-400">
        当前统计 <span className="font-mono text-emerald-400">{filteredCount}</span> 个行政区划
        {districtFilter ? `（${districtFilter}）` : ''}
      </span>

      {isFiltered && (
        <button
          onClick={onReset}
          className="ml-auto flex items-center gap-1 text-[11px] text-emerald-400 hover:text-emerald-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>重置筛选</span>
        </button>
      )}
    </div>
  );
};
