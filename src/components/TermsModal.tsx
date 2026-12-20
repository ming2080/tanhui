import React from 'react';
import { ShieldCheck, Lock, FileText, Check } from 'lucide-react';
import { AUTH_MODAL_CONFIG } from '../data/authModalConfig';
import { AuthModalShell } from './AuthModalShell';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
}

const { terms } = AUTH_MODAL_CONFIG;

/** 条款编号：由清单顺序推导，增删条款后自动重排 */
const SECTION_NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, onAccept }) => {
  if (!isOpen) return null;

  return (
    <AuthModalShell
      title={terms.title}
      icon={<ShieldCheck className="w-5 h-5 text-emerald-400" />}
      onClose={onClose}
      containerClassName="max-w-2xl max-h-[90vh]"
    >
      <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-300 leading-relaxed font-sans">
        <div className="p-3.5 bg-emerald-950/40 border border-emerald-900/50 rounded-xl text-emerald-300 flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-emerald-200 mb-0.5">{terms.noticeTitle}</p>
            <p className="text-[11px] text-emerald-300/80">{terms.noticeBody}</p>
          </div>
        </div>

        {terms.sections.map((section, index) => (
          <div key={section.title}>
            <h4 className="font-semibold text-white text-sm mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-emerald-400" />
              {SECTION_NUMERALS[index] ?? index + 1}、 {section.title}
            </h4>
            <p>{section.body}</p>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-emerald-950/80 bg-slate-900/40">
        <button
          onClick={onClose}
          type="button"
          className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          {terms.closeLabel}
        </button>
        <button
          onClick={() => {
            onAccept();
            onClose();
          }}
          type="button"
          className="flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors shadow-md shadow-emerald-950/50"
        >
          <Check className="w-4 h-4" />
          {terms.acceptLabel}
        </button>
      </div>
    </AuthModalShell>
  );
};
