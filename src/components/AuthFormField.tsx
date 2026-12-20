import React from 'react';

interface AuthFormFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: 'text' | 'tel' | 'password';
  mono?: boolean;
  icon?: React.ReactNode;
  /** 紧凑版式（找回密码弹窗）与常规版式（入驻弹窗） */
  compact?: boolean;
}

/**
 * 登录弹窗组共用表单字段：标签+输入框一份实现，
 * 入驻字段清单与找回密码各步字段均由此渲染，样式口径保持一致。
 */
export const AuthFormField: React.FC<AuthFormFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  mono = false,
  icon,
  compact = false,
}) => {
  const inputClassName = compact
    ? `w-full ${icon ? 'pl-9 pr-3' : 'px-3'} py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors`
    : `w-full px-3 py-2 bg-slate-900/80 border border-slate-700/80 rounded-lg text-white focus:outline-none focus:border-emerald-500${mono ? ' font-mono' : ''}`;

  const input = (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputClassName}
    />
  );

  return (
    <div>
      <label
        className={
          compact
            ? 'block text-xs font-medium text-slate-300 mb-1.5'
            : 'block text-slate-300 font-medium mb-1'
        }
      >
        {label}
      </label>
      {icon ? (
        <div className="relative">
          {icon}
          {input}
        </div>
      ) : (
        input
      )}
    </div>
  );
};
