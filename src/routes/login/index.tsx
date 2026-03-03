import { createFileRoute } from '@tanstack/react-router';

import { PageError } from '@/components/errors/page-error';

import PageLogin from '@/features/auth/page-login';

export const Route = createFileRoute('/login/')({
  component: RouteComponent,
  errorComponent: () => <PageError type="error-boundary" />,
});

function RouteComponent() {
  return <PageLogin />;
}
