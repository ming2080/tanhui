import React from 'react';
import { TradingFilterOption } from '../types';

interface TradingFilterSelectProps {
  label: string;
  value: string;
  options: TradingFilterOption[];
  onChange: (value: string) => void;
}

/** 交易系统筛选下拉：选项文案带当前记录条数，全部条数为各选项之和 */
export const TradingFilterSelect: React.FC<TradingFilterSelectProps> = ({ label, value, options, onChange }) => {
  const total = options.reduce((sum, option) => sum + option.count, 0);
  return (
    <div>
      <label className="block text-[11px] text-slate-400 mb-1 font-medium">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-slate-900/90 border border-emerald-900/80 rounded-xl text-xs text-slate-100 outline-none focus:border-emerald-500 cursor-pointer"
      >
        <option value="all">请选择（{total}）</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}（{option.count}）
          </option>
        ))}
      </select>
    </div>
  );
};
