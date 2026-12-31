export type AuthMode = 'password' | 'sms' | 'qrcode' | 'ca';

export type UserRole = 'admin' | 'auditor' | 'trader' | 'regulator';

export interface UserRoleInfo {
  id: UserRole;
  name: string;
  nameEn: string;
  tag: string;
  desc: string;
}

export interface DemoAccount {
  role: UserRole;
  roleName: string;
  username: string;
  password: string;
  phone: string;
  avatar: string;
  department: string;
}

export type CarbonProjectCategory = '林业碳汇' | '海洋蓝碳' | '湿地草地' | '退耕还林';

export type CarbonProjectStatus = 'active' | 'verifying' | 'trading';

export interface CarbonProject {
  id: string;
  name: string;
  location: string;
  category: CarbonProjectCategory;
  areaHectares: number;
  annualCO2Sequestration: number; // in tonnes
  ndvIndex: number;
  status: CarbonProjectStatus;
  updateTime: string;
}

/** 总览看板项目分类筛选选项：value 为 'all' 或生态类型，count 为该分类当前项目数，均由项目清单推导 */
export interface ProjectCategoryOption {
  value: 'all' | CarbonProjectCategory;
  label: string;
  count: number;
}

/** 项目资产状态展示元数据：文案与配色类名同源维护，避免各处写死分支 */
export interface ProjectStatusMeta {
  label: string;
  className: string;
}

export interface RealtimeTelemetry {
  co2FluxPPM: number;
  totalForestBiomass: number; // 万吨
  annualReductionTons: number;
  todayIncrementalCO2: number;
  sensorCount: number;
  totalSensorCount: number; // 通量塔总数
  ndviAverage: number;
}

export interface CityStat {
  id: string;
  name: string;
  forestryIncome: number; // 育林活动增收金额 (万元)
  socialIncome: number; // 社会增收金额 (万元)
  forestryArea: number; // 闲散林地育林面积 (亩)
  socialArea: number; // 社会增收面积 (万元/亩)
  growthRate: string; // 环比增长率
  color: string; // 地图分层设色
  mapPath: string; // SVG 轮廓路径
  labelX: number;
  labelY: number;
}

export type RevenueMapMetric = 'socialIncome' | 'forestryIncome' | 'forestryArea';

/** 增收统计双系列图表指标：按增收金额或按面积，图例与单位由同一选项配置推导 */
export type RevenueBarMetric = 'income' | 'area';

/** 增收统计参保区域图表样式 */
export type RevenueChartStyle = 'area' | 'horizontal' | 'bar';

/** 增收统计汇总：四个 KPI 总数与平均环比增长率均由当前筛选命中的行政区划计算 */
export interface RevenueSummary {
  totalForestryArea: number;
  totalSocialArea: number;
  totalForestryIncome: number;
  totalSocialIncome: number;
  avgGrowthRate: number;
}

/** 总览看板项目清单筛选汇总：项目数、合计面积、年固碳量与平均 NDVI 均由当前筛选后的项目列表计算 */
export interface ProjectListSummary {
  projectCount: number; // 当前筛选项目数
  totalAreaHectares: number; // 合计核定面积（公顷）
  totalAnnualSequestration: number; // 合计年固碳量（tCO₂e）
  avgNdvi: number; // 平均遥感 NDVI 指数（保留 3 位小数）
  statusCounts: Record<CarbonProjectStatus, number>; // 筛选后各资产状态项目数
}

/** 总览看板项目资产状态筛选选项：value 为 'all' 或资产状态，count 由项目清单推导 */
export interface ProjectStatusOption {
  value: 'all' | CarbonProjectStatus;
  label: string;
  count: number;
}

/** 总览看板项目清单排序方式：默认顺序或按面积、年固碳量、NDVI 从高到低 */
export type ProjectSortKey = 'default' | 'area' | 'sequestration' | 'ndvi';

export interface ProjectSortOption {
  value: ProjectSortKey;
  label: string;
}

/** 24 小时通量曲线逐小时记录：整点小时与净碳交换量（µmol·m⁻²·s⁻¹，负值代表光合吸收） */
export interface HourlyFluxPoint {
  hour: number; // 0–23 整点
  flux: number; // NEE，µmol·m⁻²·s⁻¹
}

/** 24 小时通量曲线汇总：当前整点通量、日间峰值吸收与夜间平均释放均由通量序列计算 */
export interface HourlyFluxSummary {
  currentHour: number; // 当前整点小时
  currentFlux: number; // 当前整点通量
  peakAbsorption: number; // 日间最小通量（吸收峰值）
  nightAvgRelease: number; // 夜间通量均值
}

/** 图表坐标轴刻度：最大值与刻度值均由当前图表数据计算得出 */
export interface ChartAxisScale {
  max: number; // 轴最大值（已向上取整到整齐刻度）
  ticks: number[]; // 刻度值（档数与顺序由各图表决定）
}

export type CarbonPriceType = '市场价' | '指导价' | '挂牌价' | '协议价';
export type CarbonMarketSource = '全国碳市场' | '北京绿交所' | '广东碳汇市场' | 'CCER' | '海峡股权交易中心' | '四川碳交所' | '重庆碳交所';
export type ForestType = '乔木林' | '杉木林' | '阔叶林' | '针阔混交林';
export type SinkCertStatus = '待审定' | '已核证' | '已签发';

export interface CarbonPriceRecord {
  id: string;
  priceNo: string;
  priceType: CarbonPriceType;
  marketSource: CarbonMarketSource;
  unitPrice: number; // 元/tCO2e
  priceDate: string;
  dataSource: '交易所API' | '人工录入' | '国家监测网';
  status: '生效中' | '已过期';
  gatherTime: string;
  isDefault?: boolean;
}

/** 碳汇质量评估单个维度的得分与等级 */
export interface QualityDimensionScore {
  score: number; // 维度得分（0–100）
  grade: string; // 维度等级（如 A+、A、A-、B+）
}

export type QualityDimensionKey =
  | 'authenticity' // 真实性
  | 'additionality' // 额外性
  | 'permanence' // 永久性
  | 'consistency' // 一致性
  | 'completeness'; // 完整性

/** 碳汇质量评估五个核心维度的得分 */
export type QualityDimensions = Record<QualityDimensionKey, QualityDimensionScore>;

/** 碳汇评估页：单情景测算明细（总碳汇量由年均碳汇量与年限推导，不再随记录写死） */
export interface AssessmentScenarioDetail {
  priceDesc: string; // 碳价说明
  annualSink: number; // 年均碳汇量 (tCO2e)
  years: number; // 测算年限 (年)
  totalValueWan: number; // 总价值 (万元)
  irr: number; // IRR (%)
  npvWan: number; // NPV (万元)
  paybackYears: number; // 投资回收期 (年)
}

/** 碳汇评估页：预置评估项目（质量五维得分与价值指标，综合得分/等级由维度推导） */
export interface AssessmentProjectOption {
  id: string;
  name: string;
  district: string;
  enterprise: string;
  projectType: string;
  treeSpecies: string;
  areaMu: number; // 林业面积 (亩)
  dimensions: QualityDimensions;
  valueMetrics: {
    totalCarbonStock: number; // 碳汇总量 (tCO₂e)
    currentValueWan: number; // 当前价值 (万元)
    annualValueWan: number; // 年均价值 (万元/年)
    carbonPrice: number; // 碳价 (元/tCO₂e)
    irr: number; // IRR (%)
    npvWan: number; // NPV (万元)
    paybackYears: number; // 投资回收期 (年)
    scenarios: {
      conservative: AssessmentScenarioDetail;
      baseline: AssessmentScenarioDetail;
      optimistic: AssessmentScenarioDetail;
    };
  };
}

/** 碳汇评估页：敏感性分析单变量（方块数与排序由影响度推导，不再随记录写死） */
export interface SensitivityVariable {
  id: string; // 变量标识（如 carbonPrice / sinkVolume / discountRate / climateRisk）
  name: string; // 变量名称（如 碳价 / 碳汇量 / 贴现率 / 气候风险）
  impactPercent: number; // 影响度 (%)
}

/** 生态系统碳储量层级构成：单层碳储量（动态监测页“碳储量分布图”） */
export interface EcosystemCarbonStockLayer {
  id: string; // 层级标识（如 arbor / bamboo / shrub）
  name: string; // 层级名称（如 乔木林 / 竹林生态 / 灌木与草地）
  shortName: string; // 层级简称（如 乔木林 / 竹林 / 灌草）
  value: number; // 碳储量 (tCO₂e)
}

/** 一张图碳排放页：六大分类构成记录（占比由类值占排放总量计算，不再随记录写死） */
export interface EmissionCategory {
  id: string; // 分类标识（如 enterprise / sector / cities / units / dept / other）
  name: string; // 分类名称（如 重点企业 / 重点领域 / 重点地市 / 重点单位 / 责任部门 / 其他排放）
  value: number; // 排放量（万吨）
  color: string; // 分类主色
  bg: string; // 分类背景色类名
}

/** 碳汇交易系统：企业入驻记录 */
export interface EnterpriseRecord {
  id: string;
  district: string;
  enterpriseName: string;
  address: string;
  identity: '受让' | '出让' | '受让方' | '出让方' | string;
  tradableVolume: number; // 吨
  unitPrice: number; // 元/吨
  contact: string;
  onboardingTime: string;
  licenseName?: string;
  remark?: string;
}

/** 碳汇交易系统：供应挂牌记录 */
export interface SupplyRecord {
  id: string;
  year: string;
  district: string;
  enterpriseName: string;
  supplyVolume: number;
  unitPrice: number;
  tradedVolume: number;
  onboardingTime: string;
}

/** 碳汇交易系统：需求意向记录 */
export interface DemandRecord {
  id: string;
  year: string;
  district: string;
  enterpriseName: string;
  demandVolume: number;
  unitPrice: number;
  tradedVolume: number;
  onboardingTime: string;
}

/** 碳汇交易系统：交易记录 */
export interface TradingRecord {
  id: string;
  year: string;
  supplyDistrict: string;
  supplyEnterpriseName: string;
  demandDistrict: string;
  demandEnterpriseName: string;
  tradingVolume: number;
  unitPrice: number;
  tradingTime: string;
}

/** 交易记录页签统计摘要：笔数、累计交易量、累计交易额与加权平均单价均由交易记录计算 */
export interface TradingSummary {
  tradeCount: number;
  totalVolume: number; // 吨
  totalAmount: number; // 元
  weightedAvgPrice: number; // 元/吨
}

/** 企业入驻页签统计摘要：入驻数按身份拆分，可交易总量为各企业可交易量之和 */
export interface EnterpriseSummary {
  enterpriseCount: number;
  sellerCount: number;
  buyerCount: number;
  totalTradableVolume: number; // 吨
}

/** 供应挂牌页签统计摘要：成交率为已成交量占供应总量 */
export interface SupplySummary {
  supplyCount: number;
  totalSupplyVolume: number; // 吨
  totalTradedVolume: number; // 吨
  tradeRate: number; // %
}

/** 需求意向页签统计摘要：成交率为已成交量占需求总量 */
export interface DemandSummary {
  demandCount: number;
  totalDemandVolume: number; // 吨
  totalTradedVolume: number; // 吨
  tradeRate: number; // %
}

/** 碳汇交易系统筛选下拉选项：值、文案与当前记录条数均由记录推导 */
export interface TradingFilterOption {
  value: string;
  label: string;
  count: number;
}

/** 碳达峰管控各地市进度排名记录 */
export interface PeakControlRankingItem {
  rank: number;
  city: string;
  progress: number; // 进度百分比 (如 93 代表 93%)
  tag: string;
  targetLimit: number; // 达峰目标限额 (万吨)
  actualControl: number; // 2026实际管控量 (万吨)
  reductionRate: string; // 减排同比
  expectedPeakYear: string; // 预计达峰窗口
  status: '超前推进' | '达标在控' | '重点监管';
  updatedAt: string;
}

/** 碳达峰管控各地达峰情况：地市预测达峰与实际排放 */
export interface CityPeakData {
  city: string;
  predicted: number; // 预测达峰 (万吨)
  actual: number; // 实际排放 (万吨)
}

/** 碳达峰重点行业指标：仪表盘数值与量程 */
export interface SectorGauge {
  id: string;
  name: string;
  value: number; // 万吨
  max: number;
  color: string;
  trackColor: string;
  changeRate: string;
  trend: 'up' | 'down';
}

/** 全年碳排放月度序列：重点企业 / 重点行业 / 重点领域 */
export interface MonthlyEmission {
  month: string;
  enterprise: number; // 重点企业 (万吨)
  industry: number; // 重点行业 (万吨)
  sector: number; // 重点领域 (万吨)
  isPending?: boolean; // 未到期标志 (数据全为0，不呈现柱状图)
}

/** 碳金融：贷款产品 */
export interface LoanProduct {
  id: string;
  bankName: string; // 所属金融机构
  productName: string; // 贷款产品
  productType: string; // 产品类型: 质押贷, 信用贷, 抵押贷
  interestRate: number; // 贷款利率(%)
  loanTermYears: number; // 贷款期限(年)
  maxLoanAmount: number; // 最大贷款金额(元)
  disbursedAmount: number; // 已放款金额(元)
  repaymentMethod: string; // 还款方式: 等额本金, 等额本息, 先息后本, 按期还本付息, 一次性还本付息
  publishDate: string; // 发布日期 (2026年10月份近期降序)
  description?: string;
}

/** 碳金融：申贷记录 */
export interface LoanServiceApplication {
  id: string;
  region: string; // 所属行政区划
  companyName: string; // 申贷企业
  creditCode?: string; // 统一社会信用代码
  legalPerson?: string; // 法定代表人
  legalPersonId?: string; // 法人证件号
  idCard?: string; // 身份证号码
  productName: string; // 贷款产品
  bankName: string; // 承办金融机构
  interestRate?: number; // 授信利率
  applyAmount: number; // 申贷金额(元)
  loanTermYears: number; // 贷款年限
  status: '待审核' | '审核中' | '审批通过' | '待放款' | '已放款' | '已结清' | '已驳回'; // 申贷状态
  applyDate: string; // 申贷时间 (2026年10月份近期降序)
  disbursedAmount: number; // 已放款金额(元)
  repaymentMethod: string; // 还款方式
  contactPerson?: string; // 联系人
  contactPhone?: string; // 联系电话
  pledgeCarbonVolume?: number; // 质押固碳量(吨)
  attachmentName?: string; // 附件材料
  description?: string;
}

/** 碳金融筛选下拉选项：取值、展示文案与当前记录条数均由当前记录推导 */
export interface CarbonFinanceFilterOption {
  value: string; // 筛选值（记录原值）
  label: string; // 展示文案
  count: number; // 当前记录中该取值的条数
}

/** 碳金融总览申贷审核统计：四类状态笔数与占比均由申贷记录计算 */
export interface LoanAuditBreakdown {
  totalCount: number; // 申贷总笔数
  approvedCount: number; // 审批通过（含审批通过/待放款/已放款/已结清）
  reviewingCount: number; // 审核中
  pendingCount: number; // 待审核
  rejectedCount: number; // 已驳回
  approvedRate: number; // 审批通过占比 (%)
  reviewingRate: number; // 审核中占比 (%)
  pendingRate: number; // 待审核占比 (%)
  rejectedRate: number; // 已驳回占比 (%)
}

/** 碳金融总览产品类型放款占比：已放款金额按贷款产品类型汇总 */
export interface ProductDisbursementShare {
  productType: string; // 产品类型: 质押贷 / 信用贷 / 抵押贷
  disbursedAmount: number; // 已放款金额（元）
  shareRate: number; // 占放款总额 (%)
}

/** 承办金融机构放款贡献排行：按已放款金额降序，仅含已放款银行 */
export interface BankDisbursementRank {
  rank: number;
  bankName: string; // 承办金融机构
  productName: string; // 核心产品（该行已放款金额最大的一笔申贷产品）
  disbursedAmount: number; // 累计放款（元）
}

/** 碳金融参保统计月度时间点：参保金额与参保企业数同源，环比增速为展示口径 */
export interface InsuranceTimePoint {
  month: string; // 月份简写：25-11
  fullDate: string; // 月份全称：2025年11月
  amount: number; // 当月参保金额（万元）
  companies: number; // 当月参保企业数（家）
  growth: string; // 环比增速：首月为“基准”
}

/** 门户子系统汇总：总数、状态拆分、功能项与分类数均由门户模块清单计算 */
export interface PortalSummary {
  moduleCount: number; // 子系统总数
  normalCount: number; // 正常运行数
  activeCount: number; // 活跃运行数
  syncingCount: number; // 同步中数
  featureCount: number; // 功能项总数
  categoryCount: number; // 分类总数
}

/** 门户子系统图标键：与模块清单 iconName 对应，由图标组件映射到 lucide 图标，未知键回退默认图标 */
export type PortalIconName =
  | 'Globe'
  | 'Code'
  | 'Calculator'
  | 'Trees'
  | 'Coins'
  | 'FileCheck'
  | 'Handshake'
  | 'Settings';

/** 门户页脚状态文案：各状态标签与单位同源维护，数字仍由模块清单汇总推导 */
export interface PortalStatusLabels {
  prefix: string; // 状态前缀，如“系统状态”
  moduleUnit: string; // 子系统单位
  normal: string; // 正常状态标签
  active: string; // 活跃状态标签
  syncing: string; // 同步中状态标签
  featureUnit: string; // 功能项单位
  categoryUnit: string; // 分类单位
}

/** 门户页配置：标题、顶栏与页脚文案、时钟与弧形布局参数统一在此维护，组件只负责渲染 */
export interface PortalConfig {
  title: string; // 门户主标题，页脚版权文案由此推导
  gridStatusText: string; // 顶栏时钟右侧联通状态文案
  welcomePrefix: string; // 顶栏欢迎语前缀
  fallbackUsername: string; // 用户名为空时的兜底展示
  logoutLabel: string; // 退出按钮文案
  logoutTitle: string; // 退出按钮悬停提示
  moduleTooltip: string; // 子系统节点悬停提示
  centerCubeLabel: string; // 中央数据中枢立方体标签
  copyrightOwner: string; // 页脚版权归属机构
  algorithmStandard: string; // 页脚算法标准文案
  clockFallback: string; // 时钟首帧未就绪时的占位文案
  clockIntervalMs: number; // 时钟刷新间隔（毫秒）
  arcStepPx: number; // 子系统弧形布局每档纵向偏移（像素）
  statusLabels: PortalStatusLabels;
}

/** 登录页展示特性胶囊：图标键由组件映射到 lucide 图标 */
export interface LoginShowcaseFeature {
  icon: 'activity' | 'layers' | 'cpu';
  label: string;
  iconClass: string; // 图标颜色类
}

/** 登录页配置：文案、默认账号与兜底身份均由数据模块统一维护 */
export interface LoginConfig {
  channelBadge: string; // 安全认证通道徽章
  title: string; // 登录卡标题
  subtitle: string; // 登录卡副标题
  usernameLabel: string;
  passwordLabel: string;
  forgotPasswordLabel: string;
  rememberLabel: string;
  submitLabel: string;
  submittingLabel: string;
  securityNote: string; // 卡片底部安全说明
  defaultUsername: string; // 默认填充账号，占位提示与一键重置文案由此推导
  defaultPassword: string;
  fallbackRole: UserRole; // 未匹配演示账号时的兜底角色
  fallbackRoleName: string;
  fallbackDepartment: string;
  authDelayMs: number; // 模拟验证耗时（毫秒）
  platformName: string; // 左侧展示区平台名
  onlineBadge: string; // 左侧展示区在线徽章
  engineBadge: string; // 左侧展示区引擎徽章
  systemTitle: string; // 左侧展示区系统标题
  systemDescription: string; // 左侧展示区系统简介
  showcaseFeatures: LoginShowcaseFeature[];
}

/** 项目开发-申报项目类型（新建表单与申报筛选共用词表） */
export type DeclarationProjectType =
  | '造林碳汇'
  | '森林经营碳汇'
  | '湿地保护与恢复'
  | '经济林碳汇'
  | '毛竹林增汇'
  | '草原改良碳汇';

/** 项目开发-申报审核生命周期状态 */
export type DeclarationProjectStatus =
  | 'pending_review'
  | 'field_survey'
  | 'expert_review'
  | 'public_filing'
  | 'quota_issued'
  | 'need_revision';

/** 项目开发-监测审核状态 */
export type MonitoringProjectStatus = 'collecting' | 'verifying' | 'passed' | 'revision';

/** 项目开发-减排核定状态 */
export type ReductionAuditStatus =
  | 'pending'
  | 'not_passed'
  | 'passed'
  | 'third_party'
  | 'publicity'
  | 'ndrc_approved';

/** 项目开发筛选下拉选项：取值、文案与当前条数均由记录推导 */
export interface ProjectDevFilterOption {
  value: string;
  label: string;
  count: number;
}

/** 系统设置分页汇总：总条数、总页数与当前页区间均由筛选后记录数推导 */
export interface SettingsPaginationSummary {
  total: number; // 当前筛选后的总条数（树形页签为根节点数）
  pageSize: number; // 每页条数
  totalPages: number; // 总页数（至少 1 页）
  currentPage: number; // 钳制在 [1, totalPages] 内的当前页
  startIndex: number; // 当前页起始下标（0 基，序号偏移）
  endIndex: number; // 当前页结束下标（不含）
}

/** 系统设置页码按钮：具体页码或省略号占位 */
export type SettingsPageNumber = number | 'ellipsis';

/** 登录弹窗组-机构入驻表单字段键 */
export type RegisterFieldKey =
  | 'orgName'
  | 'creditCode'
  | 'contactName'
  | 'contactPhone'
  | 'areaDesc';

/** 登录弹窗组-机构入驻表单值，字段键与配置清单一一对应 */
export type RegisterFormValues = Record<RegisterFieldKey, string>;

/** 登录弹窗组-表单字段配置：标签、占位与布局由配置模块统一维护 */
export interface AuthModalField {
  key: RegisterFieldKey;
  label: string;
  placeholder: string;
  type: 'text' | 'tel';
  mono?: boolean; // 等宽字体（信用代码等）
  half?: boolean; // 与相邻字段并排半宽（联系人/电话）
}

/** 登录弹窗组-找回密码步骤：序号由清单顺序推导 */
export interface ForgotPasswordStep {
  step: 1 | 2 | 3;
  label: string;
}

/** 登录弹窗组-协议条款：编号由清单顺序推导 */
export interface TermsSection {
  title: string;
  body: string;
}

/** 登录弹窗组-校验规则：占位提示、错误文案与校验函数共用同一组阈值 */
export interface AuthValidationRules {
  creditCodeMinLength: number;
  verifyCodeMinLength: number;
  demoVerifyCode: string;
  passwordMinLength: number;
  passwordMaxLength: number;
  codeCountdownSeconds: number;
  registerSubmitDelayMs: number;
}

/** 登录弹窗组配置：注册/找回密码/协议三弹窗的文案与规则统一维护 */
export interface AuthModalConfig {
  rules: AuthValidationRules;
  register: {
    title: string;
    notice: string;
    roleLabel: string;
    submitLabel: string;
    submittingLabel: string;
    fields: AuthModalField[];
  };
  forgot: {
    title: string;
    steps: ForgotPasswordStep[];
    accountLabel: string;
    accountPlaceholder: string;
    codeSentLabel: string; // 含 {account} 占位，渲染时以当前账号替换
    getCodeLabel: string;
    resendLabel: string; // 含 {seconds} 占位，渲染时以剩余秒数替换
    prevLabel: string;
    nextLabel: string;
    verifyLabel: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    finishLabel: string;
  };
  terms: {
    title: string;
    noticeTitle: string;
    noticeBody: string;
    closeLabel: string;
    acceptLabel: string;
    sections: TermsSection[];
  };
}

/** 模块详情-碳汇价值测算树种选项：下拉文案与年固碳系数同源维护 */
export interface TreeSpeciesOption {
  value: string;
  label: string;
  growthFactor: number; // 吨 CO₂e / 公顷·年
}

/** 模块详情-碳汇价值测算结果：年固碳量与年度现值由同一组输入推导 */
export interface CarbonValueEstimate {
  growthFactor: number;
  annualCO2: number;
  annualValue: number;
  unitPriceUsed: number;
}

/** 碳达峰管控-碳中和分析企业记录：筛选、汇总与分页均由该记录清单推导 */
export interface NeutralEnterpriseRecord {
  id: number;
  date: string;
  enterpriseName: string;
  shortName: string;
  district: string;
  districtDetail?: string;
  contactPerson?: string;
  contactPhone?: string;
  detailedAddress?: string;
  enterpriseIntro?: string;
  industry: string;
  carbonEmission: number; // 万吨
  neutralizedAmount: number; // 万吨
  progress: number; // %
  investment: number; // 万元
  startTime: string;
  endTime: string;
  projectType: string;
  verifier: string;
  status: '超前中和' | '达标在控' | '重点盯防';
  forestOffsetHectares: number; // 亩
}

/** 碳中和分析筛选条件：区划、企业名称与中和进度区间 */
export interface NeutralEnterpriseFilter {
  district: string; // 'all' 表示全部区划
  search: string;
  progressMin: string;
  progressMax: string;
}

/** 碳中和分析区划下拉选项：条数由当前记录推导，无记录区划不出现 */
export interface NeutralDistrictOption {
  value: string;
  label: string;
  count: number;
}

/** 碳中和分析汇总：随筛选结果联动，累计中和率为中和量合计占排放量合计 */
export interface NeutralAnalysisSummary {
  totalItems: number;
  totalEmission: number;
  totalNeutralized: number;
  neutralRate: number; // %，保留一位小数
}

/** 碳中和分析分页结果：当前页经夹取后切片，序号为筛选结果内全局序号 */
export interface NeutralPageResult<T> {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  items: Array<T & { displayId: number }>;
}

/** 一张图空间要素（生态样地）：图层检索、地图标记与汇总均由该清单推导 */
export interface SpatialFeature {
  id: number;
  name: string;
  level: string; // 保护等级，如 一级 / 二级
  type: string; // 样地类型
  location: string;
  x: number; // 地图横坐标百分比
  y: number; // 地图纵坐标百分比
  desc: string;
  areaMu: number; // 万亩
  ndvi: number;
  annualCO2: number; // 吨
}

/** 一张图图层检索条件：名称、描述、保护等级与样地类型 */
export interface OneMapQueryFilter {
  name: string;
  desc: string;
  level: string; // 'all' 表示全部等级
  type: string; // 'all' 表示全部类型
}

/** 一张图检索筛选项：条数由当前要素清单推导，无要素的取值不出现 */
export interface OneMapFilterOption {
  value: string;
  label: string;
  count: number;
}

/** 一张图检索汇总：随筛选结果联动，平均 NDVI 为结果内均值 */
export interface OneMapQuerySummary {
  totalItems: number;
  totalAreaMu: number; // 万亩，保留一位小数
  totalAnnualCO2: number; // 吨
  avgNdvi: number; // 保留两位小数，无结果时为 0
}

/** 应用外壳视图键：登录后各子系统与门户中枢共用同一词表 */
export type AppViewKey =
  | 'settings'
  | 'finance'
  | 'value_calc'
  | 'project_dev'
  | 'onemap'
  | 'trading'
  | 'portal'
  | 'assessment'
  | 'industry';

/** 门户模块到视图的路由：模块编号、目标视图与载入提示同源维护 */
export interface AppViewRoute {
  moduleId: string;
  view: AppViewKey;
  toast: string;
}

/** 应用外壳配置：默认视图、提示时长与顶栏文案集中维护 */
export interface AppShellConfig {
  defaultView: AppViewKey;
  portalView: AppViewKey;
  defaultLoginLayout: 'split' | 'single';
  toastDurationMs: number;
  headerTitle: string;
  headerSubtitle: string;
  toasts: {
    backToPortal: string;
    logout: string;
    loginSuccess: string;
    termsAccepted: string;
    passwordReset: string;
    toOneMap: string;
    toProjectDev: string;
    toValueCalc: string;
  };
}

/** 登录页画布粒子节点：位置、速度、半径与透明度由配置区间推导 */
export interface CanvasParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

/** 登录页画布背景配置：渐变、辉光、波纹、网格与粒子参数集中维护 */
export interface CanvasBackgroundConfig {
  gradientStops: Array<{ offset: number; color: string }>;
  glow: {
    centerXRatio: number;
    centerYRatio: number;
    innerRadius: number;
    outerRadiusRatio: number;
    stops: Array<{ offset: number; color: string }>;
  };
  waves: {
    count: number;
    baseHeightStart: number;
    baseHeightStep: number;
    opacityStart: number;
    opacityStep: number;
    stepX: number;
    lineWidth: number;
  };
  grid: { size: number; strokeStyle: string; lineWidth: number };
  particles: {
    maxCount: number;
    widthPerNode: number;
    speedRange: number;
    radiusBase: number;
    radiusRange: number;
    alphaBase: number;
    alphaRange: number;
    colors: string[];
    linkDistance: number;
    linkLineWidth: number;
  };
  timeStep: number;
}

/** 碳价值-动态监测地图区域标注：位置与配色随标注一同维护，碳密度为唯一数据源 */
export interface MonitorRegion {
  id: string;
  name: string;
  carbonDensity: number; // tCO₂e/hm²
  positionClassName: string;
  toneClassName: string;
  opensForestDetail?: boolean;
}

/** 碳价值-动态监测季度碳储量：条形宽度与全年汇总均由季度量推导，不再写死百分比 */
export interface MonitorQuarter {
  quarter: string;
  volume: number; // tCO₂e
  colorClassName: string;
  isForecast?: boolean;
}

/** 碳价值-动态监测某年季度汇总：合计、季均与末季较首季增幅由季度清单推导 */
export interface MonitorYearSummary {
  totalVolume: number;
  averageVolume: number;
  lastVsFirstPercent: number;
}

/** 碳价值-动态监测碳密度图例分档：区间上下限与色块同源，区域计数由标注密度落档推导 */
export interface MonitorDensityBand {
  label: string;
  minDensity: number; // 含下限
  maxDensity: number | null; // 不含上限，null 表示无上限
  swatchClassName: string;
}

/** 碳价值-动态监测林详情：碳密度取自对应区域标注，其余指标集中维护 */
export interface MonitorForestDetail {
  regionId: string;
  carbonStock: number; // tCO₂e
  changePercent: number; // 较去年 %
  mainPoolLabel: string;
  mainPoolPercent: number;
}
