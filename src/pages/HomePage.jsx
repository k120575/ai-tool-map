import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TaiwanMap from '../components/TaiwanMap';
import { getTotalCount, getCityCounts } from '../lib/api';

export default function HomePage() {
  const navigate = useNavigate();
  const [totalCount, setTotalCount] = useState(0);
  const [cityCounts, setCityCounts] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [total, counts] = await Promise.all([
          getTotalCount(),
          getCityCounts(),
        ]);
        setTotalCount(total);
        setCityCounts(counts);
      } catch (err) {
        console.error('Failed to load stats:', err);
      }
      setLoaded(true);
    }
    load();
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-20 sm:pb-24 page-section">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-primary-200/30 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-accent-400/20 blur-3xl" />
        </div>

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="animate-float-in">
            <span className="inline-block px-4 py-1.5 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-5">
              🇹🇼 台灣人的 AI 都用什麼？
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-surface-900 mb-4 leading-tight tracking-tight">
              看看跟你一樣的人
              <br />
              <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">
                實際在用什麼 AI
              </span>
            </h1>
            <p className="text-base sm:text-lg text-surface-600 max-w-xl mx-auto mb-8 leading-relaxed">
              AI 工具太多學不完？別焦慮。
              <br className="hidden sm:block" />
              填寫 30 秒問卷，看看同縣市、同職業的人都在用什麼。
            </p>
          </div>

          <div className="animate-float-in-delay flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link to="/survey" className="btn-primary w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4">
              🚀 開始填寫（30 秒）
            </Link>
            <Link to="/explore" className="btn-secondary w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4">
              🗺️ 探索地圖
            </Link>
          </div>
        </div>
      </section>

      {/* Counter + Map */}
      <section className="max-w-4xl mx-auto page-section pb-16 sm:pb-24">
        {/* Live counter */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="glass-card inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-4 sm:py-5 animate-pulse-glow">
            <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-primary-600 tabular-nums">
                {loaded ? totalCount.toLocaleString() : '—'}
              </span>
              <span className="text-sm text-surface-600">人已填寫</span>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="glass-card p-5 sm:p-8 lg:p-10">
          <h2 className="text-lg sm:text-xl font-bold text-surface-800 mb-1.5 text-center">
            📊 全台 AI 使用熱度
          </h2>
          <p className="text-sm text-surface-500 text-center mb-5 sm:mb-6">
            顏色越深代表越多人填寫，點擊縣市可查看詳情
          </p>
          <div className="flex justify-center">
            <TaiwanMap
              cityCounts={cityCounts}
              onCityClick={(cityId) => {
                navigate(`/explore?city=${cityId}`);
              }}
            />
          </div>
        </div>
      </section>
    </>
  );
}
