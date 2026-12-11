import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { ContactSubmission, PortfolioData } from '../types/portfolio';

interface ContactSectionProps {
  profile: PortfolioData['profile'];
  submissions: ContactSubmission[];
  onSubmitInquiry: (submission: Omit<ContactSubmission, 'id' | 'submittedAt'>) => void;
}

const SCOPE_OPTIONS = [
  'Senior React Native Role',
  'Mobile App Architecture',
  'React.js Web Platform',
  'Performance & CI/CD',
];

export function ContactSection({
  profile,
  submissions,
  onSubmitInquiry,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [sentConfirmation, setSentConfirmation] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please complete your name, email address, and project details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address so I can reply.');
      return;
    }

    setErrorMessage('');
    onSubmitInquiry({
      name: trimmedName,
      email: trimmedEmail,
      scope,
      message: trimmedMessage,
    });
    setName('');
    setEmail('');
    setMessage('');
    setSentConfirmation(true);
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-white border-t border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Details & External Profiles */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                04. Start a Conversation
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#09090B]">
                Let’s build reliable mobile & web products together.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
                Available to discuss Senior React Native / React.js engineering opportunities, cross-platform architecture, performance optimization, and end-to-end app delivery.
              </p>

              {/* Direct Email, Phone & Location */}
              <div className="mt-8 pt-6 border-t border-zinc-200 space-y-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Direct Email</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-display text-lg font-semibold text-[#09090B] hover:text-[#2563EB] transition-colors"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="min-h-10 px-3 py-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
                          <span>Copied to clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {profile.phone && (
                  <div>
                    <p className="text-xs font-medium text-zinc-500">Phone</p>
                    <a
                      href={`tel:${profile.phone}`}
                      className="mt-1 inline-block font-mono text-sm font-medium text-zinc-800 hover:text-[#2563EB] transition-colors tabular-nums"
                    >
                      {profile.phone}
                    </a>
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium text-zinc-500">Location</p>
                  <p className="mt-1 text-sm font-medium text-zinc-800">
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>

            {/* External Profile Links */}
            <div className="mt-10 pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-6 text-sm font-medium text-zinc-700">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={profile.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors whitespace-nowrap"
              >
                <span>X / Twitter</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 md:p-8 rounded-2xl border border-zinc-200 bg-[#F8F9FA] space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (sentConfirmation) setSentConfirmation(false);
                    }}
                    placeholder="Priya Sharma"
                    className="mt-2 w-full min-h-11 px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl text-[#09090B] placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (sentConfirmation) setSentConfirmation(false);
                    }}
                    placeholder="priya@company.com"
                    className="mt-2 w-full min-h-11 px-3.5 py-2.5 text-sm bg-white border border-zinc-200 rounded-xl text-[#09090B] placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-zinc-700">
                  Inquiry Topic
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SCOPE_OPTIONS.map((option) => {
                    const active = scope === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setScope(option)}
                        className={`min-h-10 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#09090B] text-white border-[#09090B]'
                            : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-zinc-700"
                >
                  Project or Role Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (sentConfirmation) setSentConfirmation(false);
                  }}
                  placeholder="Tell me about the team, goals, timeline, or links you'd like to share..."
                  className="mt-2 w-full px-3.5 py-3 text-sm bg-white border border-zinc-200 rounded-xl text-[#09090B] placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none resize-y"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {errorMessage}
                </p>
              )}

              {sentConfirmation && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-800 flex items-center justify-between gap-4"
                >
                  <span className="font-medium">
                    Message saved. Thanks for reaching out—I will follow up shortly.
                  </span>
                  <a
                    href={`mailto:${profile.email}?subject=${encodeURIComponent(
                      `${scope} Inquiry`
                    )}`}
                    className="text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
                  >
                    Open in Mail
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="min-h-12 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-xl hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Send Message
                </button>

                {submissions.length > 0 && (
                  <p className="text-xs text-zinc-500 font-mono tabular-nums">
                    {submissions.length}{' '}
                    {submissions.length === 1 ? 'note' : 'notes'} saved locally
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
