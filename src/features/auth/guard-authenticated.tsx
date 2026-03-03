import { useRouter } from '@tanstack/react-router';
import { ReactNode } from 'react';

import { PageError } from '@/components/errors/page-error';
import { Spinner } from '@/components/ui/spinner';

import { authClient } from '@/features/auth/client';
import { Permission } from '@/features/auth/permissions';

export const GuardAuthenticated = ({
  children,
  permissionApps,
}: {
  children?: ReactNode;
  permissionApps?: Permission['apps'];
}) => {
  const session = authClient.useSession();
  const router = useRouter();

  if (session.isPending) {
    return <Spinner full className="opacity-60" />;
  }

  if (session.error) {
    return <PageError type="unknown-auth-error" />;
  }

  if (!session.data?.user) {
    const redirectHref =
      typeof window !== 'undefined' ? window.location.href : undefined;

    router.navigate({
      to: '/login',
      replace: true,
      search: {
        redirect: redirectHref,
      },
    });
    return null;
  }

  // Unauthorized if the user permission do not match
  if (
    permissionApps &&
    !authClient.admin.checkRolePermission({
      role: session.data.user.role,
      permission: {
        apps: permissionApps,
      },
    })
  ) {
    return <PageError type="403" />;
  }

  return <>{children}</>;
};
