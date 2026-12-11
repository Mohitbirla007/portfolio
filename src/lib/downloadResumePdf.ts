import { domToCanvas } from 'modern-screenshot';
import { jsPDF } from 'jspdf';

const PAGE_RATIO = 297 / 210;
const CAPTURE_WIDTH_PX = 794;

interface Block {
  top: number;
  bottom: number;
  kind: 'keep' | 'flow';
}

/**
 * Renders a resume element to an A4 PDF and starts a file download.
 * Breaks fall between entries so a line of text is never sliced in half.
 */
export async function downloadResumePdf(source: HTMLElement, filename: string): Promise<void> {
  await document.fonts.ready;

  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.cssText = [
    'position:fixed',
    'left:0',
    'top:0',
    `width:${CAPTURE_WIDTH_PX}px`,
    'z-index:-1',
    'pointer-events:none',
    'background:#ffffff',
  ].join(';');

  const clone = source.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
  clone.style.width = `${CAPTURE_WIDTH_PX}px`;
  clone.style.maxWidth = `${CAPTURE_WIDTH_PX}px`;
  clone.style.background = '#ffffff';
  clone.style.boxSizing = 'border-box';
  applyDocumentLayout(clone);
  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    const blocks = collectBlocks(clone);
    const rootHeight = clone.getBoundingClientRect().height;
    const canvas = await domToCanvas(clone, {
      scale: 2,
      backgroundColor: '#ffffff',
      width: CAPTURE_WIDTH_PX,
      onCloneNode: (node) => {
        if (!(node instanceof HTMLElement)) return;
        [node, ...node.querySelectorAll<HTMLElement>('*')].forEach((el) => {
          el.style.setProperty('height', 'auto', 'important');
          el.style.setProperty('max-height', 'none', 'important');
          const keepOneLine = el.style.whiteSpace === 'nowrap' || el.classList.contains('tabular-nums');
          if (keepOneLine) {
            el.style.setProperty('white-space', 'nowrap', 'important');
            el.style.setProperty('text-wrap', 'nowrap', 'important');
            el.style.setProperty('flex-shrink', '0', 'important');
            el.style.setProperty('width', 'max-content', 'important');
            return;
          }
          el.style.setProperty('text-wrap', 'wrap', 'important');
        });
      },
    });
    const pdf = buildPdf(canvas, rootHeight, blocks);
    pdf.setProperties({ title: filename.replace(/\.pdf$/i, '').replace(/_/g, ' ') });
    await Promise.resolve(pdf.save(filename));
  } finally {
    host.remove();
  }
}

function applyDocumentLayout(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('*').forEach((el) => {
    const className = typeof el.className === 'string' ? el.className : '';
    // text-wrap: balance paints overlapping lines in the captured PDF.
    el.style.setProperty('text-wrap', 'wrap');
    if (className.includes('md:grid-cols-3')) {
      el.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
    }
    if (className.includes('sm:flex-row')) {
      el.style.flexDirection = 'row';
    }
    if (className.includes('sm:items-end')) {
      el.style.alignItems = 'flex-end';
    }
    if (className.includes('sm:text-right')) {
      el.style.textAlign = 'right';
    }
    if (className.includes('md:p-12')) {
      el.style.padding = '48px';
    }
    if (className.includes('tabular-nums')) {
      el.style.whiteSpace = 'nowrap';
      el.style.flexShrink = '0';
    }
    if (el.tagName === 'H4' || className.includes('font-semibold')) {
      el.style.lineHeight = '1.45';
      el.style.minWidth = '0';
      const parentClass = typeof el.parentElement?.className === 'string' ? el.parentElement.className : '';
      if (parentClass.includes('justify-between')) {
        el.style.flex = '1 1 0%';
      }
    }
  });
}

function collectBlocks(root: HTMLElement): Block[] {
  const rootTop = root.getBoundingClientRect().top;
  const blocks: Block[] = [];
  root.querySelectorAll<HTMLElement>('h3, h4, p, li').forEach((el) => {
    const kind = classifyBlock(el);
    if (!kind) return;
    const rect = el.getBoundingClientRect();
    blocks.push({
      top: rect.top - rootTop,
      bottom: rect.bottom - rootTop,
      kind,
    });
  });
  return blocks.sort((a, b) => a.top - b.top);
}

function classifyBlock(el: HTMLElement): Block['kind'] | null {
  const className = typeof el.className === 'string' ? el.className : '';
  if (el.tagName === 'H3' || el.tagName === 'H4') return 'keep';
  if (el.tagName === 'LI') return 'flow';
  if (el.tagName === 'P') {
    if (className.includes('font-semibold') || className.includes('font-bold')) return 'keep';
    if (className.includes('leading-relaxed') || className.includes('text-sm')) return 'flow';
    return 'keep';
  }
  return null;
}

function buildPdf(canvas: HTMLCanvasElement, rootHeight: number, blocks: Block[]) {
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
  const pageWidthMm = pdf.internal.pageSize.getWidth();
  const scaleY = canvas.height / rootHeight;
  const pageHeightPx = Math.floor(canvas.width * PAGE_RATIO);
  // Leave a sliver so rounding cannot push a slice past the physical page.
  const pageHeightCss = (pageHeightPx / scaleY) * 0.985;

  let offsetCss = 0;
  let pageIndex = 0;

  while (offsetCss < rootHeight - 1 && pageIndex < 12) {
    const nextCss = chooseBreak(blocks, offsetCss, pageHeightCss, rootHeight);
    const offsetY = Math.round(offsetCss * scaleY);
    const endY = Math.min(canvas.height, Math.round(nextCss * scaleY));
    const sliceHeight = Math.max(1, endY - offsetY);

    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = canvas.width;
    pageCanvas.height = sliceHeight;
    const pageCtx = pageCanvas.getContext('2d');
    if (!pageCtx) {
      throw new Error('Could not create a PDF page.');
    }
    pageCtx.fillStyle = '#ffffff';
    pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
    pageCtx.drawImage(
      canvas,
      0,
      offsetY,
      canvas.width,
      sliceHeight,
      0,
      0,
      canvas.width,
      sliceHeight,
    );

    if (pageIndex > 0) {
      pdf.addPage();
    }
    const heightMm = (sliceHeight / canvas.width) * pageWidthMm;
    pdf.addImage(pageCanvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, 0, pageWidthMm, heightMm);

    if (nextCss <= offsetCss) break;
    offsetCss = nextCss;
    pageIndex += 1;
  }

  return pdf;
}

function chooseBreak(blocks: Block[], offsetCss: number, pageHeightCss: number, rootHeight: number) {
  const limit = offsetCss + pageHeightCss;
  if (limit >= rootHeight - 1) return rootHeight;

  let breakAt = limit;
  for (const block of blocks) {
    if (block.bottom <= offsetCss + 1) continue;
    if (block.top >= limit) {
      breakAt = block.top;
      break;
    }
    if (block.bottom > limit) {
      breakAt = block.top - offsetCss > pageHeightCss * 0.35 ? block.top : limit;
      break;
    }
  }

  return avoidOrphanHeading(blocks, offsetCss, breakAt);
}

function avoidOrphanHeading(blocks: Block[], offsetCss: number, breakAt: number) {
  const index = blocks.findIndex((block) => block.top >= breakAt - 0.5);
  if (index <= 0) return breakAt;

  let start = index;
  while (start > 0 && blocks[start - 1].kind === 'keep' && blocks[start - 1].top > offsetCss + 24) {
    start -= 1;
  }
  if (start < index) return blocks[start].top;
  return breakAt;
}
