export const aiToolCategories = [
  {
    label: '聊天 / 助理',
    tools: [
      { id: 'chatgpt', name: 'ChatGPT', icon: '🤖' },
      { id: 'claude', name: 'Claude', icon: '🧠' },
      { id: 'gemini', name: 'Gemini', icon: '✨' },
      { id: 'copilot', name: 'Microsoft Copilot', icon: '🪟' },
      { id: 'perplexity', name: 'Perplexity', icon: '🔍' },
      { id: 'deepseek', name: 'DeepSeek', icon: '🔬' },
      { id: 'grok', name: 'Grok', icon: '🦊' },
      { id: 'poe', name: 'Poe', icon: '💬' },
      { id: 'notebooklm', name: 'NotebookLM', icon: '📓' },
      { id: 'character_ai', name: 'Character.ai', icon: '🎭' },
      { id: 'meta_ai', name: 'Meta AI', icon: '🌐' },
    ],
  },
  {
    label: '程式 / 開發',
    tools: [
      { id: 'github_copilot', name: 'GitHub Copilot', icon: '👨‍💻' },
      { id: 'cursor', name: 'Cursor', icon: '⌨️' },
      { id: 'claude_code', name: 'Claude Code', icon: '🖥️' },
      { id: 'windsurf', name: 'Windsurf', icon: '🏄' },
      { id: 'v0', name: 'v0.dev', icon: '🚀' },
      { id: 'bolt', name: 'Bolt.new', icon: '⚡' },
      { id: 'lovable', name: 'Lovable', icon: '💜' },
      { id: 'replit', name: 'Replit AI', icon: '💻' },
    ],
  },
  {
    label: '圖片 / 設計',
    tools: [
      { id: 'midjourney', name: 'Midjourney', icon: '🎨' },
      { id: 'dalle', name: 'DALL-E', icon: '🖼️' },
      { id: 'stable_diffusion', name: 'Stable Diffusion', icon: '🌀' },
      { id: 'adobe_firefly', name: 'Adobe Firefly', icon: '🔥' },
      { id: 'ideogram', name: 'Ideogram', icon: '🅰️' },
      { id: 'canva_ai', name: 'Canva AI', icon: '🎯' },
      { id: 'flux', name: 'Flux', icon: '🌊' },
    ],
  },
  {
    label: '影片 / 音樂',
    tools: [
      { id: 'runway', name: 'Runway', icon: '🎬' },
      { id: 'kling', name: 'Kling', icon: '📹' },
      { id: 'pika', name: 'Pika', icon: '🎞️' },
      { id: 'heyGen', name: 'HeyGen', icon: '🧑‍🎤' },
      { id: 'suno', name: 'Suno', icon: '🎵' },
      { id: 'elevenlabs', name: 'ElevenLabs', icon: '🔊' },
      { id: 'luma', name: 'Luma', icon: '✴️' },
    ],
  },
  {
    label: '文件 / 生產力',
    tools: [
      { id: 'notion_ai', name: 'Notion AI', icon: '📝' },
      { id: 'gamma', name: 'Gamma', icon: '📊' },
      { id: 'napkin', name: 'Napkin AI', icon: '🍽️' },
      { id: 'grammarly', name: 'Grammarly', icon: '✏️' },
      { id: 'jasper', name: 'Jasper', icon: '📰' },
      { id: 'descript', name: 'Descript', icon: '🎙️' },
    ],
  },
];

// Flat list for backward compatibility
export const aiTools = aiToolCategories.flatMap((cat) => cat.tools);

export const aiToolNameMap = Object.fromEntries(
  aiTools.map((t) => [t.id, t.name]),
);
