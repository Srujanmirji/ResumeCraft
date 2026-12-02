import { Link } from 'react-router-dom';
import { LogOut, FileText } from 'lucide-react';
import { useAuth } from '../app/AuthContext';

export function AppHeader() {
  const { user, signOut, isConfigured } = useAuth();

  return (
    <header className="border-b border-divider bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link
          to={user ? '/resumes' : '/'}
          className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-aubergine"
        >
          <FileText className="h-5 w-5 text-coral" aria-hidden="true" />
          <span>ResumeCraft</span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/resumes"
                className="min-h-[44px] inline-flex items-center rounded-[10px] px-3 py-2 text-sm font-medium text-aubergine hover:bg-warm-white"
              >
                My resumes
              </Link>
              <button
                type="button"
                onClick={() => {
                  void signOut();
                }}
                disabled={!isConfigured}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-[10px] border border-control-border bg-paper px-3.5 py-2 text-sm font-semibold text-aubergine hover:bg-warm-white disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="min-h-[44px] inline-flex items-center rounded-[10px] px-3.5 py-2 text-sm font-semibold text-aubergine hover:bg-warm-white"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="min-h-[44px] inline-flex items-center rounded-[10px] bg-coral px-4 py-2 text-sm font-semibold text-aubergine hover:opacity-95"
              >
                Create a resume
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
