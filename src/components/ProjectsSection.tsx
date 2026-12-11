import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

type FilterOption = 'All Work' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Work',
  'Enterprise & GovTech',
  'Social & Commerce',
  'Health & Wellness',
];

export function ProjectsSection({
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Work');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Work') {
      return projects;
    }
    return projects.filter((project) => project.category === activeFilter);
  }, [projects, activeFilter]);

  return (
    <section id="work" className="py-16 md:py-24 scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Section Header & Interactive Filter Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200">
          <div>
            <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
              01. Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#09090B]">
              Shipped products and systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-xl overflow-x-auto max-w-full"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              const count =
                option === 'All Work'
                  ? projects.length
                  : projects.filter((p) => p.category === option).length;

              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`min-h-10 px-3.5 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#09090B] shadow-xs'
                      : 'text-zinc-600 hover:text-[#09090B]'
                  }`}
                >
                  <span>{option}</span>
                  <span className="ml-1.5 font-mono text-[11px] text-zinc-400 tabular-nums">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Bento Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 py-16 text-center rounded-2xl border border-zinc-200 bg-white">
            <p className="font-display text-lg font-semibold text-[#09090B]">
              No projects in {activeFilter} yet
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Select another category or add a project from Customize Portfolio in the footer.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All Work')}
              className="mt-5 min-h-10 px-4 py-2 text-sm font-medium text-[#2563EB] hover:underline cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredProjects.map((project, index) => {
              const isHeroBento =
                activeFilter === 'All Work' && (project.featured || index === 0);

              return (
                <article
                  key={project.id}
                  className={`group rounded-2xl border border-zinc-200 bg-white overflow-hidden transition-colors duration-200 hover:border-zinc-300 ${
                    isHeroBento ? 'md:col-span-2' : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`w-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] ${
                      isHeroBento ? 'lg:grid lg:grid-cols-12 lg:items-stretch' : 'h-full'
                    }`}
                  >
                    {/* Visual Showcase Slot */}
                    <div
                      className={
                        isHeroBento
                          ? 'lg:col-span-7 overflow-hidden bg-zinc-100'
                          : 'w-full overflow-hidden bg-zinc-100'
                      }
                    >
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.title}
                        fallbackSubtitle={`${project.client} · ${project.year}`}
                        className={
                          isHeroBento
                            ? 'w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]'
                            : 'w-full aspect-[4/3]'
                        }
                        imgClassName="group-hover:scale-[1.02]"
                      />
                    </div>

                    {/* Editorial Details Slot */}
                    <div
                      className={`p-6 md:p-8 flex flex-col justify-between ${
                        isHeroBento ? 'lg:col-span-5' : 'flex-1'
                      }`}
                    >
                      <div>
                        {/* Quiet Unboxed Metadata (Zero Pills) */}
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-zinc-500">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <h3
                          className={`mt-3 font-display font-bold tracking-tight text-[#09090B] group-hover:text-[#2563EB] transition-colors duration-150 ${
                            isHeroBento ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-zinc-600">
                          {project.summary}
                        </p>

                        {/* Quantitative Outcome Line */}
                        <p className="mt-5 pt-4 border-t border-zinc-100 text-sm font-medium text-[#09090B] tabular-nums">
                          {project.impactMetric}
                        </p>
                      </div>

                      {/* Stack Prose + Interactive Affordance */}
                      <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
                        <p className="text-xs text-zinc-500 truncate">
                          {project.stack.join(' · ')}
                        </p>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#09090B] group-hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0">
                          <span>Read Case Study</span>
                          <ArrowUpRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
