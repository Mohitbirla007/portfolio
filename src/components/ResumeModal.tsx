import { useEffect, useRef, useState } from 'react';
import { Download, FileDown, X } from 'lucide-react';
import { downloadResumePdf } from '../lib/downloadResumePdf';
import { PortfolioData } from '../types/portfolio';

interface ResumeModalProps {
  open: boolean;
  data: PortfolioData;
  onClose: () => void;
}

export function ResumeModal({ open, data, onClose }: ResumeModalProps) {
  const resumeRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!open) {
      setSaveError('');
      return;
    }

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
  }, [open, onClose]);

  async function handleSavePdf() {
    const resume = resumeRef.current;
    if (!resume || saving) return;

    setSaving(true);
    setSaveError('');
    const filename = `${data.profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
    try {
      await downloadResumePdf(resume, filename);
    } catch (error) {
      console.error(error);
      setSaveError('Could not save the PDF. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-[#09090B]/70 backdrop-blur-xs overflow-y-auto p-4 sm:p-6 md:p-10"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-w-[860px] mx-auto my-2 rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xl">
        {/* Top Action Bar */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
          <span className="text-xs font-medium text-zinc-500">
            Curriculum Vitae · {data.profile.name}
          </span>
          <div className="flex items-center gap-2">
            <a
              href="/assets/aistudio/MohitBirla_Resume_AT_d8028d5a"
              download="Mohit_Birla_Resume.txt"
              className="min-h-10 px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={handleSavePdf}
              disabled={saving}
              aria-busy={saving}
              className="min-h-10 px-4 py-2 inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#09090B] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{saving ? 'Saving…' : 'Save PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {saveError && (
          <p role="alert" className="no-print px-6 md:px-8 py-2 text-xs font-medium text-red-600 bg-red-50">
            {saveError}
          </p>
        )}

        {/* Resume document captured for the PDF download */}
        <div ref={resumeRef} className="p-8 md:p-12 space-y-8 text-[#09090B]">
          <header className="pb-6 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                id="resume-modal-title"
                className="font-display text-3xl font-bold tracking-tight"
              >
                {data.profile.name}
              </h2>
              <p className="mt-1 text-base font-medium text-zinc-600">
                {data.profile.role}
              </p>
            </div>
            <div className="text-xs text-zinc-600 sm:text-right space-y-1">
              <p>{data.profile.email}</p>
              {data.profile.phone && (
                <p className="font-mono tabular-nums">{data.profile.phone}</p>
              )}
              <p>{data.profile.location}</p>
            </div>
          </header>

          {/* Professional Summary */}
          <section>
            <h3 className="font-mono text-xs font-medium text-zinc-500">
              Professional Summary
            </h3>
            <p className="mt-2 text-sm leading-[1.7] text-zinc-700">
              {data.profile.lead}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-zinc-200">
            {data.disciplines.map((item) => (
              <div key={item.index}>
                <h4 className="font-display text-sm font-semibold text-[#09090B]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  {item.capabilities.join(' · ')}
                </p>
              </div>
            ))}
          </section>

          {/* Professional Experience */}
          <section className="space-y-5 pt-6 border-t border-zinc-200">
            <h3 className="font-mono text-xs font-medium text-zinc-500">
              Professional Experience
            </h3>
            <div className="space-y-6">
              {data.experience.map((item) => (
                <div
                  key={item.id}
                  className="pb-5 border-b border-zinc-100 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-semibold">
                      {item.company} — {item.role}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">{item.location}</p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-700 list-disc pl-5">
                    {item.deliverables.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="space-y-4 pt-6 border-t border-zinc-200">
            <h3 className="font-mono text-xs font-medium text-zinc-500">
              Key Projects
            </h3>
            <div className="space-y-4">
              {data.projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold text-[#09090B]">
                      {project.title} · {project.role}
                    </h4>
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-700">
                    {project.summary}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    Tech Stack: {project.stack.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="pt-6 border-t border-zinc-200 space-y-4">
            <h3 className="font-mono text-xs font-medium text-zinc-500">
              Education
            </h3>
            <div className="space-y-4">
              {data.profile.education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-[#09090B]">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-zinc-600">{edu.institution}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
