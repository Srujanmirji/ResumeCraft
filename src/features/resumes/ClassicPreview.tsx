import {
  getNonEmptyEducation,
  getNonEmptyProjects,
  sanitizeSafeHttpUrl,
} from './schema';
import type { ResumeContent } from './types';

interface ClassicPreviewProps {
  content: ResumeContent;
  compact?: boolean;
}

export function ClassicPreview({
  content,
  compact = false,
}: ClassicPreviewProps) {
  const { personal, summary, skills } = content;
  const education = getNonEmptyEducation(content);
  const projects = getNonEmptyProjects(content);

  const safePortfolioUrl = sanitizeSafeHttpUrl(personal.portfolioUrl);
  const contactItems = [
    personal.contactEmail.trim(),
    personal.phone.trim(),
    personal.location.trim(),
  ].filter(Boolean);

  const hasPersonal =
    personal.fullName.trim() !== '' ||
    contactItems.length > 0 ||
    safePortfolioUrl !== null ||
    personal.portfolioUrl.trim() !== '';

  const trimmedSummary = summary.trim();
  const nonEmptySkills = skills.map((s) => s.trim()).filter(Boolean);

  const isEmpty =
    !hasPersonal &&
    trimmedSummary === '' &&
    education.length === 0 &&
    nonEmptySkills.length === 0 &&
    projects.length === 0;

  return (
    <article
      aria-label="Classic resume preview"
      className={`bg-paper text-aubergine rounded-[10px] border border-divider shadow-[0_20px_50px_rgba(33,21,42,0.16)] ${
        compact ? 'p-5 sm:p-6 text-[13px]' : 'p-6 sm:p-8 text-[14px]'
      } leading-relaxed`}
    >
      {isEmpty ? (
        <p className="text-muted-ink text-sm">
          Start typing your name, summary, education, skills, or projects to see
          the live Classic layout here.
        </p>
      ) : (
        <div className="space-y-4">
          {hasPersonal && (
            <header className="border-b border-divider pb-3">
              <h2
                className={`font-sans font-bold tracking-tight text-aubergine ${
                  compact ? 'text-xl' : 'text-2xl'
                }`}
              >
                {personal.fullName.trim() || 'Your Name'}
              </h2>
              {(contactItems.length > 0 ||
                personal.portfolioUrl.trim() !== '') && (
                <p className="mt-1 text-xs text-muted-ink flex flex-wrap gap-x-2 gap-y-1">
                  {contactItems.map((item, idx) => (
                    <span key={`${item}-${idx}`}>
                      {idx > 0 ? '· ' : ''}
                      {item}
                    </span>
                  ))}
                  {safePortfolioUrl ? (
                    <span>
                      {contactItems.length > 0 ? '· ' : ''}
                      <a
                        href={safePortfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-control-border underline-offset-2 hover:text-aubergine"
                      >
                        {personal.portfolioUrl.trim()}
                      </a>
                    </span>
                  ) : personal.portfolioUrl.trim() !== '' ? (
                    <span>
                      {contactItems.length > 0 ? '· ' : ''}
                      {personal.portfolioUrl.trim()}
                    </span>
                  ) : null}
                </p>
              )}
            </header>
          )}

          {trimmedSummary !== '' && (
            <section aria-labelledby="preview-summary-heading">
              <h3
                id="preview-summary-heading"
                className="font-sans text-xs font-semibold uppercase tracking-wider text-muted-ink border-b border-divider pb-1"
              >
                Professional Summary
              </h3>
              <p className="mt-2 text-aubergine whitespace-pre-line">
                {trimmedSummary}
              </p>
            </section>
          )}

          {education.length > 0 && (
            <section aria-labelledby="preview-education-heading">
              <h3
                id="preview-education-heading"
                className="font-sans text-xs font-semibold uppercase tracking-wider text-muted-ink border-b border-divider pb-1"
              >
                Education
              </h3>
              <ul className="mt-2 space-y-2">
                {education.map((entry, idx) => (
                  <li
                    key={`edu-${idx}`}
                    className="flex flex-wrap items-baseline justify-between gap-x-4"
                  >
                    <div>
                      <p className="font-semibold text-aubergine">
                        {entry.institution.trim() || 'Institution'}
                      </p>
                      {entry.degree.trim() !== '' && (
                        <p className="text-muted-ink">{entry.degree.trim()}</p>
                      )}
                    </div>
                    {entry.graduationYear.trim() !== '' && (
                      <span className="text-xs text-muted-ink">
                        {entry.graduationYear.trim()}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {nonEmptySkills.length > 0 && (
            <section aria-labelledby="preview-skills-heading">
              <h3
                id="preview-skills-heading"
                className="font-sans text-xs font-semibold uppercase tracking-wider text-muted-ink border-b border-divider pb-1"
              >
                Skills
              </h3>
              <p className="mt-2 text-aubergine">
                {nonEmptySkills.join(' · ')}
              </p>
            </section>
          )}

          {projects.length > 0 && (
            <section aria-labelledby="preview-projects-heading">
              <h3
                id="preview-projects-heading"
                className="font-sans text-xs font-semibold uppercase tracking-wider text-muted-ink border-b border-divider pb-1"
              >
                Projects
              </h3>
              <ul className="mt-2 space-y-2.5">
                {projects.map((entry, idx) => {
                  const safeUrl = sanitizeSafeHttpUrl(entry.url);
                  return (
                    <li key={`proj-${idx}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className="font-semibold text-aubergine">
                          {entry.name.trim() || 'Untitled project'}
                        </p>
                        {safeUrl ? (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-muted-ink underline decoration-control-border underline-offset-2 hover:text-aubergine break-all"
                          >
                            {entry.url.trim()}
                          </a>
                        ) : entry.url.trim() !== '' ? (
                          <span className="text-xs text-muted-ink break-all">
                            {entry.url.trim()}
                          </span>
                        ) : null}
                      </div>
                      {entry.description.trim() !== '' && (
                        <p className="mt-0.5 text-aubergine whitespace-pre-line">
                          {entry.description.trim()}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      )}
    </article>
  );
}
