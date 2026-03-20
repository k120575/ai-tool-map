import html2canvas from 'html2canvas';

export async function generateShareImage(elementRef) {
  if (!elementRef) throw new Error('No element to capture');

  // html2canvas doesn't support backdrop-filter or oklch colors well.
  // Force a solid white background and ensure fonts are loaded.
  const canvas = await html2canvas(elementRef, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
    // Remove backdrop-filter temporarily for accurate rendering
    onclone: (clonedDoc, clonedEl) => {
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

export function downloadImage(canvas, filename = 'ai-together-result.png') {
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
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
