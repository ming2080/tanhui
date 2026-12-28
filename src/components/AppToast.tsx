import React from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * 应用外壳共用提示条：登录页与登录后视图共用同一渲染，
 * 消除 App 内两处重复的提示标记，样式与原有完全一致。
 */
export const AppToast: React.FC<{ message: string | null }> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-emerald-950/95 border border-emerald-500/80 rounded-xl text-xs text-emerald-200 shadow-2xl flex items-center gap-2 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-200">
      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
      <span>{message}</span>
    </div>
  );
};
