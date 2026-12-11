import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download, Minus, Plus, X } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfResumeModalProps {
  open: boolean;
  name: string;
  pdfUrl: string;
  title?: string;
  downloadFilename?: string;
  onClose: () => void;
}

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 1.75;
const ZOOM_STEP = 0.25;

export function PdfResumeModal({
  open,
  name,
  pdfUrl,
  title,
  downloadFilename,
  onClose,
}: PdfResumeModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);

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

  // Load PDF document via same-origin fetch so browser iframe PDF blockers never interfere
  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    let activeTask: pdfjsLib.PDFDocumentLoadingTask | null = null;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    async function loadPdf() {
      setLoading(true);
      setError('');
      setNumPages(0);
      setPdfDoc(null);

      try {
        const response = await fetch(pdfUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch resume (${response.status})`);
        }
        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        activeTask = pdfjsLib.getDocument({ data: buffer });
        const doc = await activeTask.promise;
        if (cancelled) {
          await doc.cleanup();
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError('Unable to display the PDF preview. You can still download the file directly.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      if (loadedDoc) {
        loadedDoc.cleanup().catch(() => {});
      }
      if (activeTask) {
        activeTask.destroy().catch(() => {});
      }
    };
  }, [open, pdfUrl]);

  // Render all PDF pages to high-DPI canvases whenever the document or zoom changes
  useEffect(() => {
    if (!open || !pdfDoc || !containerRef.current) return;

    let cancelled = false;
    const container = containerRef.current;
    const renderTasks: pdfjsLib.RenderTask[] = [];

    async function renderPages() {
      container.innerHTML = '';
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const maxCssWidth = Math.min(container.clientWidth - 32, 820);

      for (let pageNumber = 1; pageNumber <= pdfDoc!.numPages; pageNumber++) {
        if (cancelled) return;

        const page = await pdfDoc!.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = maxCssWidth > 0 ? maxCssWidth / baseViewport.width : 1;
        const cssScale = fitScale * zoom;
        const displayViewport = page.getViewport({ scale: cssScale });
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const pageWrapper = document.createElement('div');
        pageWrapper.className =
          'bg-white rounded-lg shadow-sm border border-zinc-200/90 overflow-hidden shrink-0';
        pageWrapper.style.width = `${Math.floor(displayViewport.width)}px`;

        const canvas = document.createElement('canvas');
        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(displayViewport.width)}px`;
        canvas.style.height = `${Math.floor(displayViewport.height)}px`;
        canvas.style.display = 'block';
        canvas.setAttribute('aria-label', `${name} Resume — Page ${pageNumber}`);

        pageWrapper.appendChild(canvas);
        container.appendChild(pageWrapper);

        const ctx = canvas.getContext('2d');
        if (!ctx) continue;

        const task = page.render({
          canvasContext: ctx,
          viewport: renderViewport,
          canvas,
        });
        renderTasks.push(task);

        try {
          await task.promise;
        } catch (err) {
          if (!cancelled) {
            console.error(err);
          }
        }
      }
    }

    renderPages();

    return () => {
      cancelled = true;
      renderTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // Ignore already completed render tasks
        }
      });
    };
  }, [open, pdfDoc, zoom, name]);

  if (!open) {
    return null;
  }

  const modalTitle = title || `${name} — Resume (PDF)`;
  const downloadName =
    downloadFilename || `${name.replace(/\s+/g, '_')}_Resume.pdf`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-resume-title"
      className="no-print fixed inset-0 z-50 bg-[#09090B]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 md:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-[960px] h-[90vh] rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xl flex flex-col">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 md:px-7 py-3.5 bg-white border-b border-zinc-200 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <h2
              id="pdf-resume-title"
              className="font-display text-sm md:text-base font-semibold text-[#09090B] truncate"
            >
              {modalTitle}
            </h2>
            {numPages > 0 && (
              <span className="font-mono text-xs text-zinc-500 tabular-nums whitespace-nowrap">
                {numPages} {numPages === 1 ? 'page' : 'pages'}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Zoom Controls */}
            <div className="hidden sm:inline-flex items-center bg-zinc-100 rounded-lg p-0.5">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= MIN_ZOOM}
                onClick={() => setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))))}
                className="min-h-9 min-w-9 inline-flex items-center justify-center rounded-md text-zinc-700 hover:bg-white disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-xs text-zinc-700 tabular-nums w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= MAX_ZOOM}
                onClick={() => setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))))}
                className="min-h-9 min-w-9 inline-flex items-center justify-center rounded-md text-zinc-700 hover:bg-white disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-10 px-3.5 py-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Open Tab</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={pdfUrl}
              download={downloadName}
              className="min-h-10 px-4 py-2 inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#09090B] hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF resume"
              className="min-h-10 min-w-10 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-800 hover:bg-zinc-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Native Canvas PDF Viewport (Never blocked by Chrome iframe PDF restrictions) */}
        <div className="flex-1 overflow-auto bg-zinc-100 px-4 py-6">
          {loading && (
            <div className="h-full flex items-center justify-center text-sm font-medium text-zinc-600">
              Loading resume pages…
            </div>
          )}

          {error && (
            <div className="h-full flex flex-col items-center justify-center gap-4 text-center px-6">
              <p className="text-sm font-medium text-zinc-700">{error}</p>
              <a
                href={pdfUrl}
                download={downloadName}
                className="min-h-10 px-4 py-2 inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          )}

          <div
            ref={containerRef}
            className={`flex flex-col items-center gap-5 ${loading || error ? 'hidden' : ''}`}
          />
        </div>
      </div>
    </div>
  );
}
