interface FooterProps {
  brandName: string;
  onOpenCustomize: () => void;
  onOpenResume: () => void;
}

export function Footer({
  brandName,
  onOpenCustomize,
  onOpenResume,
}: FooterProps) {
  return (
    <footer className="no-print border-t border-zinc-200 bg-[#F8F9FA] py-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} {brandName}. Built with React & TypeScript.
        </p>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
          <a href="#work" className="hover:text-[#09090B] transition-colors whitespace-nowrap">
            Work
          </a>
          <a href="#about" className="hover:text-[#09090B] transition-colors whitespace-nowrap">
            About
          </a>
          <a href="#experience" className="hover:text-[#09090B] transition-colors whitespace-nowrap">
            Experience
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="hover:text-[#09090B] transition-colors whitespace-nowrap cursor-pointer"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={onOpenCustomize}
            className="text-[#2563EB] hover:text-[#1D4ED8] hover:underline transition-colors whitespace-nowrap cursor-pointer"
          >
            Customize Portfolio
          </button>
        </div>
      </div>
    </footer>
  );
}
