import { Link } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { AppHeader } from '../components/AppHeader';

export function NotFoundPage() {
  const { user } = useAuth();
  const homePath = user ? '/resumes' : '/';
  const homeLabel = user ? 'Back to My resumes' : 'Back to home';

  return (
    <div className="min-h-screen bg-warm-white text-aubergine flex flex-col">
      <AppHeader />

      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
        <div className="max-w-md space-y-4 rounded-[12px] border border-divider bg-paper p-8 text-center">
          <h1 className="text-2xl font-bold text-aubergine sm:text-3xl">
            Page not found
          </h1>
          <p className="text-sm text-muted-ink">
            The page you requested does not exist or may have moved.
          </p>
          <div className="pt-2">
            <Link
              to={homePath}
              className="min-h-[44px] inline-flex items-center justify-center rounded-[10px] bg-coral px-5 py-2.5 text-sm font-semibold text-aubergine hover:opacity-95"
            >
              {homeLabel}
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
