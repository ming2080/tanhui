import { RegisterFormValues } from '../types';
import { AUTH_MODAL_CONFIG } from './authModalConfig';

const { rules } = AUTH_MODAL_CONFIG;

/** 验证码输入占位：演示码由规则推导，与错误文案同源 */
export const verifyCodePlaceholder = `输入6位验证码 (演示填 ${rules.demoVerifyCode})`;

/** 新密码输入占位：长度区间由规则推导，与校验口径同源 */
export const newPasswordPlaceholder = `${rules.passwordMinLength}-${rules.passwordMaxLength}位字符，包含英文字母与数字`;

/** 机构入驻校验：通过返回空串，否则返回首条错误文案 */
export function validateRegisterForm(values: RegisterFormValues): string {
  if (!values.orgName.trim()) {
    return '请填写单位或机构全称';
  }
  if (values.creditCode.trim().length < rules.creditCodeMinLength) {
    return '请填写有效的统一社会信用代码（18位）';
  }
  if (!values.contactName.trim() || !values.contactPhone.trim()) {
    return '请填写指定碳核算联系人与电话';
  }
  return '';
}

/** 找回密码-账号校验（发送验证码与下一步共用，文案按场景区分） */
export function validateForgotAccount(account: string, forSendCode: boolean): string {
  if (account.trim()) return '';
  return forSendCode
    ? '请输入注册手机号或统一社会信用代码绑定邮箱'
    : '请输入账号凭证';
}

/** 找回密码-验证码校验：最小长度与演示码提示均由规则推导 */
export function validateVerifyCode(verifyCode: string): string {
  if (verifyCode.trim().length >= rules.verifyCodeMinLength) return '';
  return `请输入有效的安全验证码（测试可填 ${rules.demoVerifyCode}）`;
}

/** 找回密码-新密码校验：长度区间与字母+数字组合与占位提示同源 */
export function validateNewPassword(newPassword: string, confirmPassword: string): string {
  const inRange =
    newPassword.length >= rules.passwordMinLength &&
    newPassword.length <= rules.passwordMaxLength;
  const hasLetterAndDigit = /[A-Za-z]/.test(newPassword) && /\d/.test(newPassword);
  if (!inRange || !hasLetterAndDigit) {
    return `新密码长度须为${rules.passwordMinLength}-${rules.passwordMaxLength}位，且需包含字母与数字组合`;
  }
  if (newPassword !== confirmPassword) {
    return '两次输入的密码不一致，请重新检查';
  }
  return '';
}
