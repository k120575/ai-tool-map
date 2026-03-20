export const aiTools = [
  { id: 'chatgpt', name: 'ChatGPT', icon: '🤖' },
  { id: 'claude', name: 'Claude', icon: '🧠' },
  { id: 'gemini', name: 'Gemini', icon: '✨' },
  { id: 'copilot', name: 'GitHub Copilot', icon: '👨‍💻' },
  { id: 'cursor', name: 'Cursor', icon: '⌨️' },
  { id: 'midjourney', name: 'Midjourney', icon: '🎨' },
  { id: 'stable_diffusion', name: 'Stable Diffusion', icon: '🖼️' },
  { id: 'canva_ai', name: 'Canva AI', icon: '🎯' },
  { id: 'notion_ai', name: 'Notion AI', icon: '📝' },
  { id: 'perplexity', name: 'Perplexity', icon: '🔍' },
  { id: 'notebooklm', name: 'NotebookLM', icon: '📓' },
  { id: 'dalle', name: 'DALL-E', icon: '🎭' },
  { id: 'runway', name: 'Runway', icon: '🎬' },
  { id: 'suno', name: 'Suno', icon: '🎵' },
  { id: 'gamma', name: 'Gamma', icon: '📊' },
  { id: 'v0', name: 'v0.dev', icon: '🚀' },
  { id: 'bolt', name: 'Bolt.new', icon: '⚡' },
  { id: 'lovable', name: 'Lovable', icon: '💜' },
  { id: 'deepseek', name: 'DeepSeek', icon: '🔬' },
  { id: 'grok', name: 'Grok', icon: '🦊' },
];

export const aiToolNameMap = Object.fromEntries(
  aiTools.map((t) => [t.id, t.name]),
);
