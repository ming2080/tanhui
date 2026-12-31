import React from 'react';
import { PROJECT_SORT_OPTIONS, PROJECT_STATUS_META, PROJECT_STATUS_ORDER } from '../data/carbonData';
import type { CarbonProjectStatus, ProjectListSummary, ProjectSortKey, ProjectStatusOption } from '../types';

interface DashboardProjectControlsProps {
  statusOptions: ProjectStatusOption[];
  selectedStatus: 'all' | CarbonProjectStatus;
  onStatusChange: (status: 'all' | CarbonProjectStatus) => void;
  sortKey: ProjectSortKey;
  onSortChange: (sortKey: ProjectSortKey) => void;
}

/** 总览看板项目清单状态筛选与排序控件：选项与条数由项目清单推导 */
export const DashboardProjectControls: React.FC<DashboardProjectControlsProps> = ({
  statusOptions,
  selectedStatus,
  onStatusChange,
  sortKey,
  onSortChange,
}) => (
  <>
    <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800 text-xs">
      {statusOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onStatusChange(option.value)}
          className={`px-2.5 py-1 rounded-md transition-colors ${
            selectedStatus === option.value
              ? 'bg-emerald-600 text-white font-medium'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {option.label}
          <span className="ml-1 font-mono tabular-nums opacity-75">{option.count}</span>
        </button>
      ))}
    </div>
    <select
      value={sortKey}
      onChange={(e) => onSortChange(e.target.value as ProjectSortKey)}
      className="px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
      aria-label="项目清单排序方式"
    >
      {PROJECT_SORT_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </>
);

/** 筛选后状态构成：只展示实际出现的资产状态及项目数 */
export const DashboardProjectStatusCounts: React.FC<{ summary: ProjectListSummary }> = ({ summary }) => (
  <>
    {PROJECT_STATUS_ORDER.filter((status) => summary.statusCounts[status] > 0).map((status) => (
      <span key={status}>
        <span className={PROJECT_STATUS_META[status].className}>{PROJECT_STATUS_META[status].label}</span>{' '}
        <span className="font-mono font-semibold text-white tabular-nums">{summary.statusCounts[status]}</span> 个
      </span>
    ))}
  </>
);
