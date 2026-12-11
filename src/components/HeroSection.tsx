import { ArrowDownRight, FileCheck2, FileText } from 'lucide-react';
import { MetricItem, PortfolioData } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  profile: PortfolioData['profile'];
  metrics: MetricItem[];
  onExploreWork: () => void;
  onOpenPdfResume: () => void;
  onOpenAtsPdfResume: () => void;
  onOpenResume: () => void;
}

const RIBBON_ITEMS = [
  'React Native',
  'React.js',
  'TypeScript',
  'Redux Toolkit',
  'Hermes & Performance',
  'Firebase & Native Modules',
  'CI/CD & Fastlane',
];

export function HeroSection({
  profile,
  metrics,
  onExploreWork,
  onOpenPdfResume,
  onOpenAtsPdfResume,
  onOpenResume,
}: HeroSectionProps) {
  return (
    <section id="top" className="pt-12 pb-8 md:pt-20 md:pb-12">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Balanced 2-Column Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-zinc-500">
                {profile.kicker}
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.3vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-[#09090B]">
                {profile.headline}
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.68] text-zinc-600 max-w-[58ch]">
                {profile.lead}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onExploreWork}
                className="min-h-12 px-6 py-3 inline-flex items-center gap-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-xl hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenPdfResume}
                className="min-h-12 px-5 py-3 inline-flex items-center gap-2 text-sm font-semibold text-[#09090B] bg-white border border-zinc-300 rounded-xl hover:border-[#2563EB] hover:text-[#2563EB] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={onOpenAtsPdfResume}
                className="min-h-12 px-5 py-3 inline-flex items-center gap-2 text-sm font-semibold text-[#09090B] bg-white border border-zinc-300 rounded-xl hover:border-[#2563EB] hover:text-[#2563EB] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                <span>ATS Compatible Resume</span>
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="min-h-12 px-2 py-3 inline-flex items-center gap-2 text-sm font-semibold text-[#09090B] hover:text-[#2563EB] border-b border-zinc-300 hover:border-[#2563EB] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Other</span>
              </button>
            </div>
          </div>

          {/* Right Column: Matching-Height Studio Photograph */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-zinc-200 bg-white">
              <MediaFrame
                src={profile.heroImage}
                alt={profile.heroImageAlt}
                fallbackTitle={profile.name}
                fallbackSubtitle={profile.role}
                priority
                className="w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Row Below Hero Split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-mono text-2xl md:text-3xl font-medium tracking-tight text-[#09090B] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-zinc-900">
                {metric.label}
              </p>
              <p className="text-xs leading-relaxed text-zinc-500">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Section Ribbon */}
      <div
        aria-hidden="true"
        className="mt-14 md:mt-20 border-y border-zinc-200/90 bg-white py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-portfolio-marquee">
          {[0, 1].map((loopIndex) => (
            <div key={loopIndex} className="flex items-center shrink-0">
              {RIBBON_ITEMS.map((item) => (
                <div
                  key={`${loopIndex}-${item}`}
                  className="flex items-center text-sm text-zinc-500 whitespace-nowrap"
                >
                  <span className="px-6 font-medium text-zinc-600">{item}</span>
                  <span className="text-zinc-300">·</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
