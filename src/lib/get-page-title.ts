import { getEnvHintTitlePrefix } from '@/features/devtools/env-hint';

export const getPageTitle = (pageTitle?: string) =>
  pageTitle
    ? `${getEnvHintTitlePrefix()} ${pageTitle} | Texs Tech Accessibility`
    : `${getEnvHintTitlePrefix()} Texas Tech University`;
