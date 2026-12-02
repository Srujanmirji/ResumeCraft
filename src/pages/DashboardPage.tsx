import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { StatusBanner } from '../components/StatusBanner';

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-warm-white text-aubergine">
      <AppHeader />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-aubergine sm:text-3xl">
              My resumes
            </h1>
            <p className="mt-1 text-sm text-muted-ink">
              Manage separate resume versions for each application.
            </p>
          </div>

          <Link
            to="/resumes/new"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-[10px] bg-coral px-4 py-2.5 text-sm font-semibold text-aubergine hover:opacity-95"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New resume</span>
          </Link>
        </div>

        <StatusBanner variant="info" title="Dashboard scaffold ready">
          Resume listing, opening, and deletion will be connected in Phase 2.
        </StatusBanner>
      </main>
    </div>
  );
}
