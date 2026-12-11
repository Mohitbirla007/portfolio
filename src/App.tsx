/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PdfResumeModal } from './components/PdfResumeModal';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import { ContactSubmission, PortfolioData, ProjectItem } from './types/portfolio';

const PORTFOLIO_STORAGE_KEY = 'react_portfolio_data_v2_mohit';
const SUBMISSIONS_STORAGE_KEY = 'react_portfolio_inquiries_v1';

function loadStoredPortfolio(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO;
    const parsed = JSON.parse(raw) as PortfolioData;
    if (!parsed || !parsed.profile || !Array.isArray(parsed.projects)) {
      return DEFAULT_PORTFOLIO;
    }
    return parsed;
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

function loadStoredSubmissions(): ContactSubmission[] {
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ContactSubmission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(loadStoredPortfolio);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(loadStoredSubmissions);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activePdfResume, setActivePdfResume] = useState<{
    pdfUrl: string;
    title: string;
    downloadFilename: string;
  } | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  useEffect(() => {
    document.title = `${portfolio.profile.name} — ${portfolio.profile.role}`;
  }, [portfolio.profile.name, portfolio.profile.role]);

  const handleSavePortfolio = (updated: PortfolioData) => {
    setPortfolio(updated);
    try {
      window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues gracefully
    }
  };

  const handleResetPortfolio = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    try {
      window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    } catch {
      // Ignore storage issues gracefully
    }
  };

  const handleSubmitInquiry = (
    entry: Omit<ContactSubmission, 'id' | 'submittedAt'>
  ) => {
    const next: ContactSubmission[] = [
      {
        ...entry,
        id: `inq-${Date.now()}`,
        submittedAt: new Date().toISOString(),
      },
      ...submissions,
    ];
    setSubmissions(next);
    try {
      window.localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage issues gracefully
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#09090B]">
      <Header
        brandName={portfolio.profile.name}
        onContactClick={() => scrollToSection('contact')}
      />

      <main className="flex-1">
        <HeroSection
          profile={portfolio.profile}
          metrics={portfolio.metrics}
          onExploreWork={() => scrollToSection('work')}
          onOpenPdfResume={() =>
            setActivePdfResume({
              pdfUrl: '/assets/aistudio/MohitBirla_Resume_HR_61f9d108.pdf',
              title: `${portfolio.profile.name} — Resume (PDF)`,
              downloadFilename: `${portfolio.profile.name.replace(/\s+/g, '_')}_Resume.pdf`,
            })
          }
          onOpenAtsPdfResume={() =>
            setActivePdfResume({
              pdfUrl: '/assets/aistudio/MohitBirla_Resume_AT_55514fd6.pdf',
              title: `${portfolio.profile.name} — ATS Compatible Resume (PDF)`,
              downloadFilename: `${portfolio.profile.name.replace(/\s+/g, '_')}_ATS_Resume.pdf`,
            })
          }
          onOpenResume={() => setResumeOpen(true)}
        />

        <ProjectsSection
          projects={portfolio.projects}
          onSelectProject={setSelectedProject}
        />

        <AboutSection
          profile={portfolio.profile}
          disciplines={portfolio.disciplines}
        />

        <ExperienceSection
          experience={portfolio.experience}
          education={portfolio.profile.education}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ContactSection
          profile={portfolio.profile}
          submissions={submissions}
          onSubmitInquiry={handleSubmitInquiry}
        />
      </main>

      <Footer
        brandName={portfolio.profile.name}
        onOpenCustomize={() => setCustomizeOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        projects={portfolio.projects}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <PdfResumeModal
        open={Boolean(activePdfResume)}
        name={portfolio.profile.name}
        pdfUrl={activePdfResume?.pdfUrl ?? ''}
        title={activePdfResume?.title}
        downloadFilename={activePdfResume?.downloadFilename}
        onClose={() => setActivePdfResume(null)}
      />

      <ResumeModal
        open={resumeOpen}
        data={portfolio}
        onClose={() => setResumeOpen(false)}
      />

      <CustomizeDrawer
        open={customizeOpen}
        data={portfolio}
        onSave={handleSavePortfolio}
        onReset={handleResetPortfolio}
        onClose={() => setCustomizeOpen(false)}
      />
    </div>
  );
}
