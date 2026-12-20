import React, { useEffect, useState } from 'react';
import { KeyRound, Mail, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { AUTH_MODAL_CONFIG } from '../data/authModalConfig';
import {
  newPasswordPlaceholder,
  validateForgotAccount,
  validateNewPassword,
  validateVerifyCode,
  verifyCodePlaceholder,
} from '../data/authValidation';
import { AuthErrorBanner, AuthModalShell } from './AuthModalShell';
import { AuthFormField } from './AuthFormField';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const { forgot, rules } = AUTH_MODAL_CONFIG;

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [account, setAccount] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  // 验证码倒计时：由 countdown 状态驱动，归零或卸载时自动清理定时器
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((prev) => Math.max(prev - 1, 0)), 1000);
    return () => clearInterval(timer);
  }, [countdown > 0]);

  if (!isOpen) return null;

  const handleSendCode = () => {
    const error = validateForgotAccount(account, true);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg('');
    setCountdown(rules.codeCountdownSeconds);
  };

  const handleNextStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateForgotAccount(account, false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleNextStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateVerifyCode(verifyCode);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleFinishReset = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateNewPassword(newPassword, confirmPassword);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setErrorMsg('');
    onSuccess();
    onClose();
  };

  return (
    <AuthModalShell
      title={forgot.title}
      icon={<KeyRound className="w-5 h-5 text-emerald-400" />}
      onClose={onClose}
      containerClassName="max-w-md"
    >
      {/* Progress steps：步骤清单来自配置，序号与箭头由顺序推导 */}
      <div className="px-6 py-3 bg-slate-950/40 border-b border-slate-900 flex items-center justify-between text-xs text-slate-400">
        {forgot.steps.map((item, index) => (
          <React.Fragment key={item.step}>
            {index > 0 && <span>→</span>}
            <span className={step >= item.step ? 'text-emerald-400 font-semibold' : ''}>
              {item.step}. {item.label}
            </span>
          </React.Fragment>
        ))}
      </div>

      <div className="p-6">
        <AuthErrorBanner message={errorMsg} className="mb-4" />

        {step === 1 && (
          <form onSubmit={handleNextStep1} className="space-y-4">
            <AuthFormField
              compact
              label={forgot.accountLabel}
              value={account}
              onChange={setAccount}
              placeholder={forgot.accountPlaceholder}
              icon={
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              }
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors"
            >
              {forgot.nextLabel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleNextStep2} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                {forgot.codeSentLabel.replace('{account}', account)}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  placeholder={verifyCodePlaceholder}
                  className="flex-1 px-3 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-lg text-xs text-white focus:outline-none focus:border-emerald-500 font-mono tracking-widest text-center"
                />
                <button
                  type="button"
                  onClick={handleSendCode}
                  disabled={countdown > 0}
                  className="px-3 py-2.5 text-xs bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 rounded-lg whitespace-nowrap"
                >
                  {countdown > 0
                    ? forgot.resendLabel.replace('{seconds}', String(countdown))
                    : forgot.getCodeLabel}
                </button>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {forgot.prevLabel}
              </button>
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                {forgot.verifyLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleFinishReset} className="space-y-4">
            <AuthFormField
              compact
              type="password"
              label={forgot.newPasswordLabel}
              value={newPassword}
              onChange={setNewPassword}
              placeholder={newPasswordPlaceholder}
            />
            <AuthFormField
              compact
              type="password"
              label={forgot.confirmPasswordLabel}
              value={confirmPassword}
              onChange={setConfirmPassword}
              placeholder={forgot.confirmPasswordPlaceholder}
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition-colors shadow-lg shadow-emerald-950/40"
            >
              <CheckCircle2 className="w-4 h-4" />
              {forgot.finishLabel}
            </button>
          </form>
        )}
      </div>
    </AuthModalShell>
  );
};
