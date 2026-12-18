import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SETTINGS_PAGE_SIZE_OPTIONS,
  buildSettingsPageNumbers,
  calcSettingsPagination,
} from '../data/settingsPagination';

interface SettingsPaginationProps {
  /** 当前筛选后的总条数（树形页签为根节点数，与表格分页口径一致） */
  total: number;
  page: number;
  pageSize: number;
  jumpPage: string;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onJumpPageChange: (value: string) => void;
}

/**
 * 系统设置四页签共用分页栏：总条数、总页数、页码按钮与跳转上限
 * 均由当前筛选结果推导，不再写死条数与尾页。
 */
export const SettingsPagination: React.FC<SettingsPaginationProps> = ({
  total,
  page,
  pageSize,
  jumpPage,
  onPageChange,
  onPageSizeChange,
  onJumpPageChange,
}) => {
  const summary = calcSettingsPagination(total, page, pageSize);
  const pageNumbers = buildSettingsPageNumbers(summary.currentPage, summary.totalPages);

  const handleJump = () => {
    const target = parseInt(jumpPage, 10);
    if (!isNaN(target) && target >= 1 && target <= summary.totalPages) {
      onPageChange(target);
      onJumpPageChange('');
    }
  };

  const pageButtonClass = (active: boolean) =>
    `w-7 h-7 rounded text-xs font-mono font-medium transition-all cursor-pointer ${
      active
        ? 'bg-[#00c88c] text-slate-950 font-bold shadow-xs'
        : 'border border-[#18284c] bg-[#060c1d] text-slate-300 hover:bg-[#0c1833] hover:border-emerald-600'
    }`;

  return (
    <div className="mt-4 pt-3 border-t border-[#18284c] flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 font-sans">
      <div className="flex items-center gap-2">
        <span>
          共 <strong className="text-emerald-400 font-mono font-bold">{summary.total}</strong> 条数据
        </span>
        <span className="flex items-center gap-1 text-slate-400">
          每页
          <select
            aria-label="每页显示条数"
            value={summary.pageSize}
            onChange={(e) => {
              onPageSizeChange(Number(e.target.value));
              onPageChange(1);
            }}
            className="bg-[#060c1d] border border-[#18284c] rounded px-1.5 py-0.5 text-slate-200 font-mono text-xs outline-hidden cursor-pointer"
          >
            {SETTINGS_PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          条
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, summary.currentPage - 1))}
          disabled={summary.currentPage === 1}
          className="w-7 h-7 rounded border border-[#18284c] bg-[#060c1d] hover:bg-[#0c1833] disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          title="上一页"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {pageNumbers.map((num, idx) =>
          num === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="px-1 text-slate-500 font-mono">
              ...
            </span>
          ) : (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              className={pageButtonClass(summary.currentPage === num)}
            >
              {num}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(summary.totalPages, summary.currentPage + 1))}
          disabled={summary.currentPage === summary.totalPages}
          className="w-7 h-7 rounded border border-[#18284c] bg-[#060c1d] hover:bg-[#0c1833] disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          title="下一页"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5 ml-2">
          <span>跳转</span>
          <input
            type="number"
            min={1}
            max={summary.totalPages}
            value={jumpPage}
            onChange={(e) => onJumpPageChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleJump();
            }}
            placeholder={String(summary.currentPage)}
            className="w-10 h-7 bg-[#060c1d] border border-[#18284c] rounded text-center text-slate-200 font-mono text-xs outline-hidden focus:border-[#00c88c]"
          />
          <span>页</span>
          <button
            type="button"
            onClick={handleJump}
            className="px-2 h-7 bg-[#060c1d] hover:bg-[#0c1833] border border-[#18284c] text-slate-300 rounded text-xs transition-colors cursor-pointer"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
};
