import { AuthModalConfig } from '../types';

/**
 * 登录弹窗组配置：机构入驻、找回密码、服务协议三弹窗的文案、字段清单、
 * 步骤/条款清单与校验阈值统一在此维护，组件只负责渲染与状态流转。
 * 验证码/密码占位提示由 rules 中的阈值推导（见 authValidation 的提示函数），
 * 修改阈值后占位、错误文案与校验口径自动跟随，不再各处写死。
 */
export const AUTH_MODAL_CONFIG: AuthModalConfig = {
  rules: {
    creditCodeMinLength: 10,
    verifyCodeMinLength: 4,
    demoVerifyCode: '8888',
    passwordMinLength: 8,
    passwordMaxLength: 20,
    codeCountdownSeconds: 60,
    registerSubmitDelayMs: 900,
  },
  register: {
    title: '申请接入 / 机构碳汇资质审核',
    notice:
      '根据《碳汇计量监测与交易合规守则》，政企机构入驻需经国家双碳数据中心初审，提交后将分配临时测试账号（2小时内开通）。',
    roleLabel: '机构类型 / 准入业务角色',
    submitLabel: '提交入驻申请',
    submittingLabel: '正在校验提交中...',
    fields: [
      {
        key: 'orgName',
        label: '机构全称（与营业执照/法人证书一致）',
        placeholder: '例如: 国家能源集团林业碳资产事业部',
        type: 'text',
      },
      {
        key: 'creditCode',
        label: '统一社会信用代码 (USCC)',
        placeholder: '18位法人信用代码，例如: 91110000MA01XXXX',
        type: 'text',
        mono: true,
      },
      {
        key: 'contactName',
        label: '业务对接责任人',
        placeholder: '姓名',
        type: 'text',
        half: true,
      },
      {
        key: 'contactPhone',
        label: '联系电话 / 手机',
        placeholder: '11位手机号',
        type: 'tel',
        half: true,
      },
      {
        key: 'areaDesc',
        label: '拟入驻碳汇项目类型或履约意向（选填）',
        placeholder: '例如: 华北落叶松林下增汇 / 胶东半岛海草床蓝碳示范',
        type: 'text',
      },
    ],
  },
  forgot: {
    title: '重置安全凭证 / 找回密码',
    steps: [
      { step: 1, label: '身份校验' },
      { step: 2, label: '验证码核验' },
      { step: 3, label: '设置新凭证' },
    ],
    accountLabel: '输入注册手机号或机构管理邮箱',
    accountPlaceholder: '例如: admin@ecocarbon.cn 或 13800108866',
    codeSentLabel: '已向 {account} 发送动态验证码',
    getCodeLabel: '获取验证码',
    resendLabel: '{seconds}s 后重发',
    prevLabel: '上一步',
    nextLabel: '下一步：安全验证',
    verifyLabel: '核验通过',
    newPasswordLabel: '设置新登录密码',
    confirmPasswordLabel: '确认新密码',
    confirmPasswordPlaceholder: '再次输入以确认',
    finishLabel: '确认重置并登录',
  },
  terms: {
    title: '平台服务协议与碳汇数据安全保密承诺',
    noticeTitle: '国家双碳大数据主权与地理空间安全说明',
    noticeBody:
      '本平台涉及重点生态功能区林权斑块、高分遥感光谱反演及温室气体减排凭证等敏感信息，受《中华人民共和国数据安全法》及《温室气体自愿减排交易管理办法》严格保护。',
    closeLabel: '关闭',
    acceptLabel: '我已阅读并同意',
    sections: [
      {
        title: '用户资质与真实性承诺',
        body: '登录本系统的机构用户须具备合法的统一社会信用代码，包括林业碳汇开发主体、第三方MRV核查认证机构、重点排放履约单位或相关生态主管机关。严禁借用、转让或伪造授权账户访问碳核算后台。',
      },
      {
        title: '碳汇样地测量与防重计（Anti-Double-Counting）责任',
        body: '所有录入系统的通量观测数据、样地木材蓄积量及遥感NDVI估算值，必须与实地林权档案保持一致。系统内置防重计电子指纹审计，对任何重复申报同一地理网格CCER额度的违规行为保留上报国家监管部门的权利。',
      },
      {
        title: 'CA证书电子签章与法律效力',
        body: '核查机构与交易方在平台上完成的减排量复核结论与资产划转指令均采用符合国家密码管理局标准的GM/T商用密码算法签名，具有同纸质公章同等的不可抵赖性与法律效力。',
      },
    ],
  },
};

/** 空的机构入驻表单值：由字段清单推导，增删字段后自动跟随 */
export const EMPTY_REGISTER_VALUES = Object.fromEntries(
  AUTH_MODAL_CONFIG.register.fields.map((field) => [field.key, '']),
) as Record<(typeof AUTH_MODAL_CONFIG.register.fields)[number]['key'], string>;
