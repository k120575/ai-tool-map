import { useState } from 'react';
import { cities } from '../data/cities';
import { occupationCategories } from '../data/occupations';
import { aiToolCategories } from '../data/aiTools';

const ageRanges = [
  { id: '18-24', label: '18–24 歲' },
  { id: '25-30', label: '25–30 歲' },
  { id: '31-40', label: '31–40 歲' },
  { id: '41-50', label: '41–50 歲' },
  { id: '50+', label: '50 歲以上' },
];

const dailyUsageOptions = [
  { id: '<30min', label: '少於 30 分鐘' },
  { id: '30min-1hr', label: '30 分鐘～1 小時' },
  { id: '1-3hr', label: '1～3 小時' },
  { id: '3hr+', label: '3 小時以上' },
];

export default function SurveyForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    city: '',
    age_range: '',
    occupation: '',
    customOccupation: '',
    ai_tools: [],
    customTool: '',
    daily_usage: '',
  });

  const [errors, setErrors] = useState({});

  function toggleTool(toolName) {
    setForm((prev) => ({
      ...prev,
      ai_tools: prev.ai_tools.includes(toolName)
        ? prev.ai_tools.filter((t) => t !== toolName)
        : [...prev.ai_tools, toolName],
    }));
  }

  function addCustomTool() {
    const name = form.customTool.trim();
    if (name && !form.ai_tools.includes(name)) {
      setForm((prev) => ({
        ...prev,
        ai_tools: [...prev.ai_tools, name],
        customTool: '',
      }));
    }
  }

  function validate() {
    const errs = {};
    if (!form.city) errs.city = '請選擇縣市';
    if (!form.age_range) errs.age_range = '請選擇年齡段';
    if (!form.occupation) {
      errs.occupation = '請選擇或輸入職業';
    } else if (form.occupation === 'other' && !form.customOccupation.trim()) {
      errs.occupation = '請輸入你的職業';
    }
    if (form.ai_tools.length === 0) errs.ai_tools = '請至少選擇一個 AI 工具';
    if (!form.daily_usage) errs.daily_usage = '請選擇每日使用時間';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      city: form.city,
      age_range: form.age_range,
      occupation: form.occupation === 'other' ? form.customOccupation : form.occupation,
      ai_tools: form.ai_tools,
      daily_usage: form.daily_usage,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
      {/* 縣市 */}
      <fieldset>
        <label className="block text-sm font-semibold text-surface-800 mb-2.5">
          📍 你住在哪裡？
        </label>
        <select
          className="form-field"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        >
          <option value="">選擇縣市</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.city && <p className="text-red-500 text-xs mt-2">{errors.city}</p>}
      </fieldset>

      {/* 年齡段 */}
      <fieldset>
        <label className="block text-sm font-semibold text-surface-800 mb-3">
          🎂 你的年齡段？
        </label>
        <div className="flex flex-wrap gap-2.5">
          {ageRanges.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`chip ${form.age_range === a.id ? 'selected' : ''}`}
              onClick={() => setForm({ ...form, age_range: a.id })}
            >
              {a.label}
            </button>
          ))}
        </div>
        {errors.age_range && (
          <p className="text-red-500 text-xs mt-2">{errors.age_range}</p>
        )}
      </fieldset>

      {/* 職業（分類） */}
      <fieldset>
        <label className="block text-sm font-semibold text-surface-800 mb-3">
          💼 你的職業？
        </label>

        <div className="space-y-5">
          {occupationCategories.map((cat) => (
            <div key={cat.label}>
              <p className="text-xs font-semibold text-surface-500 mb-2 uppercase tracking-wide">
                {cat.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`chip ${form.occupation === o.id ? 'selected' : ''}`}
                    onClick={() => setForm({ ...form, occupation: o.id })}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {form.occupation === 'other' && (
          <input
            type="text"
            className="form-field mt-3"
            placeholder="請輸入你的職業"
            value={form.customOccupation}
            onChange={(e) =>
              setForm({ ...form, customOccupation: e.target.value })
            }
          />
        )}
        {errors.occupation && (
          <p className="text-red-500 text-xs mt-2">{errors.occupation}</p>
        )}
      </fieldset>

      {/* AI 工具（分類） */}
      <fieldset>
        <label className="block text-sm font-semibold text-surface-800 mb-1.5">
          🤖 你正在使用哪些 AI 工具？
        </label>
        <p className="text-xs text-surface-500 mb-4">可多選，也可自行新增</p>

        <div className="space-y-5">
          {aiToolCategories.map((cat) => (
            <div key={cat.label}>
              <p className="text-xs font-semibold text-surface-500 mb-2 uppercase tracking-wide">
                {cat.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`chip ${form.ai_tools.includes(t.name) ? 'selected' : ''}`}
                    onClick={() => toggleTool(t.name)}
                  >
                    {t.icon} {t.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mt-4">
          <input
            type="text"
            className="form-field flex-1 min-w-0"
            placeholder="其他 AI 工具名稱"
            value={form.customTool}
            onChange={(e) => setForm({ ...form, customTool: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCustomTool();
              }
            }}
          />
          <button
            type="button"
            className="btn-secondary whitespace-nowrap flex-shrink-0"
            onClick={addCustomTool}
          >
            + 新增
          </button>
        </div>

        {form.ai_tools.length > 0 && (
          <div className="mt-4 p-3 bg-primary-50/50 rounded-xl">
            <p className="text-xs text-surface-500 mb-2">
              已選擇 {form.ai_tools.length} 個工具：
            </p>
            <div className="flex flex-wrap gap-2">
              {form.ai_tools.map((name) => (
                <span key={name} className="tool-tag">
                  {name}
                  <button
                    type="button"
                    className="tool-tag-remove"
                    onClick={() => toggleTool(name)}
                    aria-label={`移除 ${name}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
        {errors.ai_tools && (
          <p className="text-red-500 text-xs mt-2">{errors.ai_tools}</p>
        )}
      </fieldset>

      {/* 每日使用時間 */}
      <fieldset>
        <label className="block text-sm font-semibold text-surface-800 mb-3">
          ⏱ 你每天使用 AI 工具多久？
        </label>
        <div className="flex flex-wrap gap-2.5">
          {dailyUsageOptions.map((u) => (
            <button
              key={u.id}
              type="button"
              className={`chip ${form.daily_usage === u.id ? 'selected' : ''}`}
              onClick={() => setForm({ ...form, daily_usage: u.id })}
            >
              {u.label}
            </button>
          ))}
        </div>
        {errors.daily_usage && (
          <p className="text-red-500 text-xs mt-2">{errors.daily_usage}</p>
        )}
      </fieldset>

      {/* Submit */}
      <button
        type="submit"
        className="btn-primary w-full text-base sm:text-lg py-4"
        disabled={loading}
      >
        {loading ? '送出中...' : '🚀 送出我的 AI 使用紀錄'}
      </button>
    </form>
  );
}
