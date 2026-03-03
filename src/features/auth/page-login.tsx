import { useState } from 'react';
import { useRouter } from '@tanstack/react-router';
import {
  ArrowRight,
  FileSearch,
  Heading1,
  ImageIcon,
  Loader2,
  Mail,
  ZoomIn,
} from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { cn } from '@/lib/tailwind/utils';
import {
  authClient,
  DEMO_LOGIN_EMAIL,
  DEMO_PASSWORD,
} from '@/features/auth/client';

const features = [
  {
    icon: FileSearch,
    title: 'PDF & Document Analysis',
    description:
      'Deep accessibility scanning of PDF documents against WCAG standards.',
  },
  {
    icon: ImageIcon,
    title: 'Image Metadata Inspection',
    description:
      'Detect missing alt text and non-descriptive image attributes instantly.',
  },
  {
    icon: Heading1,
    title: 'Heading Structure Audit',
    description:
      'Validate logical H1-H6 hierarchy for screen reader compatibility.',
  },
  {
    icon: ZoomIn,
    title: 'Font & Contrast Check',
    description:
      'Ensure minimum contrast ratios and readable font scaling across all content.',
  },
];

export function BrandPanel() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[color:var(--ttu-panel-bg)] text-[color:var(--ttu-panel-fg)]">
      {/* Scarlet accent bar -- top */}
      <div className="absolute top-0 right-0 left-0 z-10 h-1 bg-[#CC0000]" />

      {/* Subtle dot grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Decorative radial glow -- bottom right */}
      <div className="pointer-events-none absolute -right-40 -bottom-40 h-[28rem] w-[28rem] rounded-full bg-[#CC0000]/10 blur-3xl" />
      <div className="pointer-events-none absolute top-20 -left-20 h-64 w-64 rounded-full bg-white/3 blur-3xl" />

      <div className="relative z-10 flex h-full flex-col p-10 xl:p-14">
        {/* TTU wordmark */}
        <div className="mb-12 flex items-center gap-3">
          <div className="h-10 w-1 rounded-full bg-[#CC0000]" />
          <div className="flex items-center gap-2">
            <Logo size="sm" className="mt-2 h-16 w-12" />
            <p className="text-md font-semibold tracking-[0.25em] text-[color:var(--ttu-scarlet)] uppercase">
              Texas Tech University
            </p>
          </div>
        </div>

        {/* App logo */}
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="relative mx-auto w-full max-w-sm">
            {/* Soft glow behind logo */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="h-80 w-80 rounded-full bg-[color:var(--ttu-scarlet)]/8 blur-3xl" />
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/8 shadow-2xl shadow-black/60">
              <img
                src="/app-logo.png"
                alt="Texas Tech accessibility application illustration showing PDF analysis, image information, heading structure, and font sizing tools"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[color:var(--ttu-scarlet)] px-5 py-2 whitespace-nowrap shadow-lg shadow-[color:var(--ttu-scarlet)]/30">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white/90" />
              <span className="text-xs font-semibold tracking-wide text-white">
                WCAG 2.2 Compliant Scanner
              </span>
            </div>
          </div>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="flex items-start gap-3 rounded-xl border border-white/6 bg-white/3 p-4"
              >
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-[color:var(--ttu-scarlet)]/25 bg-[color:var(--ttu-scarlet)]/20">
                  <Icon className="h-4 w-4 text-[color:var(--ttu-scarlet)]" />
                </div>
                <div>
                  <p className="text-sm leading-tight font-semibold text-white">
                    {f.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-6">
          <p className="text-xs text-white/35">
            &copy; {new Date().getFullYear()} Texas Tech University - All rights
            reserved
          </p>
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-[color:var(--ttu-scarlet)]" />
            <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSsoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    const normalizedEmail = email.trim().toLowerCase();
    const { error } = await authClient.signIn.email({
      email: normalizedEmail,
      password: DEMO_PASSWORD,
    });

    setIsLoading(false);

    if (error) {
      setErrorMessage(error.message || 'Invalid login credentials.');
      return;
    }

    router.navigate({ to: '/app' });
  };

  const inputClass = cn(
    'w-full rounded-lg py-2.5 text-sm transition-all duration-200',
    'border border-border bg-background text-foreground placeholder:text-muted-foreground',
    'focus:border-[color:var(--ttu-scarlet)] focus:ring-2 focus:ring-[color:var(--ttu-scarlet)]/25 focus:outline-none',
    'autofill:bg-transparent'
  );

  return (
    <div className="flex w-full max-w-md flex-col">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-6 flex items-center gap-2">
          <span className="inline-block h-0.5 w-8 rounded-full bg-[color:var(--ttu-scarlet)]/60" />
          <span className="text-xs font-semibold tracking-[0.2em] text-foreground/70 uppercase">
            Texas Tech University
          </span>
        </div>
        <h1 className="mb-2 text-3xl leading-tight font-bold text-balance text-foreground">
          Welcome back
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Sign in with your email address to continue.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSsoSubmit} className="flex flex-col gap-5">
        <div className="rounded-lg border border-border bg-muted/60 p-4">
          <p className="text-sm font-medium text-foreground">Email Sign-In</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            Enter your registered email address to sign in directly.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="sso-email"
            className="text-sm font-medium text-foreground/85"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" />
            <input
              id="sso-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@admin.com"
              className={cn(inputClass, 'pr-4 pl-10')}
            />
          </div>
          {errorMessage ? (
            <p className="text-xs text-[color:var(--ttu-scarlet)]">
              {errorMessage}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Demo login:{' '}
              <span className="font-medium text-foreground/70">
                {DEMO_LOGIN_EMAIL}
              </span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={cn(
            'mt-1 flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3',
            'bg-[color:var(--ttu-scarlet)] text-sm font-semibold text-white',
            'hover:bg-[color:var(--ttu-scarlet)]/90 active:scale-[0.98]',
            'shadow-lg shadow-[color:var(--ttu-scarlet)]/25 transition-all duration-200',
            'disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100',
            'cursor-pointer focus:ring-2 focus:ring-[color:var(--ttu-scarlet)]/30 focus:ring-offset-2 focus:ring-offset-transparent focus:outline-none'
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Signing in&hellip;
            </>
          ) : (
            <>
              Sign In
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">
        By signing in, you agree to the{' '}
        <a
          href="#"
          className="text-foreground/80 underline underline-offset-2 hover:text-foreground"
        >
          Terms of Service
        </a>{' '}
        and{' '}
        <a
          href="#"
          className="text-foreground/80 underline underline-offset-2 hover:text-foreground"
        >
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}

export default function PageLogin() {
  return (
    <main className="flex h-dvh flex-col overflow-hidden lg:flex-row">
      {/* LEFT PANEL -- Scarlet Red Login */}
      <section className="relative flex h-dvh flex-1 flex-col overflow-hidden bg-background text-foreground lg:min-h-0">
        {/* Subtle noise/texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(204,0,0,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(204,0,0,0.08) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Decorative corner glow */}
        <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-[color:var(--ttu-scarlet)]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 -translate-x-1/2 translate-y-1/2 rounded-full bg-[color:var(--ttu-scarlet)]/10 blur-2xl" />

        {/* Top nav strip */}
        <div className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
          <div className="flex items-center gap-2.5">
            {/* <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[color:var(--ttu-scarlet)]/15">
              <div className="h-3 w-3 rounded-sm bg-[color:var(--ttu-scarlet)]" />
            </div> */}
            <Logo size="sm" className="h-16 w-12" />
          </div>
        </div>

        {/* Centered form */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-10 md:px-12 lg:px-16 xl:px-20">
          <LoginForm />
        </div>

        {/* Mobile-only bottom strip */}
        <div className="relative z-10 flex items-center justify-center gap-3 border-t border-border py-5 lg:hidden">
          <div className="h-0.5 w-8 rounded-full bg-[color:var(--ttu-scarlet)]/40" />
          <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
            Texas Tech University
          </span>
          <div className="h-0.5 w-8 rounded-full bg-[color:var(--ttu-scarlet)]/40" />
        </div>
      </section>

      {/* RIGHT PANEL -- Brand & Logo */}
      <section className="relative hidden h-dvh flex-shrink-0 lg:flex lg:w-[52%] xl:w-[55%]">
        <BrandPanel />
      </section>
    </main>
  );
}
