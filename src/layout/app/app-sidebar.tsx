import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/tailwind/utils';

import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';

import { MAIN_NAV_LINKS } from '@/layout/app/main-nav-config';

export const AppSidebar = () => {
  const { t } = useTranslation(['layout']);
  const { open, setOpenMobile } = useSidebar();

  return (
    <Sidebar>
      {/* Navigation */}
      <SidebarContent className="pt-2">
        {open && (
          <p className="text-2xs mb-1 px-3 pt-4 font-semibold tracking-wider text-muted-foreground uppercase">
            Menu
          </p>
        )}
        <SidebarMenu>
          {MAIN_NAV_LINKS.map(
            ({
              labelTranslationKey,
              icon: Icon,
              iconActive: IconActive,
              ...item
            }) => {
              const ActiveIcon = IconActive ?? Icon;
              return (
                <SidebarMenuItem key={item.to}>
                  <Link
                    {...item}
                    onClick={() => setOpenMobile(false)}
                    className={cn(
                      'group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors',
                      'hover:bg-primary/5 hover:text-foreground',
                      '[&.active]:bg-primary/10 [&.active]:font-medium [&.active]:text-primary'
                    )}
                  >
                    <Icon className="size-4 shrink-0 [.active_&]:hidden" />
                    <ActiveIcon className="hidden size-4 shrink-0 [.active_&]:block" />
                    {open && <span>{t(labelTranslationKey)}</span>}
                  </Link>
                </SidebarMenuItem>
              );
            }
          )}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
};
