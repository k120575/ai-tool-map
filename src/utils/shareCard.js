import { toBlob } from 'html-to-image';

/**
 * Capture a DOM element as a PNG blob.
 * html-to-image uses SVG foreignObject, so the browser itself renders
 * the content — all modern CSS (oklch, backdrop-filter, etc.) works.
 */
export async function generateShareImage(elementRef) {
  if (!elementRef) throw new Error('No element to capture');

  const blob = await toBlob(elementRef, {
    pixelRatio: 2,
    backgroundColor: '#ffffff',
    // Skip elements that may cause cross-origin tainting
    filter: (node) => {
      // Skip <link> stylesheet tags that point to external origins
      if (node.tagName === 'LINK' && node.rel === 'stylesheet') {
        try {
          const url = new URL(node.href, window.location.origin);
          if (url.origin !== window.location.origin) return false;
        } catch { /* keep it */ }
      }
      return true;
    },
    style: {
      // Remove backdrop-filter for consistent rendering
      backdropFilter: 'none',
      webkitBackdropFilter: 'none',
    },
  });

  if (!blob) throw new Error('Failed to generate image blob');
  return blob;
}

export async function downloadImage(blob, filename = 'ai-together-result.png') {
  if (!blob) return;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function shareImage(blob) {
  if (!blob) return false;

  const file = new File([blob], 'ai-together-result.png', {
    type: 'image/png',
  });

  // Try native share (mobile)
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        title: 'AI 逗陣用 — 我的 AI 段位',
        text: '看看我的 AI 段位！你也來測測看 👉',
        files: [file],
      });
      return true;
    }
  } catch (err) {
    if (err.name !== 'AbortError') {
      console.warn('Native share failed:', err);
    }
  }

  // Fallback: copy image to clipboard (desktop)
  try {
    if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      return 'copied';
    }
  } catch (err) {
    console.warn('Clipboard copy failed:', err);
  }

  return false;
}
