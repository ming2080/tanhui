import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NEUTRAL_PAGE_SIZE_OPTIONS, buildNeutralPageNumbers } from '../data/neutralAnalysis';

interface NeutralPaginationProps {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

/** 碳中和分析分页控件：总条数、页码窗口与尾页均由筛选结果推导，不再写死 2000 条与尾页 20 */
export const NeutralPagination: React.FC<NeutralPaginationProps> = ({
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const [jumpPage, setJumpPage] = useState('');

  const handleJumpPage = () => {
    const p = parseInt(jumpPage, 10);
    if (!isNaN(p) && p >= 1 && p <= totalPages) {
      onPageChange(p);
      setJumpPage('');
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
        <span>共 <strong className="text-emerald-400 font-mono font-bold">{totalItems.toLocaleString()}</strong> 条数据</span>
        <span className="flex items-center gap-1 text-slate-400">
          每页
          <select
            aria-label="每页显示条数"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="bg-[#060c1d] border border-[#18284c] rounded px-1.5 py-0.5 text-slate-200 font-mono text-xs outline-hidden cursor-pointer"
          >
            {NEUTRAL_PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
          条
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="w-7 h-7 rounded border border-[#18284c] bg-[#060c1d] hover:bg-[#0c1833] disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          title="上一页"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {buildNeutralPageNumbers(currentPage, totalPages).map((num, idx) =>
          num === 'ellipsis' ? (
            <span key={`ellipsis-${idx}`} className="px-1 text-slate-500 font-mono">...</span>
          ) : (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              className={pageButtonClass(currentPage === num)}
            >
              {num}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="w-7 h-7 rounded border border-[#18284c] bg-[#060c1d] hover:bg-[#0c1833] disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
          title="下一页"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-1.5 ml-2">
          <span>跳转</span>
          <input
            type="text"
            value={jumpPage}
            onChange={(e) => setJumpPage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleJumpPage()}
            placeholder={String(currentPage)}
            className="w-10 h-7 bg-[#060c1d] border border-[#18284c] rounded text-center text-slate-200 font-mono text-xs outline-hidden focus:border-[#00c88c]"
          />
          <span>页</span>
          <button
            type="button"
            onClick={handleJumpPage}
            className="px-2 h-7 bg-[#060c1d] hover:bg-[#0c1833] border border-[#18284c] text-slate-300 rounded text-xs transition-colors cursor-pointer"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
};
