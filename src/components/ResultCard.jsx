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

  async function handleDownload() {
    setSharing(true);
    try {
      const canvas = await generateShareImage(cardRef.current);
      downloadImage(canvas);
    } catch (err) {
      console.error('Failed to generate image:', err);
    }
    setSharing(false);
  }

  async function handleShare() {
    setSharing(true);
    try {
      const canvas = await generateShareImage(cardRef.current);
      const shared = await shareImage(canvas);
      if (!shared) downloadImage(canvas);
    } catch (err) {
      console.error('Failed to share:', err);
    }
    setSharing(false);
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* The card to capture */}
      <div
        ref={cardRef}
        className="glass-card-strong p-6 sm:p-8 space-y-5 sm:space-y-6"
        style={{ background: 'linear-gradient(135deg, #f8faff 0%, #eef2ff 50%, #f0fdf4 100%)' }}
      >
        {/* Header */}
        <div className="text-center">
          <p className="text-sm text-surface-500 mb-2">你的 AI 段位</p>
          <div className="flex justify-center">
            <RankBadge toolCount={toolCount} />
          </div>
          <p className="text-sm text-surface-600 mt-3">
            使用 <span className="font-bold text-primary-600">{toolCount}</span> 個 AI 工具
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-surface-200 to-transparent" />

        {/* Top tools */}
        {topTools && topTools.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-surface-600 mb-3">
              🏆 跟你同職業的人最常用
            </h4>
            <ToolChart
              tools={topTools.slice(0, 3)}
              maxCount={topTools[0]?.count}
            />
          </div>
        )}

        {/* Twin count */}
        <div className="bg-white/60 rounded-xl p-4 text-center">
          <p className="text-sm text-surface-600">🪞 你的 AI 雙胞胎</p>
          <p className="text-3xl sm:text-4xl font-black text-primary-600 mt-1 animate-count-up tabular-nums">
            {twinCount}
          </p>
          <p className="text-xs text-surface-500 mt-1">
            人跟你使用完全一樣的工具組合
          </p>
        </div>

        {/* Footer branding */}
        <div className="text-center text-xs text-surface-400">
          AI 逗陣用 — aitogether.tw
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3">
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
