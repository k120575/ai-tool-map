import html2canvas from 'html2canvas';

// html2canvas doesn't support oklch() colors at all — it throws when it
// encounters them anywhere in the stylesheet, not just in computed styles.
// We must rewrite every oklch() literal inside <style> elements of the
// cloned document before html2canvas tries to parse the CSS.

const OKLCH_TO_HEX = {
  'oklch(0.97 0.02 260)':   '#eef2ff',
  'oklch(0.93 0.04 260)':   '#e0e7ff',
  'oklch(0.87 0.08 260)':   '#c7d2fe',
  'oklch(0.78 0.12 260)':   '#a5b4fc',
  'oklch(0.68 0.16 260)':   '#818cf8',
  'oklch(0.58 0.2 260)':    '#6366f1',
  'oklch(0.5 0.2 260)':     '#4f46e5',
  'oklch(0.42 0.18 260)':   '#4338ca',
  'oklch(0.35 0.15 260)':   '#3730a3',
  'oklch(0.28 0.12 260)':   '#312e81',
  'oklch(0.75 0.18 160)':   '#34d399',
  'oklch(0.65 0.2 160)':    '#10b981',
  'oklch(0.55 0.2 160)':    '#059669',
  'oklch(0.985 0.002 260)': '#fafafa',
  'oklch(0.96 0.005 260)':  '#f4f4f5',
  'oklch(0.92 0.008 260)':  '#e4e4e7',
  'oklch(0.87 0.01 260)':   '#d4d4d8',
  'oklch(0.7 0.015 260)':   '#a1a1aa',
  'oklch(0.55 0.02 260)':   '#71717a',
  'oklch(0.45 0.02 260)':   '#52525b',
  'oklch(0.35 0.02 260)':   '#3f3f46',
  'oklch(0.25 0.02 260)':   '#27272a',
  'oklch(0.18 0.02 260)':   '#18181b',
};

/**
 * Replace all oklch() colour functions in every <style> tag of the given
 * document so that html2canvas can parse the CSS without errors.
 */
function replaceOklchInStyles(doc) {
  const styles = doc.querySelectorAll('style');
  for (const style of styles) {
    let css = style.textContent;
    // Replace known oklch values with exact hex equivalents
    for (const [oklch, hex] of Object.entries(OKLCH_TO_HEX)) {
      css = css.replaceAll(oklch, hex);
    }
    // Catch any remaining oklch() calls we may have missed and replace
    // with a neutral grey so html2canvas doesn't throw
    css = css.replace(/oklch\([^)]*\)/g, '#888888');
    style.textContent = css;
  }
}

export async function generateShareImage(elementRef) {
  if (!elementRef) throw new Error('No element to capture');

  const canvas = await html2canvas(elementRef, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
    onclone: (clonedDoc, clonedEl) => {
      // Rewrite oklch() in all stylesheets so html2canvas can parse them
      replaceOklchInStyles(clonedDoc);

      clonedEl.style.backdropFilter = 'none';
      clonedEl.style.webkitBackdropFilter = 'none';
      clonedEl.style.border = 'none';
      clonedEl.style.boxShadow = 'none';
      // Ensure the gradient background is solid
      if (!clonedEl.style.background || clonedEl.style.background === '') {
        clonedEl.style.background = 'linear-gradient(135deg, #f8faff 0%, #eef2ff 50%, #f0fdf4 100%)';
      }
    },
  });

  return canvas;
}

export async function downloadImage(canvas, filename = 'ai-together-result.png') {
  if (!canvas) return;

  // Use blob-based download (more reliable than toDataURL for large images)
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );
  if (!blob) {
    // Fallback to toDataURL if toBlob fails
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function shareImage(canvas) {
  if (!canvas) return false;

  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/png'),
  );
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
