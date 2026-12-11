import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  imgClassName = '',
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-zinc-200/70 ${className}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col justify-between p-6 bg-gradient-to-br from-zinc-100 via-zinc-200/70 to-zinc-100 text-zinc-800"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            className="w-8 h-8 text-zinc-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="6" y="10" width="52" height="44" rx="4" />
            <path d="M6 42l14-14 12 12 8-8 18 18" />
            <circle cx="22" cy="22" r="3" />
          </svg>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-zinc-900">
              {fallbackTitle}
            </p>
            {fallbackSubtitle && (
              <p className="mt-1 text-xs text-zinc-500">{fallbackSubtitle}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
