const API_BASE = '/api';

// Mock data for local dev without D1
const MOCK_ENABLED = !import.meta.env.PROD && !window.__CF_PAGES__;

const mockStats = {
  totalCount: 1247,
  cityCounts: {
    taipei: 320, new_taipei: 280, taoyuan: 120, taichung: 150,
    tainan: 95, kaohsiung: 110, keelung: 18, hsinchu_city: 45,
    hsinchu_county: 22, miaoli: 8, changhua: 15, nantou: 6,
    yunlin: 5, chiayi_city: 10, chiayi_county: 4, pingtung: 12,
    yilan: 9, hualien: 7, taitung: 4, penghu: 3, kinmen: 2, lienchiang: 2,
  },
  topToolsByOccupation: [
    { tool_name: 'ChatGPT', count: 89, percentage: 92 },
    { tool_name: 'Claude', count: 67, percentage: 69 },
    { tool_name: 'Gemini', count: 45, percentage: 46 },
    { tool_name: 'GitHub Copilot', count: 38, percentage: 39 },
    { tool_name: 'Cursor', count: 32, percentage: 33 },
  ],
  twinCount: 23,
  cityDetail: {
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
  if (MOCK_ENABLED) return mockStats.totalCount;

  const res = await fetch(`${API_BASE}/stats?type=total`);
  if (!res.ok) throw new Error(`Failed to fetch total count (${res.status})`);
  const data = await res.json();
  return data.count;
}

export async function getCityCounts() {
  if (MOCK_ENABLED) return mockStats.cityCounts;

  const res = await fetch(`${API_BASE}/stats?type=city_counts`);
  if (!res.ok) throw new Error(`Failed to fetch city counts (${res.status})`);
  return res.json();
}

export async function getTopToolsByOccupation(occupation, limit = 5) {
  if (MOCK_ENABLED) return mockStats.topToolsByOccupation;

  const res = await fetch(
    `${API_BASE}/stats?type=top_tools&occupation=${encodeURIComponent(occupation)}&limit=${limit}`,
  );
  if (!res.ok) throw new Error(`Failed to fetch top tools (${res.status})`);
  return res.json();
}

export async function getTwinCount(tools, occupation) {
  if (MOCK_ENABLED) return mockStats.twinCount;

  const res = await fetch(`${API_BASE}/stats?type=twins`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tools, occupation }),
  });
  if (!res.ok) throw new Error(`Failed to fetch twin count (${res.status})`);
  const data = await res.json();
  return data.count;
}

export async function getCityDetail(city, occupation) {
  if (MOCK_ENABLED) return mockStats.cityDetail;

  const params = new URLSearchParams({ type: 'city_detail', city });
  if (occupation) params.set('occupation', occupation);
  const res = await fetch(`${API_BASE}/stats?${params}`);
  if (!res.ok) throw new Error(`Failed to fetch city detail (${res.status})`);
  return res.json();
}
