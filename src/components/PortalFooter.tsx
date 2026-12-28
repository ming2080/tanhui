import React from 'react';
import { PORTAL_CONFIG } from '../data/portalConfig';
import type { PortalSummary } from '../types';

interface PortalFooterProps {
  summary: PortalSummary;
}

/**
 * 门户页脚：版权标题由门户配置 title 推导、年份自动适配，
 * 子系统数、状态拆分、功能项与分类数均由模块清单汇总传入，
 * 状态标签与单位取配置 statusLabels，不再在页面里写死文案。
 */
export const PortalFooter: React.FC<PortalFooterProps> = ({ summary }) => {
  const copyrightYear = new Date().getFullYear();
  const labels = PORTAL_CONFIG.statusLabels;
  const statusParts = [
    `${summary.moduleCount} ${labels.moduleUnit}`,
    `${summary.normalCount} ${labels.normal}`,
    ...(summary.activeCount > 0 ? [`${summary.activeCount} ${labels.active}`] : []),
    ...(summary.syncingCount > 0 ? [`${summary.syncingCount} ${labels.syncing}`] : []),
  ];

  return (
    <footer className="relative z-30 py-2.5 px-6 border-t border-blue-950/40 bg-black/40 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-2">
        <span>
          © {copyrightYear} {PORTAL_CONFIG.title}版权所有
        </span>
        <span>·</span>
        <span>{PORTAL_CONFIG.copyrightOwner}</span>
      </div>
      <div className="flex items-center gap-4 text-slate-500 font-mono text-[11px]">
        <span>
          {labels.prefix}: {statusParts.join(' · ')} · {summary.featureCount}{' '}
          {labels.featureUnit} · {summary.categoryCount} {labels.categoryUnit}
        </span>
        <span>{PORTAL_CONFIG.algorithmStandard}</span>
      </div>
    </footer>
  );
};
