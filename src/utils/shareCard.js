import { toBlob } from 'html-to-image';

/**
 * Fetch the Google Fonts CSS and inline all font files as base64 data URIs
 * so that html-to-image can embed them in the SVG without CORS issues.
 */
async function buildFontFaceCSS() {
  const fontURL =
    'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+TC:wght@400;500;700;900&display=swap';

  try {
    // Fetch the CSS (need browser UA to get woff2 URLs)
    const res = await fetch(fontURL);
    if (!res.ok) return '';
    let css = await res.text();

    // Find all url(...) references and inline them as base64
    const urlMatches = [...css.matchAll(/url\((https:\/\/[^)]+)\)/g)];
    await Promise.all(
      urlMatches.map(async (match) => {
        try {
          const fontRes = await fetch(match[1]);
          if (!fontRes.ok) return;
          const blob = await fontRes.blob();
          const reader = new FileReader();
          const dataURL = await new Promise((resolve) => {
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
          });
          css = css.replaceAll(match[1], dataURL);
        } catch { /* skip this font file */ }
      }),
    );
    return css;
  } catch {
    return '';
  }
}

// Cache the font CSS so we only fetch once
let fontCSSPromise = null;
function getFontCSS() {
  if (!fontCSSPromise) {
    fontCSSPromise = buildFontFaceCSS();
  }
  return fontCSSPromise;
}

/**
 * Capture a DOM element as a PNG blob.
 * html-to-image uses SVG foreignObject, so the browser itself renders
 * the content — all modern CSS (oklch, backdrop-filter, etc.) works.
 */
export async function generateShareImage(elementRef) {
  if (!elementRef) throw new Error('No element to capture');

  // Pre-fetch font CSS with inlined fonts
  const fontCSS = await getFontCSS();

  const blob = await toBlob(elementRef, {
    pixelRatio: 2,
    backgroundColor: '#ffffff',
    // Skip cross-origin <link> stylesheets to avoid SecurityError
    filter: (node) => {
      if (node.tagName === 'LINK' && node.getAttribute?.('rel') === 'stylesheet') {
        const href = node.getAttribute('href') || '';
        if (href.includes('fonts.googleapis.com')) return false;
      }
      return true;
    },
    // Inject inlined font-face rules so text renders with correct fonts
    fontEmbedCSS: fontCSS,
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
  if (typeof navigator.canShare === 'function') {
    try {
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'AI 逗陣用 — 我的 AI 段位',
          text: '看看我的 AI 段位！你也來測測看 👉',
          files: [file],
        });
        return 'shared';
      }
    } catch (err) {
      // User cancelled — not an error
      if (err.name === 'AbortError') return 'cancelled';
      console.warn('Native share failed:', err);
    }
  }

  // Fallback: copy image to clipboard (desktop)
  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ]);
      return 'copied';
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  }

  // Both share and clipboard failed
  return false;
}
