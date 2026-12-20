import React from 'react';
import { X } from 'lucide-react';

interface AuthModalShellProps {
  title: string;
  icon: React.ReactNode;
  onClose: () => void;
  /** 容器宽度/高度类，如 max-w-lg max-h-[92vh] */
  containerClassName: string;
  children: React.ReactNode;
}

/**
 * 登录弹窗组共用外壳：遮罩、容器、标题栏与关闭按钮三弹窗共用一份，
 * 各弹窗只传标题、图标与内容，避免三处重复维护同一套结构与样式。
 */
export const AuthModalShell: React.FC<AuthModalShellProps> = ({
  title,
  icon,
  onClose,
  containerClassName,
  children,
}) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
    <div
      className={`relative w-full ${containerClassName} bg-[#0b1611] border border-emerald-800/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col`}
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-950/80 bg-slate-900/60">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-base font-semibold text-white">{title}</h3>
        </div>
        <button
          onClick={onClose}
          type="button"
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      {children}
    </div>
  </div>
);

/** 登录弹窗组共用错误提示条：无错误时不渲染 */
export const AuthErrorBanner: React.FC<{ message: string; className?: string }> = ({
  message,
  className = '',
}) =>
  message ? (
    <div
      className={`p-2.5 bg-rose-950/40 border border-rose-800/60 rounded-lg text-xs text-rose-300 ${className}`}
    >
      {message}
    </div>
  ) : null;
