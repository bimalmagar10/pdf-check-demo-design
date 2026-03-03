import { createFileRoute } from '@tanstack/react-router';

import { PageUpload } from '@/features/pdf-checker/app/page-upload';

export const Route = createFileRoute('/app/upload/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <PageUpload />;
}
