import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { useAuth } from '../app/AuthContext';
import { StatusBanner } from '../components/StatusBanner';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  const { isConfigured } = useAuth();

  return (
    <div className="min-h-screen bg-warm-white text-aubergine flex flex-col">
      <header className="border-b border-divider bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-aubergine"
          >
            <FileText className="h-5 w-5 text-coral" aria-hidden="true" />
            <span>ResumeCraft</span>
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md space-y-6 rounded-[12px] border border-divider bg-paper p-6 shadow-sm sm:p-8">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold tracking-tight text-aubergine sm:text-3xl">
              {title}
            </h1>
            <p className="text-sm text-muted-ink">{subtitle}</p>
          </div>

          {!isConfigured && (
            <StatusBanner variant="info" title="Supabase setup required">
              Add <code>VITE_SUPABASE_URL</code> and{' '}
              <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> to{' '}
              <code>.env.local</code> to enable authentication in Phase 1.
            </StatusBanner>
          )}

          {children}

          <div className="border-t border-divider pt-4 text-sm text-muted-ink">
            {footer}
          </div>
        </div>
      </main>
    </div>
  );
}
