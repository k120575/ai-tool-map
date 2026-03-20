# AI 逗陣用

台灣人的 AI 都用什麼？逗陣來看看跟你一樣的人實際在用什麼 AI。

填寫 30 秒問卷，依縣市、職業、年齡段探索全台 AI 工具使用分佈，還能看到你的「AI 段位」和「AI 雙胞胎」。

## 功能

- **30 秒問卷** — 選擇縣市、職業、年齡段、使用的 AI 工具與每日使用時長
- **AI 段位系統** — 依使用工具數量給出段位（麻瓜 → 入門者 → 探索家 → 玩家 → 達人 → 大師）
- **台灣熱力地圖** — 以顏色深淺呈現各縣市填寫人數
- **縣市詳細數據** — 點擊地圖查看該縣市 Top 5 工具、最常見使用時長
- **職業篩選** — 在探索頁依職業過濾數據
- **AI 雙胞胎** — 找到跟你使用完全相同工具組合的人數
- **分享卡片** — 下載或分享你的 AI 段位結果圖

## 技術棧

- **前端：** React 18 + Vite + Tailwind CSS v4
- **地圖：** react-simple-maps + TopoJSON
- **分享：** html2canvas
- **後端：** Cloudflare Pages Functions
- **資料庫：** Cloudflare D1 (SQLite)

## 專案結構

```
├── src/
│   ├── components/    # TaiwanMap, SurveyForm, ResultCard, CityPanel, ToolChart, RankBadge
│   ├── pages/         # HomePage, SurveyPage, ResultPage, ExplorePage
│   ├── data/          # cities, occupations, aiTools, taiwanTopo.json
│   ├── utils/         # rankSystem, shareCard
│   └── lib/           # api (含本地 mock 模式)
├── functions/api/     # Cloudflare Pages Functions (submit, stats)
├── schema.sql         # D1 資料表結構
└── wrangler.toml      # Cloudflare 設定
```

## 本地開發

```bash
# 安裝依賴
npm install

# 純前端開發（自動啟用 mock 資料，不需 D1）
npm run dev

# 全端開發（含 D1 資料庫）
npx wrangler d1 create ai-tool-map-db          # 首次建立
npx wrangler d1 execute ai-tool-map-db --local --file=schema.sql  # 初始化表結構
npm run pages:dev
```

## 部署

```bash
# 建立遠端 D1 並初始化
npx wrangler d1 create ai-tool-map-db
npx wrangler d1 execute ai-tool-map-db --remote --file=schema.sql

# 記得將 wrangler.toml 中的 database_id 替換為實際 ID

# 部署
npm run build
npx wrangler pages deploy dist
```

## License

MIT
