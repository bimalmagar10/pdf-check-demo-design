/// <reference types="vite/client" />
import { TanStackDevtools } from '@tanstack/react-devtools';
import { QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import { type ReactNode } from 'react';

import { getPageTitle } from '@/lib/get-page-title';
import i18n from '@/lib/i18n';

import { PageError } from '@/components/errors/page-error';

import { EnvHint } from '@/features/devtools/env-hint';
import { Providers } from '@/providers';
import appCss from '@/styles/app.css?url';

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  loader: async () => {
    i18n.changeLanguage('en');
  },
  notFoundComponent: () => <PageError type="404" />,
  errorComponent: () => {
    return (
      <RootDocument>
        <PageError type="error-boundary" />
      </RootDocument>
    );
  },
  component: RootComponent,
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1, viewport-fit=cover',
      },
      {
        title: getPageTitle(),
      },
      {
        name: 'apple-mobile-web-app-title',
        content: getPageTitle('TTU | PDF Accessibility Checker'),
      },
      {
        name: 'apple-mobile-web-app-status-bar-style',
        content: 'black-translucent',
      },
      {
        name: 'mobile-web-app-capable',
        content: 'yes',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      // {
      //   rel: 'icon',
      //   type: 'image/png',
      //   href: '/favicon-96x96.png',
      //   sizes: '96x96',
      // },
      // { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      // { rel: 'shortcut icon', href: '/' },
      // {
      //   rel: 'apple-touch-icon',
      //   sizes: '180x180',
      //   href: '/apple-touch-icon.png',
      // },
      { rel: 'manifest', href: '/site.webmanifest' },
    ],
  }),
});

function RootComponent() {
  return (
    <RootDocument>
      <Providers>
        <Outlet />
        <TanStackDevtools
          config={{
            openHotkey: [], // Disable keyboard shortcut
          }}
          plugins={[
            { name: 'Tanstack Query', render: <ReactQueryDevtoolsPanel /> },
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
      </Providers>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html suppressHydrationWarning lang="en" dir="ltr">
      <head>
        <HeadContent />
      </head>
      <body className="flex min-h-dvh flex-col">
        {children}
        <EnvHint />
        <Scripts />
      </body>
    </html>
  );
}
