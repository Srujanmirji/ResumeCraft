import { Link } from 'react-router-dom';
import { ArrowRight, Eye, FileText } from 'lucide-react';
import { useAuth } from '../app/AuthContext';
import { ClassicPreview } from '../features/resumes/ClassicPreview';
import {
  SAMPLE_RESUME_CONTENT,
  SAMPLE_RESUME_TITLE,
} from '../features/resumes/sampleResume';

export function LandingPage() {
  const { user } = useAuth();
  const createTarget = user ? '/resumes/new' : '/register';

  return (
    <div className="min-h-screen bg-aubergine text-warm-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-warm-white"
        >
          <FileText className="h-6 w-6 text-coral" aria-hidden="true" />
          <span>ResumeCraft</span>
        </Link>

        <nav aria-label="Landing actions" className="flex items-center gap-3">
          {user ? (
            <Link
              to="/resumes"
              className="min-h-[44px] inline-flex items-center rounded-[10px] border border-warm-white/30 px-4 py-2 text-sm font-semibold text-warm-white hover:bg-warm-white/10"
            >
              My resumes
            </Link>
          ) : (
            <Link
              to="/login"
              className="min-h-[44px] inline-flex items-center rounded-[10px] border border-warm-white/30 px-4 py-2 text-sm font-semibold text-warm-white hover:bg-warm-white/10"
            >
              Log in
            </Link>
          )}
          <Link
            to={createTarget}
            className="min-h-[44px] inline-flex items-center rounded-[10px] bg-coral px-4 py-2 text-sm font-semibold text-aubergine hover:opacity-95"
          >
            Create a resume
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-8 lg:pt-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <section className="lg:col-span-6 space-y-6">
            <h1 className="font-display text-[40px] font-bold leading-[1.06] tracking-tight text-warm-white sm:text-[48px] lg:text-[72px]">
              Turn coursework and projects into a clean resume.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-warm-white/85 sm:text-lg">
              Build separate resume versions for every internship application,
              watch your edits update live, and download a crisp A4 PDF when
              you are ready to apply.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                to={createTarget}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[10px] bg-coral px-6 py-3 text-base font-semibold text-aubergine hover:opacity-95"
              >
                <span>Create a resume</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#sample-resume"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[10px] border border-warm-white/35 px-5 py-3 text-base font-semibold text-warm-white hover:bg-warm-white/10"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>See a sample</span>
              </a>
            </div>
          </section>

          <section
            id="sample-resume"
            aria-labelledby="sample-panel-heading"
            className="lg:col-span-6 rounded-[12px] bg-coral p-4 sm:p-6 text-aubergine"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2
                id="sample-panel-heading"
                className="font-sans text-sm font-semibold uppercase tracking-wider text-aubergine"
              >
                Sample · {SAMPLE_RESUME_TITLE}
              </h2>
              <span className="rounded-[8px] bg-paper/90 px-2.5 py-1 text-xs font-semibold text-aubergine">
                Classic template
              </span>
            </div>

            <ClassicPreview content={SAMPLE_RESUME_CONTENT} compact />
          </section>
        </div>
      </main>
    </div>
  );
}
