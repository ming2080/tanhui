import React from 'react';
import {
  Globe,
  Code2,
  Calculator,
  Trees,
  BadgeDollarSign,
  FileCheck2,
  Handshake,
  Settings2,
  type LucideIcon,
} from 'lucide-react';
import type { PortalIconName } from '../types';

/** 门户子系统图标映射：图标键与模块清单 iconName 同源，未知键回退 Globe，不再在页面里写 switch 分支 */
const PORTAL_MODULE_ICONS: Record<PortalIconName, LucideIcon> = {
  Globe,
  Code: Code2,
  Calculator,
  Trees,
  Coins: BadgeDollarSign,
  FileCheck: FileCheck2,
  Handshake,
  Settings: Settings2,
};

const ICON_CLASS =
  'w-6 h-6 text-amber-300 group-hover:text-amber-200 transition-colors duration-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]';

interface PortalModuleIconProps {
  iconName: string;
}

export const PortalModuleIcon: React.FC<PortalModuleIconProps> = ({ iconName }) => {
  const Icon =
    iconName in PORTAL_MODULE_ICONS
      ? PORTAL_MODULE_ICONS[iconName as PortalIconName]
      : Globe;
  return <Icon className={ICON_CLASS} />;
};
