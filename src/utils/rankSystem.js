const ranks = [
  { min: 0, max: 0, title: 'AI 麻瓜', emoji: '🧹', css: 'rank-muggle', description: '還沒踏入 AI 世界' },
  { min: 1, max: 1, title: 'AI 入門者', emoji: '🌱', css: 'rank-beginner', description: '剛開始嘗試 AI 工具' },
  { min: 2, max: 3, title: 'AI 探索家', emoji: '🧭', css: 'rank-explorer', description: '開始探索不同 AI 工具' },
  { min: 4, max: 5, title: 'AI 玩家', emoji: '🎮', css: 'rank-player', description: '善用多種 AI 工具' },
  { min: 6, max: 7, title: 'AI 達人', emoji: '⚡', css: 'rank-expert', description: 'AI 工具重度使用者' },
  { min: 8, max: Infinity, title: 'AI 大師', emoji: '👑', css: 'rank-master', description: '掌握全方位 AI 工具' },
];

export function getRank(toolCount) {
  return ranks.find((r) => toolCount >= r.min && toolCount <= r.max) || ranks[0];
}

export function getRankProgress(toolCount) {
  const currentRank = getRank(toolCount);
  const currentIdx = ranks.indexOf(currentRank);
  if (currentIdx >= ranks.length - 1) return 100;

  const nextRank = ranks[currentIdx + 1];
  const rangeSize = nextRank.min - currentRank.min;
  const progress = ((toolCount - currentRank.min) / rangeSize) * 100;
  return Math.min(progress, 100);
}

export { ranks };
