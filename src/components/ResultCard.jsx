import { useRef, useState } from 'react';
import RankBadge from './RankBadge';
import ToolChart from './ToolChart';
import { generateShareImage, downloadImage, shareImage } from '../utils/shareCard';

export default function ResultCard({
  toolCount,
  topTools,
  twinCount,
  occupation,
  city,
}) {
  const cardRef = useRef(null);
  const [sharing, setSharing] = useState(false);
  const [toast, setToast] = useState('');

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  }

  async function handleDownload() {
    setSharing(true);
    try {
      const canvas = await generateShareImage(cardRef.current);
      downloadImage(canvas);
      showToast('圖片已下載！');
    } catch (err) {
      console.error('Failed to generate image:', err);
      showToast('圖片生成失敗，請再試一次');
    }
    setSharing(false);
  }

  async function handleShare() {
    setSharing(true);
    try {
      const canvas = await generateShareImage(cardRef.current);
      const result = await shareImage(canvas);
      if (result === 'copied') {
        showToast('圖片已複製到剪貼簿！');
      } else if (result === true) {
        showToast('分享成功！');
      } else {
        // Native share & clipboard both unavailable — fall back to download
        await downloadImage(canvas);
        showToast('已改為下載圖片');
      }
    } catch (err) {
      console.error('Failed to share:', err);
      // Last resort: try downloading even if generateShareImage partially failed
      try {
        const canvas = await generateShareImage(cardRef.current);
        await downloadImage(canvas);
        showToast('已改為下載圖片');
      } catch {
        showToast('分享失敗，請再試一次');
      }
    }
    setSharing(false);
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* The card to capture */}
      <div
        ref={cardRef}
        className="rounded-2xl p-7 sm:p-9 space-y-6 sm:space-y-7"
        style={{
          background: 'linear-gradient(135deg, #f8faff 0%, #eef2ff 50%, #f0fdf4 100%)',
          border: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        {/* Header */}
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-3">你的 AI 段位</p>
          <div className="flex justify-center">
            <RankBadge toolCount={toolCount} />
          </div>
          <p className="text-sm text-gray-600 mt-4">
            使用 <span className="font-bold" style={{ color: '#5b5fc7' }}>{toolCount}</span> 個 AI 工具
          </p>
        </div>

        {/* Divider */}
        <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, #d4d4d8, transparent)' }} />

        {/* Top tools */}
        {topTools && topTools.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-600 mb-4">
              🏆 跟你同職業的人最常用
            </h4>
            <ToolChart
              tools={topTools.slice(0, 3)}
              maxCount={topTools[0]?.count}
            />
          </div>
        )}

        {/* Twin count */}
        <div style={{ background: 'rgba(255,255,255,0.65)' }} className="rounded-xl p-5 text-center">
          <p className="text-sm text-gray-600">🪞 你的 AI 雙胞胎</p>
          <p className="text-3xl sm:text-4xl font-black mt-2 animate-count-up tabular-nums" style={{ color: '#5b5fc7' }}>
            {twinCount}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            人跟你使用完全一樣的工具組合
          </p>
        </div>

        {/* Footer branding */}
        <div className="text-center text-xs" style={{ color: '#a1a1aa' }}>
          AI 逗陣用 — aitogether.tw
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="text-center text-sm font-medium text-primary-600 animate-float-in">
          {toast}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-3 sm:gap-4">
        <button
          className="btn-primary flex-1"
          onClick={handleDownload}
          disabled={sharing}
        >
          📥 {sharing ? '生成中...' : '下載圖片'}
        </button>
        <button
          className="btn-secondary flex-1"
          onClick={handleShare}
          disabled={sharing}
        >
          📤 分享
        </button>
      </div>
    </div>
  );
}
