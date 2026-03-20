import html2canvas from 'html2canvas';

export async function generateShareImage(elementRef) {
  if (!elementRef) return null;

  const canvas = await html2canvas(elementRef, {
    scale: 2,
    backgroundColor: null,
    useCORS: true,
    logging: false,
  });

  return canvas;
}

export function downloadImage(canvas, filename = 'ai-together-result.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function shareImage(canvas) {
  try {
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, 'image/png'),
    );
    const file = new File([blob], 'ai-together-result.png', {
      type: 'image/png',
    });

    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({
        title: 'AI 逗陣用 — 我的 AI 段位',
        files: [file],
      });
      return true;
    }
  } catch {
    // Fallback: download
  }
  return false;
}
