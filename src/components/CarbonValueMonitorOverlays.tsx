import React from 'react';
import { X } from 'lucide-react';
import {
  MONITOR_DENSITY_BANDS,
  MONITOR_FOREST_DETAIL,
  MONITOR_REGIONS,
  countRegionsInBand,
  densestMonitorRegion,
} from '../data/carbonValueMonitor';

/** 动态监测地图区域标注：名称与碳密度由标注清单渲染，成都市中心监测网格点击打开林详情 */
export const CarbonValueMonitorRegionLabels: React.FC<{ onOpenForestDetail: () => void }> = ({
  onOpenForestDetail,
}) => (
  <>
    {MONITOR_REGIONS.map((region) => (
      <div
        key={region.id}
        className={`absolute ${region.positionClassName} px-4 py-2 border rounded-lg text-xs font-bold backdrop-blur-xs ${region.opensForestDetail ? '' : 'pointer-events-none'} ${region.toneClassName}`}
        onClick={region.opensForestDetail ? onOpenForestDetail : undefined}
      >
        {region.name} ({region.carbonDensity.toFixed(1)} tCO₂e/hm²)
      </div>
    ))}
  </>
);

/** 动态监测碳密度图例：分档计数与最高密度区域由标注清单推导 */
export const CarbonValueMonitorDensityLegend: React.FC = () => {
  const densest = densestMonitorRegion(MONITOR_REGIONS);
  return (
    <div className="absolute bottom-4 left-4 z-20 w-44 bg-slate-950/90 border border-emerald-900/80 rounded-xl p-3 shadow-2xl backdrop-blur-md space-y-2">
      <div className="text-[11px] font-bold text-white mb-1">碳储量密度</div>
      <div className="space-y-1 text-[10px] text-slate-300 font-mono">
        {MONITOR_DENSITY_BANDS.map((band) => {
          const count = countRegionsInBand(MONITOR_REGIONS, band);
          return (
            <div key={band.label} className="flex items-center gap-2">
              <span className={`w-3.5 h-3 border rounded-xs ${band.swatchClassName}`} />
              <span>{band.label}</span>
              {count > 0 && <span className="ml-auto text-emerald-400">{count} 处</span>}
            </div>
          );
        })}
      </div>
      {densest && (
        <div className="pt-1.5 border-t border-emerald-950 text-[10px] text-slate-400 leading-relaxed">
          监测区域 {MONITOR_REGIONS.length} 处，最高为{densest.name}（{densest.carbonDensity.toFixed(1)} tCO₂e/hm²）
        </div>
      )}
    </div>
  );
};

/** 动态监测林详情弹窗：碳密度取自对应区域标注，与地图标注同源 */
export const CarbonValueMonitorForestDetail: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const region = MONITOR_REGIONS.find((item) => item.id === MONITOR_FOREST_DETAIL.regionId);
  return (
    <div className="absolute top-1/2 right-1/4 -translate-y-1/2 z-30 w-80 bg-slate-900/95 border border-emerald-500/50 rounded-xl shadow-2xl backdrop-blur-md overflow-hidden text-xs font-sans">
      <div className="px-4 py-3 bg-slate-950/90 border-b border-emerald-900/80 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-1 h-3.5 bg-emerald-500 rounded-full" />
          <span className="font-bold text-white">林详情</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-white cursor-pointer p-0.5"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-3 text-slate-200">
        <div className="flex items-baseline justify-between border-b border-slate-800 pb-2">
          <span className="text-slate-400">碳储量:</span>
          <span className="font-mono font-bold text-emerald-400">{MONITOR_FOREST_DETAIL.carbonStock} tCO₂e</span>
        </div>

        <div className="flex items-baseline justify-between border-b border-slate-800 pb-2">
          <span className="text-slate-400">碳密度:</span>
          <span className="font-mono text-slate-200">{region ? region.carbonDensity.toFixed(1) : '-'} tCO₂e/hm²</span>
        </div>

        <div className="flex items-baseline justify-between border-b border-slate-800 pb-2">
          <span className="text-slate-400">变化:</span>
          <span className="font-mono text-emerald-400 font-bold">+{MONITOR_FOREST_DETAIL.changePercent.toFixed(1)}% (较去年)</span>
        </div>

        <div className="flex items-baseline justify-between">
          <span className="text-slate-400">主要碳库:</span>
          <span className="font-medium text-slate-200">{MONITOR_FOREST_DETAIL.mainPoolLabel} {MONITOR_FOREST_DETAIL.mainPoolPercent}%</span>
        </div>
      </div>
    </div>
  );
};
