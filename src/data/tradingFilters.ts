import { TradingFilterOption } from '../types';
import { TRADING_DISTRICT_ORDER, TRADING_IDENTITY_VOCAB } from './tradingData';

/** 区划筛选选项：由当前记录的区划推导，值取区县短名（与筛选的 includes 匹配一致），按规范顺序排列，未知区划排在后面 */
export function buildDistrictOptions(districts: string[]): TradingFilterOption[] {
  const counts = new Map<string, number>();
  for (const district of districts) counts.set(district, (counts.get(district) ?? 0) + 1);
  const known = TRADING_DISTRICT_ORDER.filter((d) => counts.has(d));
  const unknown = [...counts.keys()].filter((d) => !TRADING_DISTRICT_ORDER.includes(d));
  return [...known, ...unknown].map((district) => ({
    value: district.split(' ').pop() ?? district,
    label: district,
    count: counts.get(district) ?? 0,
  }));
}

/** 年份筛选选项：由当前记录的年份推导并倒序排列，新增年份自动出现 */
export function buildYearOptions(years: string[]): TradingFilterOption[] {
  const counts = new Map<string, number>();
  for (const year of years) counts.set(year, (counts.get(year) ?? 0) + 1);
  return [...counts.keys()]
    .sort((a, b) => b.localeCompare(a))
    .map((year) => ({ value: year, label: year, count: counts.get(year) ?? 0 }));
}

/** 身份筛选选项：出让/受让两种写法（出让、出让方）归到同一词表项，其余身份（如居间服务方）按原值出现 */
export function buildIdentityOptions(identities: string[]): TradingFilterOption[] {
  const options: TradingFilterOption[] = TRADING_IDENTITY_VOCAB.map((item) => ({
    ...item,
    count: identities.filter((identity) => identity.includes(item.value)).length,
  })).filter((item) => item.count > 0);
  const knownValues = TRADING_IDENTITY_VOCAB.map((item) => item.value);
  const others = new Map<string, number>();
  for (const identity of identities) {
    if (!knownValues.some((value) => identity.includes(value))) {
      others.set(identity, (others.get(identity) ?? 0) + 1);
    }
  }
  for (const [identity, count] of others) options.push({ value: identity, label: identity, count });
  return options;
}
