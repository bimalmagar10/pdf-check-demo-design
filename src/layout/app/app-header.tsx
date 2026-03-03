/**
 * App Header — sticky top bar across all authenticated pages.
 *
 * Contains: sidebar trigger, brand logo, search bar, theme toggle, user menu.
 * Background: metropolis black (#1A1A1A).
 */

import { Link, useRouter } from '@tanstack/react-router';
import { LogOut, Search, Shield, User } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/tailwind/utils';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeSwitcher } from '@/components/ui/theme-switcher';

import { authClient } from '@/features/auth/client';

export const AppHeader = () => {
  const session = authClient.useSession();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const userName = session.data?.user?.name ?? 'User';
  const userEmail = session.data?.user?.email ?? '';

  const handleSignOut = async () => {
    await authClient.signOut();
    router.navigate({ to: '/login' });
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center bg-[#1A1A1A] px-3 text-white">
      {/* Left: sidebar trigger + brand */}
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center">
          <div className="flex items-center gap-2">
            {/* Sidebar toggle */}
            <SidebarTrigger className="cursor-pointer border-white/10 bg-transparent text-white hover:bg-white/10" />
            <SidebarTrigger
              mobileOnly
              className="cursor-pointer border-white/10 bg-transparent text-white hover:bg-white/10 md:hidden"
            />

            {/* Brand */}
            <Link
              to="/app"
              className="flex items-center gap-2 rounded-md px-2 py-1"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary">
                <Shield className="h-3.5 w-3.5 text-white" />
              </div>
              <div className="hidden min-w-0 sm:block">
                <p className="text-sm leading-tight font-semibold text-white">
                  PDF Checker
                </p>
                <p className="text-[10px] leading-tight text-white/50">
                  Texas Tech University
                </p>
              </div>
            </Link>
          </div>

          {/* Center: search bar */}
          <div className="mx-4 flex max-w-lg flex-1 items-center sm:min-w-md">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search files, jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={cn(
                  'h-9 w-full rounded-lg border border-white/10 bg-white/5 py-1.5 pr-3 pl-9 text-sm text-white placeholder:text-white/40',
                  'focus:border-white/20 focus:bg-white/10 focus:ring-1 focus:ring-white/20 focus:outline-none',
                  'transition-colors'
                )}
              />
            </div>
          </div>
        </div>
        {/* Right: theme toggle + user menu */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <ThemeSwitcher iconOnly />

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                type="button"
                className="rounded-full bg-primary/80 text-xs font-bold text-white hover:bg-primary hover:text-white"
                aria-label="User menu"
              >
                {userName.charAt(0).toUpperCase()}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-2">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">{userEmail}</p>
              </div>
              <DropdownMenuItem asChild>
                <Link to="/app/account" className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  Account Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleSignOut}
                className="cursor-pointer text-red-600 dark:text-red-400"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};
