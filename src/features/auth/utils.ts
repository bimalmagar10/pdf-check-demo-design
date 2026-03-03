import { useRouter, useSearch } from '@tanstack/react-router';
import { useEffect } from 'react';

import { authClient } from '@/features/auth/client';
export const useRedirectAfterLogin = () => {
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const router = useRouter();
  const session = authClient.useSession();
  const searchRedirect = search.redirect as string | undefined;

  useEffect(() => {
    const exec = () => {
      if (session.isPending || !session.data?.user) {
        return;
      }

      if (searchRedirect) {
        try {
          const redirectUrl = new URL(
            searchRedirect,
            typeof window !== 'undefined'
              ? window.location.origin
              : 'http://localhost'
          );
          router.navigate({
            replace: true,
            to: redirectUrl.pathname,
            search: Object.fromEntries(redirectUrl.searchParams),
          });
          return;
        } catch {
          // Fall through to role-based redirect when search redirect is invalid.
        }
      }

      const userRole = session.data?.user?.role;

      if (!userRole) {
        router.navigate({
          replace: true,
          to: '/',
        });
        return;
      }

      if (
        authClient.admin.checkRolePermission({
          role: userRole,
          permission: {
            apps: ['app'],
          },
        })
      ) {
        router.navigate({
          replace: true,
          to: '/app',
        });
        return;
      }

      router.navigate({
        replace: true,
        to: '/',
      });
    };

    exec();
  }, [searchRedirect, session.isPending, session.data, router]);
};
