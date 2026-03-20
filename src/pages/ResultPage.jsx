import { useState, useEffect } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { getTopToolsByOccupation, getTwinCount } from '../lib/api';

export default function ResultPage() {
  const location = useLocation();
  const submissionData = location.state;

  const [topTools, setTopTools] = useState([]);
  const [twinCount, setTwinCount] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!submissionData) return;

    async function load() {
      try {
        const [tools, twins] = await Promise.all([
          getTopToolsByOccupation(submissionData.occupation),
          getTwinCount(submissionData.ai_tools, submissionData.occupation),
        ]);
        setTopTools(tools);
        setTwinCount(twins);
      } catch (err) {
        console.error('Failed to load result data:', err);
      }
      setLoaded(true);
    }
    load();
  }, [submissionData]);

  if (!submissionData) {
    return <Navigate to="/survey" replace />;
  }

  return (
    <div className="py-10 sm:py-14 px-5 sm:px-8">
      <div className="max-w-md sm:max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 animate-float-in">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-surface-900 mb-3">
            🎉 你的 AI 使用報告
          </h1>
          <p className="text-sm sm:text-base text-surface-600">
            分享給朋友，看看你們的段位誰比較高！
          </p>
        </div>

        {/* Result */}
        <div className="animate-float-in-delay">
          {loaded ? (
            <ResultCard
              toolCount={submissionData.ai_tools.length}
              topTools={topTools}
              twinCount={twinCount}
              occupation={submissionData.occupation}
              city={submissionData.city}
            />
          ) : (
            <div className="glass-card p-10 sm:p-12 text-center">
              <div className="text-3xl sm:text-4xl mb-4 animate-pulse">🔍</div>
              <p className="text-sm sm:text-base text-surface-600">
                正在分析你的 AI 使用數據...
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-8 sm:mt-10 flex gap-4">
          <Link to="/explore" className="btn-secondary flex-1 justify-center">
            🗺️ 探索地圖
          </Link>
          <Link to="/" className="btn-secondary flex-1 justify-center">
            🏠 回首頁
          </Link>
        </div>
      </div>
    </div>
  );
}
