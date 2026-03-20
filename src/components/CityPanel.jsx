import ToolChart from './ToolChart';

const usageLabels = {
  '<30min': '少於 30 分鐘',
  '30min-1hr': '30 分鐘～1 小時',
  '1-3hr': '1～3 小時',
  '3hr+': '3 小時以上',
};

export default function CityPanel({ cityName, data, onClose }) {
  if (!data) return null;

  return (
    <div className="glass-card-strong p-5 sm:p-6 animate-float-in md:sticky md:top-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base sm:text-lg font-bold text-surface-800">
          {cityName}
        </h3>
        {onClose && (
          <button onClick={onClose} className="btn-close" aria-label="關閉">
            ✕
          </button>
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-5">
        <span className="text-2xl sm:text-3xl font-black text-primary-600 animate-count-up tabular-nums">
          {data.count}
        </span>
        <span className="text-sm text-surface-500">人已填寫</span>
      </div>

      {data.topTools && data.topTools.length > 0 && (
        <div className="mb-5">
          <h4 className="text-sm font-semibold text-surface-600 mb-3">
            🏆 Top 5 AI 工具
          </h4>
          <ToolChart tools={data.topTools} maxCount={data.topTools[0]?.count} />
        </div>
      )}

      {data.avgDailyUsage && (
        <div className="bg-primary-50 rounded-xl p-3.5">
          <span className="text-xs text-surface-500">⏱ 最常見使用時間</span>
          <p className="text-sm font-semibold text-primary-700 mt-0.5">
            {usageLabels[data.avgDailyUsage] || data.avgDailyUsage}
          </p>
        </div>
      )}
    </div>
  );
}
