import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import TaiwanMap from '../components/TaiwanMap';
import CityPanel from '../components/CityPanel';
import { getCityCounts, getCityDetail } from '../lib/api';
import { occupationCategories } from '../data/occupations';
import { displayName } from '../components/TaiwanMap';

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [hasSubmitted] = useState(() => localStorage.getItem('hasSubmitted') === 'true');
  const [cityCounts, setCityCounts] = useState({});
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || null);
  const [cityData, setCityData] = useState(null);
  const [occupation, setOccupation] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCityCounts().then(setCityCounts).catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedCity) {
      setCityData(null);
      return;
    }
    setLoading(true);
    getCityDetail(selectedCity, occupation || undefined, ageRange || undefined)
      .then(setCityData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCity, occupation, ageRange]);

  function handleCityClick(cityId) {
    setSelectedCity(cityId);
    setSearchParams(cityId ? { city: cityId } : {});
  }

  const totalCount = Object.values(cityCounts).reduce((a, b) => a + b, 0);
  const coveredCities = Object.keys(cityCounts).filter((k) => cityCounts[k] > 0).length;

  if (!hasSubmitted) {
    return (
      <div className="py-20 sm:py-28 px-5 sm:px-8 flex items-center justify-center min-h-[60vh]">
        <div className="max-w-md mx-auto text-center animate-float-in">
          <div className="glass-card-strong p-10 sm:p-14">
            <div className="text-5xl sm:text-6xl mb-6">🔒</div>
            <h2 className="text-xl sm:text-2xl font-black text-surface-900 mb-3">
              先填問卷，才能探索地圖
            </h2>
            <p className="text-sm sm:text-base text-surface-600 mb-8 leading-relaxed">
              完成 AI 使用紀錄填寫後，即可解鎖全台探索地圖，看看各縣市的 AI 使用趨勢！
            </p>
            <button
              onClick={() => navigate('/survey')}
              className="btn-primary w-full text-base py-3"
            >
              📝 立即填寫問卷
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 animate-float-in">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-surface-900 mb-3">
            🗺️ 全台 AI 逗陣看
          </h1>
          <p className="text-sm sm:text-base text-surface-600">
            點擊縣市查看詳細數據，也可依職業、年齡篩選
          </p>
        </div>

        {/* Stats bar + Filter */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8 sm:mb-10 animate-float-in">
          <div className="glass-card px-5 sm:px-6 py-3 sm:py-4 text-center">
            <p className="text-xl sm:text-2xl font-black text-primary-600 tabular-nums">
              {totalCount.toLocaleString()}
            </p>
            <p className="text-xs text-surface-500 mt-0.5">總填寫人數</p>
          </div>
          <div className="glass-card px-5 sm:px-6 py-3 sm:py-4 text-center">
            <p className="text-xl sm:text-2xl font-black text-accent-600 tabular-nums">
              {coveredCities}
            </p>
            <p className="text-xs text-surface-500 mt-0.5">已覆蓋縣市</p>
          </div>
          <div className="glass-card px-5 py-3 sm:py-4 flex items-center gap-3">
            <span className="text-sm text-surface-600 hidden sm:inline">💼 篩選職業</span>
            <select
              className="form-field w-auto text-sm py-2"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
            >
              <option value="">全部職業</option>
              {occupationCategories.map((cat) => (
                <optgroup key={cat.label} label={cat.label}>
                  {cat.items.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="glass-card px-5 py-3 sm:py-4 flex items-center gap-3">
            <span className="text-sm text-surface-600 hidden sm:inline">🎂 年齡</span>
            <select
              className="form-field w-auto text-sm py-2"
              value={ageRange}
              onChange={(e) => setAgeRange(e.target.value)}
            >
              <option value="">全部年齡</option>
              <option value="18-24">18–24 歲</option>
              <option value="25-30">25–30 歲</option>
              <option value="31-40">31–40 歲</option>
              <option value="41-50">41–50 歲</option>
              <option value="50+">50 歲以上</option>
            </select>
          </div>
        </div>

        {/* Map + Panel */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 lg:gap-10">
          <div className="md:col-span-3 glass-card p-5 sm:p-8 flex justify-center">
            <TaiwanMap
              cityCounts={cityCounts}
              selectedCity={selectedCity}
              onCityClick={handleCityClick}
            />
          </div>

          <div className="md:col-span-2">
            {loading && (
              <div className="glass-card p-8 sm:p-10 text-center">
                <span className="text-xl sm:text-2xl animate-pulse">⏳</span>
                <p className="text-sm text-surface-500 mt-3">載入中...</p>
              </div>
            )}
            {!loading && selectedCity && cityData && (
              <CityPanel
                cityName={displayName[selectedCity] || selectedCity}
                data={cityData}
                onClose={() => handleCityClick(null)}
              />
            )}
            {!loading && !selectedCity && (
              <div className="glass-card p-8 sm:p-10 text-center">
                <span className="text-3xl sm:text-4xl block mb-4">
                  <span className="hidden md:inline">👈</span>
                  <span className="md:hidden">👆</span>
                </span>
                <p className="text-sm sm:text-base text-surface-600">
                  點擊地圖上的縣市查看詳細數據
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
