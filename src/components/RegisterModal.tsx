import React, { useState } from 'react';
import { Building2, ShieldAlert, Send } from 'lucide-react';
import { USER_ROLES } from '../data/carbonData';
import { AUTH_MODAL_CONFIG, EMPTY_REGISTER_VALUES } from '../data/authModalConfig';
import { validateRegisterForm } from '../data/authValidation';
import { RegisterFieldKey, RegisterFormValues, UserRole } from '../types';
import { AuthErrorBanner, AuthModalShell } from './AuthModalShell';
import { AuthFormField } from './AuthFormField';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orgName: string) => void;
}

const { register, rules } = AUTH_MODAL_CONFIG;

export const RegisterModal: React.FC<RegisterModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [role, setRole] = useState<UserRole>('admin');
  const [values, setValues] = useState<RegisterFormValues>(EMPTY_REGISTER_VALUES);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const updateField = (key: RegisterFieldKey, value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateRegisterForm(values);
    if (error) {
      setErrorMsg(error);
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess(values.orgName.trim());
      onClose();
    }, rules.registerSubmitDelayMs);
  };

  // 字段按配置清单渲染：half 字段两两并排，其余整行
  const fullFields = register.fields.filter((field) => !field.half);
  const halfFields = register.fields.filter((field) => field.half);
  const renderField = (field: (typeof register.fields)[number]) => (
    <AuthFormField
      key={field.key}
      label={field.label}
      value={values[field.key]}
      onChange={(value) => updateField(field.key, value)}
      placeholder={field.placeholder}
      type={field.type}
      mono={field.mono}
    />
  );

  return (
    <AuthModalShell
      title={register.title}
      icon={<Building2 className="w-5 h-5 text-emerald-400" />}
      onClose={onClose}
      containerClassName="max-w-lg max-h-[92vh]"
    >
      <div className="p-6 overflow-y-auto space-y-4">
        <div className="p-3 bg-emerald-950/40 border border-emerald-900/50 rounded-xl text-xs text-emerald-300 flex items-start gap-2">
          <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>{register.notice}</span>
        </div>

        <AuthErrorBanner message={errorMsg} />

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1">
              {register.roleLabel}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {USER_ROLES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    role === r.id
                      ? 'bg-emerald-950/80 border-emerald-500 text-white shadow-sm'
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-semibold text-slate-200">{r.name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate">{r.tag}</div>
                </button>
              ))}
            </div>
          </div>

          {fullFields.slice(0, 2).map(renderField)}

          <div className="grid grid-cols-2 gap-3">{halfFields.map(renderField)}</div>

          {fullFields.slice(2).map(renderField)}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 mt-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-lg font-semibold transition-colors shadow-lg shadow-emerald-950/40"
          >
            {isSubmitting ? (
              <span>{register.submittingLabel}</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                {register.submitLabel}
              </>
            )}
          </button>
        </form>
      </div>
    </AuthModalShell>
  );
};
