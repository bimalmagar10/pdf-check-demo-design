import { linkOptions } from '@tanstack/react-router';
import { FileUp, History, LayoutDashboard } from 'lucide-react';

export const MAIN_NAV_LINKS = linkOptions([
  {
    labelTranslationKey: 'layout:nav.dashboard',
    icon: LayoutDashboard,
    iconActive: LayoutDashboard,
    to: '/app',
    activeOptions: { exact: true },
  },
  {
    labelTranslationKey: 'layout:nav.upload',
    icon: FileUp,
    iconActive: FileUp,
    to: '/app/upload',
  },
  {
    labelTranslationKey: 'layout:nav.history',
    icon: History,
    iconActive: History,
    to: '/app/history',
  },
]);

export type NavLinkItem = Omit<
  (typeof MAIN_NAV_LINKS)[number],
  'labelTranslationKey'
> & { children?: React.ReactNode };
