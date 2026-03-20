import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TaiwanMap from '../components/TaiwanMap';
import CityPanel from '../components/CityPanel';
import { getCityCounts, getCityDetail } from '../lib/api';
import { occupations } from '../data/occupations';
import { displayName } from '../components/TaiwanMap';

export default function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cityCounts, setCityCounts] = useState({});
  const [selectedCity, setSelectedCity] = useState(searchParams.get('city') || null);
  const [cityData, setCityData] = useState(null);
  const [occupation, setOccupation] = useState('');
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
    getCityDetail(selectedCity, occupation || undefined)
      .then(setCityData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCity, occupation]);

  function handleCityClick(cityId) {
    setSelectedCity(cityId);
    setSearchParams(cityId ? { city: cityId } : {});
  }

  const totalCount = Object.values(cityCounts).reduce((a, b) => a + b, 0);
  const coveredCities = Object.keys(cityCounts).filter((k) => cityCounts[k] > 0).length;

  return (
    <div className="py-8 sm:py-12 page-section">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 animate-float-in">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-surface-900 mb-2">
            🗺️ 全台 AI 逗陣看
          </h1>
          <p className="text-sm sm:text-base text-surface-600">
            點擊縣市查看詳細數據，也可依職業篩選
          </p>
        </div>

        {/* Stats bar + Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6 sm:mb-8 animate-float-in">
          <div className="glass-card px-4 sm:px-5 py-2.5 sm:py-3 text-center">
            <p className="text-xl sm:text-2xl font-black text-primary-600 tabular-nums">
              {totalCount.toLocaleString()}
            </p>
            <p className="text-xs text-surface-500">總填寫人數</p>
          </div>
          <div className="glass-card px-4 sm:px-5 py-2.5 sm:py-3 text-center">
            <p className="text-xl sm:text-2xl font-black text-accent-600 tabular-nums">
              {coveredCities}
            </p>
            <p className="text-xs text-surface-500">已覆蓋縣市</p>
          </div>
          <div className="glass-card px-4 py-2.5 sm:py-3 flex items-center gap-2">
            <span className="text-sm text-surface-600 hidden sm:inline">💼 篩選職業</span>
            <select
              className="form-field w-auto text-sm py-1.5 sm:py-2"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
            >
              <option value="">全部職業</option>
              {occupations.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Map + Panel */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 lg:gap-8">
          <div className="md:col-span-3 glass-card p-4 sm:p-6 flex justify-center">
            <TaiwanMap
              cityCounts={cityCounts}
              selectedCity={selectedCity}
              onCityClick={handleCityClick}
            />
          </div>

          <div className="md:col-span-2">
            {loading && (
              <div className="glass-card p-6 sm:p-8 text-center">
                <span className="text-xl sm:text-2xl animate-pulse">⏳</span>
                <p className="text-sm text-surface-500 mt-2">載入中...</p>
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
              <div className="glass-card p-6 sm:p-8 text-center">
                <span className="text-3xl sm:text-4xl block mb-3">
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
