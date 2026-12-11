import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EducationItem, ExperienceItem } from '../types/portfolio';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  education: EducationItem[];
  onOpenResume: () => void;
}

export function ExperienceSection({
  experience,
  education,
  onOpenResume,
}: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(experience[0]?.id ?? '');

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="experience" className="py-16 md:py-24 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-zinc-200">
          <div>
            <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
              03. Experience & Education
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#09090B]">
              Career timeline
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="min-h-10 self-start sm:self-auto text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Printable Resume
          </button>
        </div>

        {/* Interactive Editorial Ledger */}
        <div className="divide-y divide-zinc-200 border-b border-zinc-200">
          {experience.map((item) => {
            const isOpen = expandedId === item.id;

            return (
              <div key={item.id} className="py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleRow(item.id)}
                  className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start group cursor-pointer"
                >
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs md:text-sm font-medium text-zinc-500 tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{item.location}</p>
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg md:text-xl font-semibold tracking-tight text-[#09090B] group-hover:text-[#2563EB] transition-colors">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-600">
                      {item.company}
                    </p>
                  </div>

                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-zinc-700">
                      {item.headlineImpact}
                    </p>
                  </div>

                  <div className="md:col-span-1 flex md:justify-end pt-1">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 group-hover:text-[#09090B]">
                      <span className="md:hidden">
                        {isOpen ? 'Hide details' : 'View deliverables'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#2563EB]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-5 pt-5 border-t border-zinc-200/70 grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="hidden md:block md:col-span-3" />
                    <div className="md:col-span-9 space-y-4">
                      <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-600 list-disc pl-5 marker:text-zinc-400">
                        {item.deliverables.map((deliverable, idx) => (
                          <li key={idx}>{deliverable}</li>
                        ))}
                      </ul>
                      <p className="text-xs font-medium text-zinc-500">
                        Stack: {item.stack.join(' · ')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Academic Background */}
        {education.length > 0 && (
          <div className="mt-16">
            <p className="font-mono text-xs font-medium text-zinc-500">
              Education
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-7 rounded-2xl border border-zinc-200 bg-white flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                      {edu.period}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#09090B]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                      {edu.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
