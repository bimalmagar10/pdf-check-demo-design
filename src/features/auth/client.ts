/**
 * Auth client — powered by better-auth's `createAuthClient`.
 *
 * Since this is a frontend-only demo (no real backend), we provide a
 * custom fetch implementation that intercepts better-auth's API calls
 * and simulates server responses using cookies — exactly how
 * better-auth works in production.
 *
 * On sign-in the mock sets a `better-auth.session_token` cookie;
 * on get-session it reads the cookie back; on sign-out it clears it.
 * better-auth's internal `useSession` then picks this up automatically.
 */

import { createAuthClient } from 'better-auth/react';

/* -------------------------------------------------------------------------- */
/*  Constants                                                                 */
/* -------------------------------------------------------------------------- */

export const DEMO_LOGIN_EMAIL = 'admin@admin.com';
export const DEMO_PASSWORD = 'demo-password-000';

const SESSION_COOKIE = 'better-auth.session_token';
const SESSION_MAX_AGE = 7 * 24 * 60 * 60; // 7 days in seconds

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export interface DemoUser {
  id: string;
  email: string;
  emailVerified: boolean;
  name: string;
  image: string | null;
  role: 'admin' | 'user';
}

/* -------------------------------------------------------------------------- */
/*  Cookie helpers (simulates what the server does)                           */
/* -------------------------------------------------------------------------- */

function setSessionCookie(user: DemoUser) {
  const payload = encodeURIComponent(JSON.stringify(user));
  document.cookie = `${SESSION_COOKIE}=${payload}; path=/; max-age=${SESSION_MAX_AGE}; SameSite=Lax`;
}

function getSessionCookie(): DemoUser | null {
  const match = document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  if (!match) return null;
  try {
    return JSON.parse(decodeURIComponent(match.split('=').slice(1).join('=')));
  } catch {
    return null;
  }
}

function clearSessionCookie() {
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0`;
}

/* -------------------------------------------------------------------------- */
/*  Custom fetch — intercepts better-auth API requests                        */
/* -------------------------------------------------------------------------- */

const demoFetch: typeof globalThis.fetch = async (input, init) => {
  const url =
    typeof input === 'string'
      ? input
      : input instanceof URL
        ? input.toString()
        : (input as Request).url;

  const path = new URL(url, 'http://localhost').pathname;
  const body = init?.body ? JSON.parse(init.body as string) : {};

  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });

  // ── Sign in with email + password ─────────────────────────────────────
  if (path.endsWith('/sign-in/email')) {
    const email = (body.email as string)?.trim().toLowerCase();

    if (email !== DEMO_LOGIN_EMAIL) {
      return json(
        {
          error: {
            code: 'INVALID_EMAIL',
            message: 'Only admin@admin.com is allowed in demo mode.',
          },
        },
        401
      );
    }

    const user: DemoUser = {
      id: 'demo-admin',
      email: DEMO_LOGIN_EMAIL,
      emailVerified: true,
      name: 'Admin',
      image: null,
      role: 'admin',
    };

    // Set cookie just like better-auth's server would
    setSessionCookie(user);

    return json({
      user,
      session: {
        id: 'demo-session',
        userId: user.id,
        expiresAt: new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString(),
      },
    });
  }

  // ── Get current session (reads cookie) ────────────────────────────────
  if (path.endsWith('/get-session')) {
    const user = getSessionCookie();
    if (!user) {
      return json({ session: null, user: null });
    }
    return json({
      user,
      session: {
        id: 'demo-session',
        userId: user.id,
        expiresAt: new Date(Date.now() + SESSION_MAX_AGE * 1000).toISOString(),
      },
    });
  }

  // ── Sign out (clears cookie) ──────────────────────────────────────────
  if (path.endsWith('/sign-out')) {
    clearSessionCookie();
    return json({ success: true });
  }

  // ── Update user (name change) ─────────────────────────────────────────
  if (path.endsWith('/update-user')) {
    const user = getSessionCookie();
    if (user && body.name) {
      const updated = { ...user, name: body.name as string };
      setSessionCookie(updated);
      return json({ user: updated });
    }
    return json({ user });
  }

  // ── Fallback for any unhandled paths ──────────────────────────────────
  return json({ error: { message: 'Not found' } }, 404);
};

/* -------------------------------------------------------------------------- */
/*  better-auth client                                                        */
/* -------------------------------------------------------------------------- */

const betterAuth = createAuthClient({
  baseURL: 'http://localhost:3000',
  fetchOptions: {
    customFetchImpl: demoFetch,
  },
});

/* -------------------------------------------------------------------------- */
/*  Custom helpers (admin + account — not part of better-auth core)           */
/* -------------------------------------------------------------------------- */

const checkRolePermission = ({
  role,
  permission,
}: {
  role: 'admin' | 'user';
  permission: { apps?: Array<'app' | 'manager'> };
}) => {
  if (!permission.apps || permission.apps.length === 0) return true;
  if (role === 'admin') return true;
  return permission.apps.every((app) => app === 'app');
};

const adminHelpers = {
  checkRolePermission,
  hasPermission: ({
    role,
    permission,
  }: {
    role: 'admin' | 'user';
    permission: { apps?: Array<'app' | 'manager'> };
  }) => checkRolePermission({ role, permission }),
};

const accountHelpers = {
  updateName: async (name: string) => {
    const res = await demoFetch('http://localhost:3000/api/auth/update-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    return { data: await res.json(), error: null };
  },
};

/* -------------------------------------------------------------------------- */
/*  Typed composite export                                                    */
/*                                                                            */
/*  Combines better-auth's core methods (useSession, signIn, signOut, etc.)   */
/*  with the demo-specific admin + account helpers.                           */
/* -------------------------------------------------------------------------- */

export const authClient = {
  /** React hook — current session data. */
  useSession: betterAuth.useSession as () => {
    data: { user: DemoUser; session: unknown } | null;
    isPending: boolean;
    isRefetching: boolean;
    error: Error | null;
    refetch: (queryParams?: unknown) => Promise<void>;
  },

  /** Email+password sign-in (better-auth core). */
  signIn: betterAuth.signIn,

  /** Sign out (better-auth core). */
  signOut: betterAuth.signOut,

  /** Retrieve current session (better-auth core). */
  getSession: betterAuth.getSession,

  /** Admin permission utilities (custom). */
  admin: adminHelpers,

  /** Account management (custom). */
  account: accountHelpers,
};
