import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  projects,
  onClose,
  onSelectProject,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject =
    projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="no-print fixed inset-0 z-50 bg-[#09090B]/70 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 md:p-10"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-w-[960px] mx-auto my-2 rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xl">
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
          <div className="text-xs font-medium text-zinc-500 truncate">
            <span>{project.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{project.client}</span>
            <span aria-hidden="true"> · </span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* High-Resolution Project Showcase */}
        <div className="bg-zinc-100 border-b border-zinc-200">
          <MediaFrame
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            fallbackSubtitle={`${project.client} · ${project.year}`}
            className="w-full aspect-[16/9]"
          />
        </div>

        {/* Case Study Body */}
        <div className="p-6 md:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-zinc-200">
            <div className="max-w-2xl">
              <h2
                id="case-study-title"
                className="font-display text-2xl md:text-4xl font-bold tracking-tight text-[#09090B]"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-3 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-10 px-4 py-2 inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-10 px-4 py-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#09090B] bg-zinc-100 hover:bg-zinc-200/80 rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Source Code</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Unboxed Editorial Metadata Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-zinc-200 text-sm">
            <div>
              <p className="text-xs font-medium text-zinc-500">Role</p>
              <p className="mt-1 font-medium text-[#09090B]">{project.role}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">Key Outcome</p>
              <p className="mt-1 font-medium text-[#09090B] tabular-nums">
                {project.impactMetric}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-zinc-500">Technologies</p>
              <p className="mt-1 text-zinc-700">{project.stack.join(' · ')}</p>
            </div>
          </div>

          {/* Challenge / Architecture / Outcome */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#09090B]">
                01. The Challenge
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-zinc-600">
                {project.challenge}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#09090B]">
                02. Architecture
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-zinc-600">
                {project.architecture}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#09090B]">
                03. Measured Impact
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-zinc-600">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Engineering Highlights */}
          {project.highlights.length > 0 && (
            <div className="pt-8 border-t border-zinc-200">
              <h3 className="font-display text-lg font-semibold text-[#09090B]">
                Engineering Highlights
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-700 list-disc pl-5 marker:text-[#2563EB]">
                {project.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Previous / Next Case Study Footer */}
          {(prevProject || nextProject) && (
            <div className="pt-8 border-t border-zinc-200 flex items-center justify-between gap-4">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-[#09090B] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[180px] sm:max-w-[260px]">
                    {prevProject.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-[#09090B] transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[180px] sm:max-w-[260px]">
                    {nextProject.title}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
