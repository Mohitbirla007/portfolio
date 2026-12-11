import { FormEvent, useEffect, useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { PortfolioData, ProjectCategory, ProjectItem } from '../types/portfolio';

interface CustomizeDrawerProps {
  open: boolean;
  data: PortfolioData;
  onSave: (updated: PortfolioData) => void;
  onReset: () => void;
  onClose: () => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Enterprise & GovTech',
  'Social & Commerce',
  'Health & Wellness',
];

export function CustomizeDrawer({
  open,
  data,
  onSave,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects'>('profile');
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Add project form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ProjectCategory>('Enterprise & GovTech');
  const [newClient, setNewClient] = useState('');
  const [newYear, setNewYear] = useState('2026');
  const [newSummary, setNewSummary] = useState('');
  const [newImpact, setNewImpact] = useState('');
  const [newStack, setNewStack] = useState('React Native, TypeScript, Redux Toolkit');

  useEffect(() => {
    setDraft(data);
  }, [data, open]);

  useEffect(() => {
    if (!open) return;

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

  if (!open) {
    return null;
  }

  const handleProfileSave = (event: FormEvent) => {
    event.preventDefault();
    onSave(draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleAddProject = (event: FormEvent) => {
    event.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;

    const created: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      year: newYear.trim() || '2026',
      client: newClient.trim() || 'Independent Project',
      role: draft.profile.role,
      summary: newSummary.trim(),
      impactMetric: newImpact.trim() || 'Built with React and TypeScript',
      stack: newStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      image: '/src/assets/images/project_dev_cli_docs_1796988676952.jpg',
      imageAlt: `${newTitle.trim()} project showcase`,
      aspect: '4:3',
      liveUrl: '',
      repoUrl: draft.profile.githubUrl,
      challenge: newSummary.trim(),
      architecture: `Engineered using ${newStack} with strict TypeScript contracts and responsive layouts.`,
      outcome: newImpact.trim() || 'Delivered cleanly to production with responsive performance.',
      highlights: [
        'Modular React component architecture',
        'Accessible keyboard and screen-reader support',
      ],
    };

    const updated: PortfolioData = {
      ...draft,
      projects: [created, ...draft.projects],
    };
    setDraft(updated);
    onSave(updated);
    setNewTitle('');
    setNewClient('');
    setNewSummary('');
    setNewImpact('');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  };

  const handleDeleteProject = (projectId: string) => {
    const updated: PortfolioData = {
      ...draft,
      projects: draft.projects.filter((p) => p.id !== projectId),
    };
    setDraft(updated);
    onSave(updated);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${draft.profile.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drawer-title"
      className="no-print fixed inset-0 z-50 bg-[#09090B]/55 backdrop-blur-xs flex justify-end"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl h-full bg-white border-l border-zinc-200 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-zinc-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="customize-drawer-title"
              className="font-display text-xl font-bold text-[#09090B]"
            >
              Customize Portfolio
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Changes save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-zinc-200 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`min-h-9 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-white text-[#09090B] shadow-xs'
                  : 'text-zinc-600 hover:text-[#09090B]'
              }`}
            >
              Profile & Links
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('projects')}
              className={`min-h-9 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'projects'
                  ? 'bg-white text-[#09090B] shadow-xs'
                  : 'text-zinc-600 hover:text-[#09090B]'
              }`}
            >
              Projects ({draft.projects.length})
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-9 px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-[#09090B] bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'profile' ? (
            <form id="profile-editor-form" onSubmit={handleProfileSave} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={draft.profile.name}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, name: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Role Title
                  </label>
                  <input
                    type="text"
                    value={draft.profile.role}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, role: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700">
                  Hero Kicker
                </label>
                <input
                  type="text"
                  value={draft.profile.kicker}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: { ...draft.profile, kicker: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full min-h-10 px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700">
                  Hero Headline
                </label>
                <textarea
                  rows={2}
                  value={draft.profile.headline}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: { ...draft.profile, headline: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700">
                  Introduction Copy
                </label>
                <textarea
                  rows={3}
                  value={draft.profile.lead}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      profile: { ...draft.profile, lead: e.target.value },
                    })
                  }
                  className="mt-1.5 w-full px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={draft.profile.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, email: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={draft.profile.phone}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, phone: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    Location
                  </label>
                  <input
                    type="text"
                    value={draft.profile.location}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, location: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-sm border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={draft.profile.githubUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, githubUrl: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-xs border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={draft.profile.linkedinUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, linkedinUrl: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-xs border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-zinc-700">
                    X / Twitter URL
                  </label>
                  <input
                    type="url"
                    value={draft.profile.xUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        profile: { ...draft.profile, xUrl: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full min-h-10 px-3 py-2 text-xs border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  Save Profile
                </button>
                {savedNotice && (
                  <span className="text-xs font-medium text-[#2563EB]">
                    Changes saved
                  </span>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-8">
              {/* Add New Project Form */}
              <form
                onSubmit={handleAddProject}
                className="p-4 rounded-xl border border-zinc-200 bg-[#F8F9FA] space-y-4"
              >
                <p className="font-display text-sm font-semibold text-[#09090B]">
                  Add New Project
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Project title"
                    className="min-h-10 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as ProjectCategory)
                    }
                    className="min-h-10 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newClient}
                    onChange={(e) => setNewClient(e.target.value)}
                    placeholder="Client or organization"
                    className="min-h-10 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    placeholder="Year (e.g. 2026)"
                    className="min-h-10 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <textarea
                  rows={2}
                  required
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Concise 1-2 sentence summary of what you built..."
                  className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />

                <input
                  type="text"
                  value={newImpact}
                  onChange={(e) => setNewImpact(e.target.value)}
                  placeholder="Measured impact (e.g. Cut load time by 45% across 20k visits)"
                  className="w-full min-h-10 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />

                <input
                  type="text"
                  value={newStack}
                  onChange={(e) => setNewStack(e.target.value)}
                  placeholder="Tech stack (comma-separated)"
                  className="w-full min-h-10 px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:border-[#2563EB] focus:outline-none"
                />

                <button
                  type="submit"
                  className="min-h-10 px-4 py-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#09090B] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </form>

              {/* Current Projects List */}
              <div className="divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {draft.projects.map((project) => (
                  <div
                    key={project.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#09090B] truncate">
                        {project.title}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {project.category} · {project.year}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id)}
                      aria-label={`Remove ${project.title}`}
                      className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Reset Bar */}
        <div className="px-6 py-4 border-t border-zinc-200 bg-[#F8F9FA] flex items-center justify-between gap-4">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-10 px-3 py-2 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 hover:text-red-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset to Default</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onReset();
                  setConfirmReset(false);
                }}
                className="min-h-10 px-3 py-1.5 text-xs font-semibold text-white bg-red-700 hover:bg-red-800 rounded-lg whitespace-nowrap cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-10 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-[#09090B] whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="min-h-10 px-4 py-2 text-xs font-semibold text-[#09090B] bg-white border border-zinc-200 hover:bg-zinc-100 rounded-lg whitespace-nowrap cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
