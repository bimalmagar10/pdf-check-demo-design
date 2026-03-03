import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';

import { Spinner } from '@/components/ui/spinner';

import { authClient } from '@/features/auth/client';

export const PageLogout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    authClient.signOut().finally(() => {
      navigate({ to: '/' });
    });
  }, [navigate]);

  return <Spinner full />;
};
