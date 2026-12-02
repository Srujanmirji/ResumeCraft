import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Download, Save } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { ClassicPreview } from '../features/resumes/ClassicPreview';
import { createEmptyResumeContent } from '../features/resumes/schema';

export function EditorPage() {
  const { resumeId } = useParams();
  const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');
  const [title, setTitle] = useState('Untitled resume');
  const [content] = useState(() => createEmptyResumeContent());

  return (
    <div className="min-h-screen bg-warm-white text-aubergine">
      <AppHeader />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-divider pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/resumes"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-muted-ink hover:text-aubergine"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>My resumes</span>
            </Link>

            <div className="flex-1">
              <label htmlFor="resume-title" className="sr-only">
                Resume title
              </label>
              <input
                id="resume-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="w-full min-h-[44px] rounded-[8px] border border-control-border bg-paper px-3 py-2 text-base font-semibold text-aubergine sm:min-w-[260px]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span role="status" className="text-sm text-muted-ink">
              {resumeId ? 'Loaded draft' : 'New draft'}
            </span>

            <button
              type="button"
              disabled
              className="min-h-[44px] inline-flex items-center gap-2 rounded-[10px] border border-control-border bg-paper px-4 py-2 text-sm font-semibold text-aubergine disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              disabled
              className="min-h-[44px] inline-flex items-center gap-2 rounded-[10px] bg-coral px-4 py-2 text-sm font-semibold text-aubergine disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save draft</span>
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Editor views"
          className="flex gap-2 lg:hidden"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'edit'}
            onClick={() => setMobileTab('edit')}
            className={`min-h-[44px] flex-1 rounded-[10px] border px-4 py-2 text-sm font-semibold ${
              mobileTab === 'edit'
                ? 'border-aubergine bg-aubergine text-warm-white'
                : 'border-control-border bg-paper text-aubergine'
            }`}
          >
            Edit
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileTab === 'preview'}
            onClick={() => setMobileTab('preview')}
            className={`min-h-[44px] flex-1 rounded-[10px] border px-4 py-2 text-sm font-semibold ${
              mobileTab === 'preview'
                ? 'border-aubergine bg-aubergine text-warm-white'
                : 'border-control-border bg-paper text-aubergine'
            }`}
          >
            Preview
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section
            aria-label="Resume sections"
            className={`lg:col-span-6 space-y-4 ${
              mobileTab === 'edit' ? 'block' : 'hidden lg:block'
            }`}
          >
            {[
              'Personal information',
              'Professional summary',
              'Education',
              'Skills',
              'Projects',
            ].map((sectionName) => (
              <div
                key={sectionName}
                className="rounded-[12px] border border-divider bg-paper p-5"
              >
                <h2 className="text-lg font-bold text-aubergine">
                  {sectionName}
                </h2>
                <p className="mt-1 text-sm text-muted-ink">
                  Editor controls will be wired in Phase 3.
                </p>
              </div>
            ))}
          </section>

          <section
            aria-label="Live preview"
            className={`lg:col-span-6 space-y-3 ${
              mobileTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-aubergine">
                Template: Classic
              </span>
            </div>
            <ClassicPreview content={content} />
          </section>
        </div>
      </main>
    </div>
  );
}
