import React from 'react';
import type { OneMapFilterOption } from '../types';

interface OneMapFilterSelectProps {
  label: string;
  value: string;
  options: OneMapFilterOption[];
  onChange: (value: string) => void;
}

/** 一张图检索筛选下拉：选项文案带当前要素条数，全部条数为各选项之和 */
export const OneMapFilterSelect: React.FC<OneMapFilterSelectProps> = ({ label, value, options, onChange }) => {
  const total = options.reduce((sum, option) => sum + option.count, 0);
  return (
    <div>
      <label className="block text-[10px] text-slate-400 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-2.5 py-1.5 bg-slate-950 border border-emerald-900/80 focus:border-emerald-500 rounded-xl text-white text-xs focus:outline-none cursor-pointer"
      >
        <option value="all" className="bg-slate-900 text-white">
          全部（{total}）
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-slate-900 text-white">
            {option.label}（{option.count}）
          </option>
        ))}
      </select>
    </div>
  );
};
