import React from 'react';
import type { ProjectDevFilterOption } from '../types';

interface ProjectDevFilterSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** 「全部」项文案，其后的总条数由 totalCount 推导 */
  allLabel: string;
  totalCount: number;
  options: ProjectDevFilterOption[];
  /** compact 用于申报/监测页签，regular 用于减排认定页签（与原样式一致） */
  variant?: 'compact' | 'regular';
}

/**
 * 项目开发页共用筛选下拉：选项与计数由当前记录推导后传入，
 * 本组件只负责渲染「全部（N 条）」与「选项（n 条）」。
 */
export const ProjectDevFilterSelect: React.FC<ProjectDevFilterSelectProps> = ({
  label,
  value,
  onChange,
  allLabel,
  totalCount,
  options,
  variant = 'compact',
}) => {
  const isRegular = variant === 'regular';
  return (
    <div>
      <label
        className={
          isRegular
            ? 'block text-xs text-slate-400 mb-1.5 font-medium'
            : 'block text-[11px] text-slate-400 mb-1'
        }
      >
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={
          isRegular
            ? 'w-full px-3 py-2 bg-slate-900/90 border border-slate-700/80 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-emerald-500'
            : 'w-full px-2.5 py-1.5 bg-slate-900/90 border border-emerald-950/80 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-emerald-500'
        }
      >
        <option value="all">
          {allLabel}（{totalCount} 条）
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}（{option.count} 条）
          </option>
        ))}
      </select>
    </div>
  );
};
