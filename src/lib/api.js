const API_BASE = '/api';

// Mock data for local dev without D1
const MOCK_ENABLED = !import.meta.env.PROD && !window.__CF_PAGES__;

const mockCityCounts = {
  taipei: 320, new_taipei: 280, taoyuan: 120, taichung: 150,
  tainan: 95, kaohsiung: 110, keelung: 18, hsinchu_city: 45,
  hsinchu_county: 22, miaoli: 8, changhua: 15, nantou: 6,
  yunlin: 5, chiayi_city: 10, chiayi_county: 4, pingtung: 12,
  yilan: 9, hualien: 7, taitung: 4, penghu: 3, kinmen: 2, lienchiang: 2,
};

const mockToolsByOccupation = {
  engineer: [
    { tool_name: 'ChatGPT', count: 89, percentage: 92 },
    { tool_name: 'GitHub Copilot', count: 72, percentage: 74 },
    { tool_name: 'Claude', count: 67, percentage: 69 },
    { tool_name: 'Cursor', count: 52, percentage: 54 },
    { tool_name: 'Perplexity', count: 38, percentage: 39 },
  ],
  designer: [
    { tool_name: 'ChatGPT', count: 78, percentage: 88 },
    { tool_name: 'Midjourney', count: 65, percentage: 73 },
    { tool_name: 'Canva AI', count: 52, percentage: 59 },
    { tool_name: 'DALL-E', count: 40, percentage: 45 },
    { tool_name: 'Adobe Firefly', count: 35, percentage: 39 },
  ],
  marketing: [
    { tool_name: 'ChatGPT', count: 85, percentage: 94 },
    { tool_name: 'Canva AI', count: 58, percentage: 64 },
    { tool_name: 'Gemini', count: 42, percentage: 47 },
    { tool_name: 'Jasper', count: 30, percentage: 33 },
    { tool_name: 'Gamma', count: 25, percentage: 28 },
  ],
  student: [
    { tool_name: 'ChatGPT', count: 95, percentage: 97 },
    { tool_name: 'Gemini', count: 55, percentage: 56 },
    { tool_name: 'Claude', count: 40, percentage: 41 },
    { tool_name: 'Perplexity', count: 38, percentage: 39 },
    { tool_name: 'NotebookLM', count: 32, percentage: 33 },
  ],
  _default: [
    { tool_name: 'ChatGPT', count: 89, percentage: 92 },
    { tool_name: 'Claude', count: 67, percentage: 69 },
    { tool_name: 'Gemini', count: 45, percentage: 46 },
    { tool_name: 'GitHub Copilot', count: 38, percentage: 39 },
    { tool_name: 'Cursor', count: 32, percentage: 33 },
  ],
};

const mockCityDetails = {
  _default: {
    count: 320,
    topTools: [
      { tool_name: 'ChatGPT', count: 280 },
      { tool_name: 'Claude', count: 195 },
      { tool_name: 'Gemini', count: 140 },
      { tool_name: 'GitHub Copilot', count: 98 },
      { tool_name: 'Cursor', count: 75 },
    ],
    avgDailyUsage: '1-3hr',
  },
  _withOccupation: {
    engineer: {
      count: 85,
      topTools: [
        { tool_name: 'GitHub Copilot', count: 72 },
        { tool_name: 'ChatGPT', count: 68 },
        { tool_name: 'Cursor', count: 55 },
        { tool_name: 'Claude', count: 48 },
        { tool_name: 'Perplexity', count: 30 },
      ],
      avgDailyUsage: '1-3hr',
    },
    designer: {
      count: 42,
      topTools: [
        { tool_name: 'Midjourney', count: 35 },
        { tool_name: 'ChatGPT', count: 32 },
        { tool_name: 'Canva AI', count: 28 },
        { tool_name: 'DALL-E', count: 20 },
        { tool_name: 'Adobe Firefly', count: 15 },
      ],
      avgDailyUsage: '30min-1hr',
    },
    student: {
      count: 65,
      topTools: [
        { tool_name: 'ChatGPT', count: 62 },
        { tool_name: 'Gemini', count: 35 },
        { tool_name: 'Perplexity', count: 28 },
        { tool_name: 'Claude', count: 22 },
        { tool_name: 'NotebookLM', count: 18 },
      ],
      avgDailyUsage: '<30min',
    },
  },
};

export async function submitSurvey(data) {
  if (MOCK_ENABLED) {
    console.log('[Mock] Survey submitted:', data);
    return { success: true, id: 'mock-' + Date.now() };
  }

  const res = await fetch(`${API_BASE}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `送出失敗 (${res.status})`);
  }
  return res.json();
}

export async function getTotalCount() {
  if (MOCK_ENABLED) return 1247;

  const res = await fetch(`${API_BASE}/stats?type=total`);
  if (!res.ok) throw new Error(`Failed to fetch total count (${res.status})`);
  const data = await res.json();
  return data.count;
}

export async function getCityCounts() {
  if (MOCK_ENABLED) return mockCityCounts;

  const res = await fetch(`${API_BASE}/stats?type=city_counts`);
  if (!res.ok) throw new Error(`Failed to fetch city counts (${res.status})`);
  return res.json();
}

export async function getTopToolsByOccupation(occupation, limit = 5) {
  if (MOCK_ENABLED) {
    return mockToolsByOccupation[occupation] || mockToolsByOccupation._default;
  }

  const res = await fetch(
    `${API_BASE}/stats?type=top_tools&occupation=${encodeURIComponent(occupation)}&limit=${limit}`,
  );
  if (!res.ok) throw new Error(`Failed to fetch top tools (${res.status})`);
  return res.json();
}

export async function getTwinCount(tools, occupation) {
  if (MOCK_ENABLED) {
    return Math.max(0, Math.floor(Math.random() * 8) + (tools.length > 3 ? 1 : 5));
  }

  const res = await fetch(`${API_BASE}/stats?type=twins`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tools, occupation }),
  });
  if (!res.ok) throw new Error(`Failed to fetch twin count (${res.status})`);
  const data = await res.json();
  return data.count;
}

export async function getCityDetail(city, occupation, ageRange) {
  if (MOCK_ENABLED) {
    if (occupation && mockCityDetails._withOccupation[occupation]) {
      return mockCityDetails._withOccupation[occupation];
    }
    // Scale default data by city size
    const cityCount = mockCityCounts[city] || 50;
    const ratio = cityCount / 320;
    const base = mockCityDetails._default;
    return {
      count: cityCount,
      topTools: base.topTools.map((t) => ({
        ...t,
        count: Math.round(t.count * ratio),
      })),
      avgDailyUsage: base.avgDailyUsage,
    };
  }

  const params = new URLSearchParams({ type: 'city_detail', city });
  if (occupation) params.set('occupation', occupation);
  if (ageRange) params.set('age_range', ageRange);
  const res = await fetch(`${API_BASE}/stats?${params}`);
  if (!res.ok) throw new Error(`Failed to fetch city detail (${res.status})`);
  return res.json();
}
