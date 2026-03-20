import { lazy, Suspense } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';

const HomePage = lazy(() => import('./pages/HomePage'));
const SurveyPage = lazy(() => import('./pages/SurveyPage'));
const ResultPage = lazy(() => import('./pages/ResultPage'));
const ExplorePage = lazy(() => import('./pages/ExplorePage'));

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/75 border-b border-surface-200/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-base sm:text-lg font-bold text-surface-900 hover:text-primary-600 transition-colors"
          >
            <span className="text-xl sm:text-2xl">🗺️</span>
            <span>AI 逗陣用</span>
          </Link>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              首頁
            </NavLink>
            <NavLink
              to="/survey"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              填寫
            </NavLink>
            <NavLink
              to="/explore"
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              探索
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Routes */}
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex justify-center items-center py-32">
              <span className="text-lg text-surface-500 animate-pulse">
                載入中...
              </span>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/survey" element={<SurveyPage />} />
            <Route path="/result" element={<ResultPage />} />
            <Route path="/explore" element={<ExplorePage />} />
          </Routes>
        </Suspense>
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-200/60 py-6 sm:py-8 text-center text-sm text-surface-500">
        <p>AI 逗陣用 — 為台灣 AI 社群而生</p>
        <p className="mt-1 text-xs text-surface-400">
          © {new Date().getFullYear()} AI 逗陣用
        </p>
      </footer>
    </div>
  );
}
