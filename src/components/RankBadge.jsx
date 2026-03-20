import { getRank } from '../utils/rankSystem';

export default function RankBadge({ toolCount }) {
  const rank = getRank(toolCount);

  return (
    <div className={`rank-badge ${rank.css} animate-count-up`}>
      <span className="text-xl sm:text-2xl">{rank.emoji}</span>
      <div>
        <div className="text-base sm:text-lg leading-tight">{rank.title}</div>
        <div className="text-xs font-normal opacity-75">{rank.description}</div>
      </div>
    </div>
  );
}
