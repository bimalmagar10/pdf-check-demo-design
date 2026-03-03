import { createFileRoute } from '@tanstack/react-router';

import { PageHistory } from '@/features/pdf-checker/app/page-history';

export const Route = createFileRoute('/app/history/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <PageHistory />;
}
