import { Download } from 'lucide-react';
import { DisciplineItem, PortfolioData } from '../types/portfolio';

interface AboutSectionProps {
  profile: PortfolioData['profile'];
  disciplines: DisciplineItem[];
}

export function AboutSection({ profile, disciplines }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-white border-y border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Engineering Biography & Core Delivery Footprint */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                02. Engineering Practice
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#09090B]">
                {profile.aboutHeading}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] md:text-base leading-[1.7] text-zinc-600">
              {profile.aboutBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Real Production Footprint & Original Resume Download */}
            <div className="pt-6 mt-6 border-t border-zinc-200 space-y-4">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Release & Ecosystem Delivery
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                  Apple App Store · Google Play Store · CodePush OTA · Fastlane · GitHub Actions · Aadhaar eKYC / FaceRD / eSign
                </p>
              </div>

              <a
                href="/assets/aistudio/MohitBirla_Resume_HR_61f9d108.pdf"
                download="Mohit_Birla_Resume.pdf"
                className="min-h-10 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Original Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Structured 3-Row Technical Skills Matrix */}
          <div className="lg:col-span-7 divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {disciplines.map((discipline) => (
              <div
                key={discipline.index}
                className="py-7 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6"
              >
                <div className="sm:col-span-1">
                  <span className="font-mono text-sm font-medium text-[#2563EB] tabular-nums">
                    {discipline.index}
                  </span>
                </div>

                <div className="sm:col-span-11">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#09090B]">
                    {discipline.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-zinc-600">
                    {discipline.summary}
                  </p>
                  <p className="mt-3.5 text-xs font-medium text-zinc-500 leading-relaxed">
                    {discipline.capabilities.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
