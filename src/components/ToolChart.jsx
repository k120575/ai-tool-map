export default function ToolChart({ tools = [], maxCount }) {
  const max = maxCount || (tools.length > 0 ? tools[0].count : 1);

  return (
    <div className="space-y-2.5">
      {tools.map((tool, i) => (
        <div key={tool.tool_name} className="flex items-center gap-2.5">
          <span className="text-xs sm:text-sm text-surface-700 w-20 sm:w-28 truncate font-medium flex-shrink-0" title={tool.tool_name}>
            {tool.tool_name}
          </span>
          <div className="flex-1 h-5 sm:h-6 bg-surface-100 rounded-full overflow-hidden">
            <div
              className="bar-fill"
              style={{
                width: `${Math.max((tool.count / max) * 100, 4)}%`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          </div>
          <span className="text-xs font-semibold text-primary-600 w-10 text-right flex-shrink-0 tabular-nums">
            {tool.percentage ? `${tool.percentage}%` : tool.count}
          </span>
        </div>
      ))}
    </div>
  );
}
